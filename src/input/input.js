// Sistema de entrada unificado: Gamepad API + teclado.
// - Detecção de conexão/desconexão por eventos E por polling (alguns navegadores só
//   expõem o controle depois do primeiro botão pressionado e nem sempre disparam eventos).
// - Leitura normalizada de botões, gatilhos (botão analógico ou eixo) e eixos.
// - Histerese + detecção de borda + intervalo mínimo para evitar disparos repetidos.
// - Perfis de mapeamento por controle (chave = gamepad.id), salvos no localStorage.
// - Modo de captura para o assistente de remapeamento.

import {
  ACTION_IDS, ACTIONS, standardProfile, genericProfile, hatDirections, KEYBOARD_DEFAULT, PROFILE_VERSION,
} from './bindings.js';
import { clamp } from '../util.js';

const PRESS_T = 0.55;      // limiar para considerar "pressionado"
const RELEASE_T = 0.30;    // limiar para considerar "solto" (histerese)
const MIN_EDGE_MS = 70;    // ignora repetições de borda mais rápidas que isso (ruído/BT)
const REPEAT_DELAY = 0.38; // repetição automática na navegação de menus
const REPEAT_RATE = 0.11;

export class InputManager {
  constructor(settings, onSettingsChanged) {
    this.settings = settings;
    this.onSettingsChanged = onSettingsChanged || (() => {});
    this.pads = new Map();          // index -> { id, index, mapping, connectedAt }
    this.activeIndex = -1;
    this.lastPadSnapshot = new Map(); // index -> {buttons:[], axes:[]}
    this.listeners = { connect: [], disconnect: [], any: [] };
    this.keys = new Set();
    this.keyBindings = settings.keyboard || KEYBOARD_DEFAULT;
    if (!this.keyBindings.jump) {
      // teclado salvo antes do pulo existir: Espaço passa a pular
      this.keyBindings.jump = ['Space', 'KeyJ'];
      this.keyBindings.drift = (this.keyBindings.drift || []).filter((k) => k !== 'Space');
      if (!this.keyBindings.drift.length) this.keyBindings.drift = ['ShiftLeft', 'KeyK'];
    }
    this.state = {};
    for (const id of ACTION_IDS) {
      this.state[id] = { value: 0, pressed: false, just: false, released: false, lastEdge: 0, held: 0, repeatT: 0, repeatFire: false };
    }
    this.capture = null;
    this.lastDevice = 'keyboard';
    // controles virtuais (celulares) — id -> { buttons:[], axes:[], label, rumble(fn) }
    this.remotes = new Map();
    this.remoteProfile = standardProfile();
    // entradas por jogador (J1, J2)
    this.players = [new PlayerInput(this, 0), new PlayerInput(this, 1)];
    this.supported = typeof navigator !== 'undefined' && typeof navigator.getGamepads === 'function';
    this._bindDom();
  }

  _bindDom() {
    window.addEventListener('gamepadconnected', (e) => {
      // O polling confirma a conexão; aqui só antecipamos.
      if (e.gamepad) this._registerPad(e.gamepad);
    });
    window.addEventListener('gamepaddisconnected', (e) => {
      if (e.gamepad) this._unregisterPad(e.gamepad.index);
    });
    window.addEventListener('keydown', (e) => {
      if (this.capture && e.code === 'Escape') {
        this.cancelCapture(); e.preventDefault(); return;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if (!e.repeat) this.keys.add(e.code);
      this.lastDevice = 'keyboard';
      this._emit('any', { device: 'keyboard' });
    });
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    window.addEventListener('blur', () => { this.keys.clear(); });
  }

  on(evt, fn) { this.listeners[evt].push(fn); }
  _emit(evt, data) { for (const fn of this.listeners[evt]) fn(data); }

  _registerPad(gp) {
    const prev = this.pads.get(gp.index);
    if (prev && prev.id === gp.id) return;
    const info = { id: gp.id, index: gp.index, mapping: gp.mapping, connectedAt: performance.now(), buttons: gp.buttons.length, axes: gp.axes.length };
    this.pads.set(gp.index, info);
    // Repouso dos eixos no momento da conexão (útil para gatilhos em eixo)
    info.rest = Array.from(gp.axes);
    if (this.activeIndex < 0) this.activeIndex = gp.index;
    this._ensureProfile(gp);
    this._emit('connect', info);
  }

  _unregisterPad(index) {
    const info = this.pads.get(index);
    if (!info) return;
    this.pads.delete(index);
    this.lastPadSnapshot.delete(index);
    if (this.activeIndex === index) {
      const first = this.pads.keys().next();
      this.activeIndex = first.done ? -1 : first.value;
    }
    this._emit('disconnect', info);
  }

  _ensureProfile(gp) {
    const b = this.settings.bindings;
    const fresh = () => ({ auto: true, v: PROFILE_VERSION, mapping: gp.mapping, actions: gp.mapping === 'standard' ? standardProfile() : genericProfile(gp) });
    if (!b[gp.id]) {
      b[gp.id] = fresh();
    } else if ((b[gp.id].v || 1) < PROFILE_VERSION) {
      // novo padrão de botões: Y = drift, A = pular. Perfil automático é refeito;
      // perfil personalizado: o pulo herda o botão do antigo drift e o drift vai para o da buzina.
      const old = b[gp.id];
      if (old.auto) b[gp.id] = fresh();
      else {
        const a = old.actions;
        const oldDrift = a.drift, oldHorn = a.horn;
        a.jump = oldDrift && oldDrift.length ? [oldDrift[0]] : (gp.mapping === 'standard' ? standardProfile() : genericProfile(gp)).jump;
        a.drift = oldHorn && oldHorn.length ? oldHorn : a.drift;
        a.horn = (gp.mapping === 'standard' ? standardProfile() : genericProfile(gp)).horn;
        old.v = PROFILE_VERSION;
      }
      this.onSettingsChanged && this.onSettingsChanged();
    } else {
      // Completa ações que possam faltar (versões futuras)
      const def = gp.mapping === 'standard' ? standardProfile() : genericProfile(gp);
      for (const id of ACTION_IDS) if (!b[gp.id].actions[id]) b[gp.id].actions[id] = def[id];
    }
  }

  getProfile(gp) {
    if (!gp) return null;
    this._ensureProfile(gp);
    return this.settings.bindings[gp.id];
  }

  resetProfile(gp) {
    if (!gp) return;
    delete this.settings.bindings[gp.id];
    this._ensureProfile(gp);
    this.onSettingsChanged();
  }

  setBinding(gp, action, descriptors) {
    const p = this.getProfile(gp);
    p.actions[action] = descriptors;
    p.auto = false;
    this.onSettingsChanged();
  }

  // ---------- controles virtuais (celular) ----------
  setRemote(id, info) {
    const isNew = !this.remotes.has(id);
    const r = this.remotes.get(id) || { id, buttons: new Array(17).fill(0), axes: [0, 0, 0, 0], label: 'Celular', connectedAt: performance.now() };
    Object.assign(r, info);
    this.remotes.set(id, r);
    if (isNew) this._emit('connect', { id: r.label, remote: true, mapping: 'standard', remoteId: id });
    return r;
  }
  updateRemoteState(id, buttons, axes) {
    const r = this.remotes.get(id);
    if (!r) return;
    if (buttons) r.buttons = buttons;
    if (axes) r.axes = axes;
    r.lastAt = this.clock || 0;
  }
  removeRemote(id) {
    const r = this.remotes.get(id);
    if (!r) return;
    this.remotes.delete(id);
    this._emit('disconnect', { id: r.label, remote: true, remoteId: id });
  }

  // Quem controla cada jogador:
  //  J1 = teclado + 1º controle físico (GameSir). J2 = 1º celular conectado; sem celular, 2º controle físico.
  //  Sem controle físico: J1 = 1º celular (e teclado), J2 = 2º celular.
  assignment() {
    const pads = Array.from(this.pads.values()).sort((a, b) => a.connectedAt - b.connectedAt);
    const rem = Array.from(this.remotes.values()).sort((a, b) => a.connectedAt - b.connectedAt);
    const p1 = [{ kind: 'keyboard' }], p2 = [];
    if (pads.length) {
      p1.push({ kind: 'pad', index: pads[0].index, label: pads[0].id });
      if (rem.length) p2.push({ kind: 'remote', id: rem[0].id, label: rem[0].label });
      else if (pads.length > 1) p2.push({ kind: 'pad', index: pads[1].index, label: pads[1].id });
    } else if (rem.length) {
      p1.push({ kind: 'remote', id: rem[0].id, label: rem[0].label });
      if (rem[1]) p2.push({ kind: 'remote', id: rem[1].id, label: rem[1].label });
    }
    return [p1, p2];
  }

  getActivePad() {
    if (!this.supported) return null;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    if (this.activeIndex >= 0 && pads[this.activeIndex] && pads[this.activeIndex].connected) return pads[this.activeIndex];
    for (const p of pads) if (p && p.connected) return p;
    return null;
  }

  hasGamepad() { return this.pads.size > 0; }
  padList() { return Array.from(this.pads.values()); }

  // Leitura normalizada (0..1) de um descritor
  readDescriptor(gp, d) {
    if (!gp || !d) return 0;
    if (d.t === 'button') {
      const b = gp.buttons[d.i];
      if (!b) return 0;
      const v = typeof b === 'object' ? Math.max(b.value || 0, b.pressed ? 1 : 0) : (b ? 1 : 0);
      return clamp(v, 0, 1);
    }
    if (d.t === 'axis') {
      const v = gp.axes[d.i];
      if (v === undefined || v > 1.05 || v < -1.05) return 0;
      const rest = d.rest || 0;
      const range = d.d > 0 ? 1 - rest : 1 + rest;
      if (range < 0.2) return 0;
      return clamp(((v - rest) * d.d) / range, 0, 1);
    }
    if (d.t === 'hat') {
      return hatDirections(gp.axes[d.i]).includes(d.dir) ? 1 : 0;
    }
    return 0;
  }

  // Deve ser chamado uma vez por frame
  poll(dt) {
    // relógio interno (tempo de jogo) para o debounce: determinístico e independente do sistema
    this.clock = (this.clock || 0) + dt * 1000;
    const now = this.clock;
    let gp = null;
    if (this.supported) {
      const pads = navigator.getGamepads() || [];
      const seen = new Set();
      for (const p of pads) {
        if (!p || !p.connected) continue;
        seen.add(p.index);
        if (!this.pads.has(p.index) || this.pads.get(p.index).id !== p.id) this._registerPad(p);
        // Detecta qual controle está sendo usado (vários conectados)
        const snap = this.lastPadSnapshot.get(p.index);
        let changed = false;
        if (snap) {
          for (let i = 0; i < p.buttons.length; i++) {
            const v = p.buttons[i].value || (p.buttons[i].pressed ? 1 : 0);
            if (Math.abs(v - (snap.b[i] || 0)) > 0.5) { changed = true; break; }
          }
          if (!changed) for (let i = 0; i < Math.min(p.axes.length, 4); i++) {
            if (Math.abs(p.axes[i] - (snap.a[i] || 0)) > 0.6 && Math.abs(p.axes[i]) > 0.6) { changed = true; break; }
          }
        }
        this.lastPadSnapshot.set(p.index, {
          b: p.buttons.map((b) => b.value || (b.pressed ? 1 : 0)),
          a: Array.from(p.axes),
        });
        if (changed) {
          this.activeIndex = p.index;
          this.lastDevice = 'gamepad';
          this._emit('any', { device: 'gamepad', index: p.index });
        }
      }
      for (const idx of Array.from(this.pads.keys())) if (!seen.has(idx)) this._unregisterPad(idx);
      gp = this.getActivePad();
    }

    if (this.capture) {
      this._pollCapture(gp, now);
      if (!this.capture) this._suppress = true;
    }

    // valores por dispositivo
    const devVals = new Map(); // chave -> {action: valor}
    const kv = {};
    for (const id of ACTION_IDS) {
      const keys = this.keyBindings[id] || [];
      let v = 0;
      for (const k of keys) if (this.keys.has(k)) { v = 1; break; }
      kv[id] = v;
    }
    devVals.set('keyboard', kv);
    if (this.supported && !this.capture) {
      const pads = navigator.getGamepads() || [];
      for (const p of pads) {
        if (!p || !p.connected || !this.pads.has(p.index)) continue;
        const prof = this.getProfile(p);
        const pv = {};
        for (const id of ACTION_IDS) {
          let v = 0;
          for (const d of prof.actions[id] || []) { const r = this.readDescriptor(p, d); if (r > v) v = r; }
          pv[id] = v;
        }
        devVals.set('pad:' + p.index, pv);
      }
    }
    for (const r of this.remotes.values()) {
      const fake = { buttons: r.buttons.map((v) => ({ value: v, pressed: v > 0.5 })), axes: r.axes };
      const rv = {};
      for (const id of ACTION_IDS) {
        let v = 0;
        for (const d of this.remoteProfile[id] || []) { const x = this.readDescriptor(fake, d); if (x > v) v = x; }
        rv[id] = v;
      }
      devVals.set('remote:' + r.id, rv);
      // atividade do celular também conta como "último dispositivo"
    }

    // entrada global (menus): qualquer dispositivo
    const gv = {};
    for (const id of ACTION_IDS) { let v = 0; for (const dv of devVals.values()) if (dv[id] > v) v = dv[id]; gv[id] = v; }
    stepActions(this.state, gv, dt, now, this._suppress);

    // entradas por jogador
    const asg = this.assignment();
    this.players.forEach((pl, i) => {
      const devs = asg[i];
      pl.devices = devs;
      const pv = {};
      for (const id of ACTION_IDS) {
        let v = 0;
        for (const d of devs) {
          const key = d.kind === 'keyboard' ? 'keyboard' : d.kind === 'pad' ? 'pad:' + d.index : 'remote:' + d.id;
          const dv = devVals.get(key);
          if (dv && dv[id] > v) v = dv[id];
        }
        pv[id] = v;
      }
      stepActions(pl.state, pv, dt, now, this._suppress);
    });

    if (this._suppress) {
      this._suppress = ACTION_IDS.some((id) => this.state[id].value > RELEASE_T);
      if (this._suppress) for (const id of ACTION_IDS) this.state[id].repeatFire = false;
    }
  }

  // chamado no final de poll()
  value(id) { return this.state[id].value; }
  pressed(id) { return this.state[id].pressed; }
  justPressed(id) { return this.state[id].just; }
  justReleased(id) { return this.state[id].released; }
  repeat(id) { return this.state[id].repeatFire; }

  // Direção com zona morta e curva de resposta configuráveis
  steer() {
    const raw = this.state.steerRight.value - this.state.steerLeft.value;
    const dz = this.settings.deadzone;
    const a = Math.abs(raw);
    if (a < dz) return 0;
    const n = clamp((a - dz) / (1 - dz), 0, 1);
    return Math.sign(raw) * Math.pow(n, this.settings.steerCurve);
  }

  // Consome uma borda (impede que a mesma pressão seja tratada por duas telas)
  consume(id) { this.state[id].just = false; this.state[id].repeatFire = false; }
  consumeAll() { for (const id of ACTION_IDS) this.consume(id); for (const p of this.players) p.consumeAll(); }

  // ---------- Assistente de remapeamento ----------
  startCapture(onCapture, onCancel) {
    const gp = this.getActivePad();
    this.capture = {
      onCapture, onCancel, started: this.clock || 0, armed: false,
      baseAxes: gp ? Array.from(gp.axes) : [], baseButtons: gp ? gp.buttons.map((b) => b.value) : [],
      gpIndex: gp ? gp.index : -1,
    };
  }

  cancelCapture() {
    const c = this.capture;
    this.capture = null;
    if (c && c.onCancel) c.onCancel();
  }

  _pollCapture(gp, now) {
    const c = this.capture;
    if (!gp) return;
    // Aguarda 300 ms e que tudo esteja solto, registrando a posição de repouso
    if (!c.armed) {
      const anyHeld = gp.buttons.some((b) => b.value > 0.3 || b.pressed);
      if (now - c.started > 300 && !anyHeld) {
        c.armed = true;
        c.baseAxes = Array.from(gp.axes);
        c.gpIndex = gp.index;
      }
      return;
    }
    for (let i = 0; i < gp.buttons.length; i++) {
      const b = gp.buttons[i];
      if ((b.value || 0) > 0.6 || b.pressed) {
        this.capture = null;
        c.onCapture({ t: 'button', i }, gp);
        return;
      }
    }
    for (let i = 0; i < gp.axes.length; i++) {
      const base = c.baseAxes[i] ?? 0;
      const v = gp.axes[i];
      if (base > 1.1) { // hat switch
        const dirs = hatDirections(v);
        if (dirs.length === 1) { this.capture = null; c.onCapture({ t: 'hat', i, dir: dirs[0] }, gp); return; }
        continue;
      }
      if (Math.abs(v - base) > 0.6) {
        // Repouso arredondado: gatilhos em eixo repousam em -1 (ou 0 antes do 1º toque)
        let rest = Math.abs(base) > 0.8 ? Math.sign(base) : 0;
        const d = v - base > 0 ? 1 : -1;
        this.capture = null;
        c.onCapture({ t: 'axis', i, d, rest }, gp);
        return;
      }
    }
  }

  rumblePad(index, strong, weak, ms) {
    try {
      const gp = (navigator.getGamepads ? navigator.getGamepads() : [])[index];
      const va = gp && gp.vibrationActuator;
      if (va && va.playEffect) va.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak }).catch(() => {});
    } catch { /* sem vibração */ }
  }

  rumble(strong = 0.5, weak = 0.5, ms = 120) {
    if (!this.settings.vibration) return;
    const gp = this.getActivePad();
    try {
      if (gp && gp.vibrationActuator && gp.vibrationActuator.playEffect) {
        gp.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak }).catch(() => {});
      }
    } catch { /* sem vibração */ }
  }
}

function newState() {
  const st = {};
  for (const id of ACTION_IDS) st[id] = { value: 0, pressed: false, just: false, released: false, lastEdge: 0, held: 0, repeatT: 0, repeatFire: false };
  return st;
}

// Máquina de estados das ações: histerese + debounce + borda + repetição automática
function stepActions(state, vals, dt, now, suppress) {
  for (const id of ACTION_IDS) {
    const st = state[id];
    const v = vals[id] || 0;
    st.value = v;
    st.just = false; st.released = false; st.repeatFire = false;
    const was = st.pressed;
    let isP = was ? v > RELEASE_T : v > PRESS_T;
    if (isP !== was) {
      if (now - st.lastEdge < MIN_EDGE_MS) {
        isP = was; // ignora oscilação (debounce)
      } else {
        st.lastEdge = now;
        if (isP) st.just = true; else st.released = true;
      }
    }
    if (suppress) {
      // Após uma captura: a entrada ainda pressionada não deve virar comando
      st.just = false; st.released = false;
      isP = v > RELEASE_T;
      st.lastEdge = now;
    }
    st.pressed = isP;
    if (isP) {
      st.held += dt;
      if (st.just) { st.repeatFire = true; st.repeatT = REPEAT_DELAY; }
      else {
        st.repeatT -= dt;
        if (st.repeatT <= 0) { st.repeatFire = true; st.repeatT = REPEAT_RATE; }
      }
    } else st.held = 0;
    if (suppress) st.repeatFire = false;
  }
}

// Entrada de um jogador (mesma interface usada pelos menus e pela corrida)
export class PlayerInput {
  constructor(mgr, index) {
    this.mgr = mgr; this.index = index;
    this.state = newState();
    this.devices = [];
  }
  get settings() { return this.mgr.settings; }
  get connected() { return this.devices.some((d) => d.kind !== 'keyboard'); }
  get lastDevice() { return this.devices.some((d) => d.kind === 'remote') ? 'remote' : this.devices.some((d) => d.kind === 'pad') ? (this.mgr.lastDevice === 'keyboard' && this.index === 0 ? 'keyboard' : 'gamepad') : 'keyboard'; }
  deviceLabel() {
    const d = this.devices.find((x) => x.kind !== 'keyboard');
    if (!d) return this.index === 0 ? 'Teclado' : 'Nenhum';
    return d.kind === 'remote' ? '📱 ' + d.label : '🎮 ' + d.label;
  }
  value(id) { return this.state[id].value; }
  pressed(id) { return this.state[id].pressed; }
  justPressed(id) { return this.state[id].just; }
  justReleased(id) { return this.state[id].released; }
  repeat(id) { return this.state[id].repeatFire; }
  steer() {
    const raw = this.state.steerRight.value - this.state.steerLeft.value;
    const dz = this.mgr.settings.deadzone;
    const a = Math.abs(raw);
    if (a < dz) return 0;
    const n = clamp((a - dz) / (1 - dz), 0, 1);
    return Math.sign(raw) * Math.pow(n, this.mgr.settings.steerCurve);
  }
  consume(id) { this.state[id].just = false; this.state[id].repeatFire = false; }
  consumeAll() { for (const id of ACTION_IDS) this.consume(id); }
  rumble(strong = 0.5, weak = 0.5, ms = 120) {
    if (!this.mgr.settings.vibration) return;
    for (const d of this.devices) {
      if (d.kind === 'pad') this.mgr.rumblePad(d.index, strong, weak, ms);
      else if (d.kind === 'remote') { const r = this.mgr.remotes.get(d.id); if (r && r.rumble) r.rumble(strong, ms); }
    }
  }
}

export { ACTIONS };
