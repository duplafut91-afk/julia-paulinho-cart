// Paulinho e Julia KART — ponto de entrada (roda inteiro no celular principal)
import * as THREE from 'three';
import { loadSettings, saveSettings, loadRecords, saveRecords, isMobileDevice } from './storage.js';
import { InputManager } from './input/input.js';
import { AudioEngine } from './audio/audio.js';
import { Navigator } from './ui/nav.js';
import * as S from './ui/screens.js';
import { Hud } from './ui/hud.js';
import { Race } from './game/race.js';
import { buildKart } from './game/kartModel.js';
import { CHARACTERS, BODIES, TRACKS, POINTS, CUPS } from './config.js';
import { setMaxAnisotropy } from './world/textures.js';
import { ControllerHost } from './net/host.js';

const STAGE_H = 720; // altura do "palco" virtual da interface
const h = (tag, attrs = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); for (const c of kids) if (c != null) el.append(c); return el; };

class App {
  constructor() {
    this.mobile = isMobileDevice();
    document.body.classList.toggle('touch', this.mobile || navigator.maxTouchPoints > 0);
    this.settings = loadSettings();
    this.records = loadRecords();
    this.input = new InputManager(this.settings, () => this.saveSettings());
    this.audio = new AudioEngine(this.settings);
    this.nav = new Navigator(this.input, this.audio);
    this.hud = new Hud();
    this.cfg = { mode: 'quick', track: 0 };
    this.uiRoot = document.getElementById('ui');
    this.overlay = document.getElementById('overlay');
    this.race = null;
    this.state = 'menu';
    this.current = null;

    // renderizador: sem MSAA em celulares (muito caro com telas de alta densidade)
    const aa = !this.mobile && this.settings.quality === 'high';
    const r = new THREE.WebGLRenderer({ antialias: aa, powerPreference: 'high-performance', stencil: false });
    r.shadowMap.enabled = false; // cada corrida liga conforme a opção "Sombras"
    r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    document.getElementById('game').appendChild(r.domElement);
    this.renderer = r;
    setMaxAnisotropy(Math.min(this.mobile ? 4 : 8, r.capabilities.getMaxAnisotropy()));
    this.renderScale = 1;
    this.applyQuality();
    const onResize = () => this.resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', () => setTimeout(onResize, 250));
    if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);
    this.resize();

    this._buildPreview();
    this._bindPadEvents();
    this._bindAudioUnlock();
    this._bindLifecycle();
    this._initRemoteControllers();
    if (this.players > 1) this.host.start(); // reconecta o celular-controle de uma sessão anterior

    this.last = performance.now();
    this.fpsAcc = 0; this.fpsFrames = 0;
    this.perf = { acc: 0, frames: 0, slowFor: 0, fastFor: 0, warm: 0 };
    this.go('title');
    requestAnimationFrame((t) => this.loop(t));
  }

  get players() { return Math.min(2, Math.max(1, this.settings.players || 1)); }

  saveSettings() { saveSettings(this.settings); }
  applySettings() { this.audio.applyVolumes(); this.saveSettings(); document.getElementById('fps').classList.toggle('hidden', !this.settings.showFps); }

  // resolução máxima por qualidade (multiplicador de pixels do aparelho)
  maxPixelRatio() {
    const q = this.settings.quality;
    const dpr = window.devicePixelRatio || 1;
    const cap = this.mobile ? (q === 'high' ? 2 : q === 'medium' ? 1.5 : 1.1) : (q === 'high' ? 2 : q === 'medium' ? 1.5 : 1);
    return Math.min(dpr, cap);
  }
  applyQuality() {
    const pr = Math.max(0.5, this.maxPixelRatio() * this.renderScale);
    if (Math.abs(this.renderer.getPixelRatio() - pr) > 0.01) this.renderer.setPixelRatio(pr);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h);
    if (this.previewCam) { this.previewCam.aspect = w / h; this.previewCam.updateProjectionMatrix(); }
    // palco da interface: altura virtual fixa (720), largura acompanha a proporção da tela.
    // Respeita o entalhe (notch) do iPhone deitado via safe-area.
    const probe = getComputedStyle(document.getElementById('safe-probe'));
    const sl = parseFloat(probe.paddingLeft) || 0, sr = parseFloat(probe.paddingRight) || 0;
    const st = parseFloat(probe.paddingTop) || 0, sb = parseFloat(probe.paddingBottom) || 0;
    const aw = Math.max(200, w - sl - sr), ah = Math.max(200, h - st - sb);
    let scale = ah / STAGE_H;
    let vw = aw / scale;
    if (vw < 1100) { scale = aw / 1100; vw = 1100; } // telas estreitas: limita pela largura
    const vh = ah / scale;
    const o = this.overlay;
    o.style.width = vw + 'px'; o.style.height = vh + 'px';
    o.style.transform = `translate(${sl}px, ${st}px) scale(${scale})`;
    this.uiScale = scale;
  }

  toast(text, kind = '') {
    const box = document.getElementById('toast');
    const d = document.createElement('div');
    d.className = kind; d.textContent = text;
    box.appendChild(d);
    setTimeout(() => d.remove(), 3500);
  }

  // ---------- controles: conexão/desconexão ----------
  _bindPadEvents() {
    this.input.on('connect', (p) => {
      if (p.remote) this.toast('📱 Celular conectado como controle');
      else this.toast(`🎮 Controle conectado: ${p.id.slice(0, 60)}${p.mapping === 'standard' ? '' : ' (mapeamento não-padrão — veja Configurar controle)'}`);
      this.audio.sfx('menuSelect');
      this._padStatus();
      if (this.current && this.current.onDevices) this.current.onDevices();
    });
    this.input.on('disconnect', (p) => {
      this.toast(p.remote ? '⚠ Celular (controle) desconectou' : `⚠ Controle desconectado: ${p.id.slice(0, 50)}`, 'bad');
      this._padStatus();
      if (this.current && this.current.onDevices) this.current.onDevices();
      if (this.state === 'race' && this.race && !this.race.paused && this.race.state !== 'finished') this.pause();
    });
    this.input.on('any', (e) => { if (e.device === 'gamepad') this.audio.resume(); });
    this._padStatus();
  }

  _padStatus() {
    const el = document.getElementById('pad-status');
    const n = this.input.padList().length;
    const r = this.input.remotes.size;
    el.className = n || r ? 'ok' : 'none';
    const parts = [];
    if (n) parts.push(`🎮 ${n} controle${n > 1 ? 's' : ''}`);
    if (r) parts.push(`📱 ${r} celular${r > 1 ? 'es' : ''}`);
    el.textContent = parts.length ? parts.join(' · ') : '🎮 Nenhum controle — conecte e pressione um botão';
    if (!this.input.supported && !r) el.textContent = '⚠ Navegador sem suporte à Gamepad API';
  }

  _bindAudioUnlock() {
    // iOS só libera o áudio dentro de um toque/clique
    const unlock = () => { this.audio.resume(); if (!this.audio.music && this.audio.running) this.audio.playMusic('menu'); this._audioHint(); };
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) window.addEventListener(ev, unlock, { passive: true });
    setInterval(() => this._audioHint(), 1000);
  }
  _audioHint() {
    const running = this.audio.running;
    document.getElementById('audio-hint').classList.toggle('hidden', !!running);
    if (running && !this.audio.music && this.state === 'menu') this.audio.playMusic('menu');
  }

  // mantém a tela acesa e pausa ao sair do app
  _bindLifecycle() {
    this.wakeLock = null;
    const requestWake = async () => {
      try {
        if ('wakeLock' in navigator && document.visibilityState === 'visible' && !this.wakeLock) {
          this.wakeLock = await navigator.wakeLock.request('screen');
          this.wakeLock.addEventListener('release', () => { this.wakeLock = null; });
        }
      } catch { /* sem wake lock */ }
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') { requestWake(); this.audio.resume(); this.last = performance.now(); }
      else if (this.state === 'race' && this.race && !this.race.paused && this.race.state !== 'finished') this.pause();
    });
    for (const ev of ['pointerup', 'keydown']) window.addEventListener(ev, requestWake, { passive: true });
    this.input.on('any', requestWake);
    // bloqueia zoom por gesto/duplo toque no iOS
    document.addEventListener('gesturestart', (e) => e.preventDefault());
    document.addEventListener('dblclick', (e) => e.preventDefault());
    requestWake();
  }

  // ---------- celular como controle ----------
  _initRemoteControllers() {
    this.host = new ControllerHost({
      onJoin: (id, info) => {
        this.input.setRemote(id, { label: info.name || 'Celular', rumble: (s, ms) => this.host.send(id, { t: 'vib', ms, s }) });
        this._sendControllerState(true);
      },
      onInput: (id, b, a) => this.input.updateRemoteState(id, b, a),
      onLeave: (id) => this.input.removeRemote(id),
      onStatus: () => { if (this.current && this.current.onNetStatus) this.current.onNetStatus(); },
    });
    this._ctrlStateT = 0;
  }

  // envia ao celular-controle o que ele precisa mostrar (tela atual, posição, item…)
  _sendControllerState(force = false) {
    if (!this.host || !this.host.peers.size) return;
    let msg;
    const rk = this.race && this.race.humans.find((k) => k.human.input.devices.some((d) => d.kind === 'remote'));
    if (rk && this.state === 'race') {
      msg = { t: 'state', screen: 'race', player: rk.human.index + 1, place: rk.place, n: this.race.karts.length, lap: Math.max(1, Math.min(rk.lap, this.race.laps)), laps: this.race.laps, item: rk.item, rolling: rk.rouletteT > 0, finished: !!rk.finished };
    } else {
      msg = { t: 'state', screen: this.state === 'paused' ? 'pause' : 'menu', title: this.current && this.current.title ? this.current.title : '', yourTurn: !!(this.current && this.current.p2Turn) };
    }
    const sig = JSON.stringify(msg);
    if (!force && sig === this._lastCtrlSig) return;
    this._lastCtrlSig = sig;
    for (const id of this.host.peers.keys()) this.host.send(id, msg);
  }

  // ---------- vitrine 3D do kart (menu) ----------
  _buildPreview() {
    const sc = new THREE.Scene();
    sc.background = new THREE.Color(0x140c30);
    sc.fog = new THREE.Fog(0x140c30, 20, 60);
    sc.add(new THREE.HemisphereLight(0xb0a0ff, 0x302050, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(5, 10, 6);
    sc.add(key);
    const rim = new THREE.DirectionalLight(0xff2a6d, 2.0); rim.position.set(-6, 4, -6); sc.add(rim);
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.5, 0.5, 48), new THREE.MeshStandardMaterial({ color: 0x2a1f5c, metalness: 0.5, roughness: 0.3 }));
    plat.position.y = -0.25; sc.add(plat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.08, 8, 64), new THREE.MeshBasicMaterial({ color: 0x3ee0ff }));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.02; sc.add(ring);
    const turn = new THREE.Group(); sc.add(turn);
    this.previewScene = sc; this.previewTurn = turn;
    this.previewCam = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
    this.previewCam.position.set(-0.5, 3.6, 12.5);
    this.previewCam.lookAt(-0.5, 0.9, 0);
    this.previewVisible = false;
    this.preview = {
      show: (v) => { this.previewVisible = v; },
      setKart: (ci, bi) => {
        turn.clear();
        const m = buildKart(CHARACTERS[ci], BODIES[bi]);
        m.blob.visible = true;
        turn.add(m.root);
      },
    };
    turn.position.x = 2.6;
    plat.position.x = 2.6; ring.position.x = 2.6;
  }

  // ---------- telas ----------
  go(name, opts = {}) {
    if (this.current && this.current.onLeave) this.current.onLeave();
    const map = {
      title: S.titleScreen, modes: S.modesScreen, character: (a) => S.characterScreen(a, opts), track: S.trackScreen, champSetup: S.champSetupScreen,
      settings: (a) => S.settingsScreen(a, opts), pauseOptions: (a) => S.settingsScreen(a, { overlay: true }),
      controller: (a) => S.controllerScreen(a, opts), pause: S.pauseScreen, results: (a) => S.resultsScreen(a, opts),
      champStandings: S.champStandingsScreen, records: S.recordsScreen, lobby: (a) => S.lobbyScreen(a, opts),
    };
    const scr = map[name](this, opts);
    this.uiRoot.replaceChildren(scr.el);
    this.current = scr;
    this.currentName = name;
    // telas de um jogador específico (ex.: escolha do piloto do J2) usam só a entrada dele
    this.nav.input = scr.input || this.input;
    this.nav.setRoot(scr.el, { onBack: scr.onBack, focus: scr.focus });
    if (this.state === 'menu' && name !== 'character') this.previewVisible = false;
    this._sendControllerState();
  }

  hideUi() { this.uiRoot.replaceChildren(); this.current = null; this.nav.input = this.input; this.nav.setRoot(null); }

  // ---------- corrida ----------
  startRace(cfg) {
    this.lastRaceCfg = cfg;
    this.endRace();
    const bar = h('i');
    const label = h('small', {}, 'Preparando…');
    const def = TRACKS[cfg.trackIndex];
    this.uiRoot.replaceChildren(h('div', { class: 'screen bg' }, h('div', { class: 'loading' }, def.name, h('div', { class: 'load-sub' }, def.subtitle), h('div', { class: 'load-bar' }, bar), label)));
    this.current = null;
    this.nav.setRoot(null);
    this.audio.resume();
    this.state = 'loading';
    const token = (this._loadToken = (this._loadToken || 0) + 1);
    // deixa o navegador desenhar o "carregando" antes de montar a cena (carregamento progressivo)
    setTimeout(async () => {
      if (token !== this._loadToken) return;
      this.renderScale = 1;
      this.applyQuality();
      const s = this.settings;
      const players = [{ char: s.lastCharacter, body: s.lastBody, input: this.input.players[0] }];
      if (this.players > 1) players.push({ char: s.p2Character, body: s.p2Body, input: this.input.players[1] });
      const race = new Race({
        renderer: this.renderer, audio: this.audio, settings: s, trackDef: def, mobile: this.mobile,
        mode: cfg.mode, difficulty: cfg.difficulty, level: cfg.level || 0, players, rivalChar: cfg.rival,
      });
      try {
        await race.build((p, text) => { bar.style.width = Math.round(p * 100) + '%'; if (text) label.textContent = text; });
      } catch (e) {
        console.error(e);
        label.textContent = 'Erro ao montar a pista: ' + e.message;
        throw e;
      }
      if (token !== this._loadToken) { race.dispose(); return; }
      this.race = race;
      this.race.onFinish = (res) => this.onRaceFinished(res);
      this.resize();
      this.hud.setup(this.race);
      this.hud.show(true);
      this.hideUi();
      this.state = 'race';
      document.body.classList.add('racing');
      this.perf = { acc: 0, frames: 0, slowFor: 0, fastFor: 0, warm: 1.5 };
      this._sendControllerState(true);
    }, 30);
  }

  restartRace() { if (this.lastRaceCfg) this.startRace(this.lastRaceCfg); }

  endRace() {
    this._loadToken = (this._loadToken || 0) + 1; // cancela um carregamento em andamento
    if (this.race) { this.race.dispose(); this.race = null; }
    this.hud.show(false);
    document.body.classList.remove('racing');
  }

  quitToMenu() {
    this.endRace();
    this.champ = null;
    this.state = 'menu';
    this.audio.playMusic('menu');
    this.go('title');
  }

  pause() {
    if (!this.race || this.race.paused) return;
    this.race.paused = true;
    this.state = 'paused';
    this.go('pause');
  }

  resume() {
    if (!this.race) return;
    this.race.paused = false;
    this.state = 'race';
    this.hideUi();
    this.input.consumeAll();
    this._sendControllerState(true);
  }

  onRaceFinished(results) {
    const race = this.race;
    const def = race.track.def;
    const humans = results.filter((r) => r.isPlayer);
    // recordes (melhor volta de qualquer jogador; tempo de corrida de quem realmente terminou)
    const rec = this.records[def.id] || (this.records[def.id] = {});
    let newRecord = false;
    for (const me of humans) {
      if (isFinite(me.bestLap) && (!rec.bestLap || me.bestLap < rec.bestLap)) { rec.bestLap = me.bestLap; newRecord = true; }
      if (!me.estimated && (!rec.bestRace || race.laps > (rec.bestRaceLaps || 0) || (race.laps === rec.bestRaceLaps && me.time < rec.bestRace))) {
        rec.bestRace = me.time; rec.bestRaceLaps = race.laps;
      }
    }
    if (humans.some((h) => h.place === 1) && results.length > 1) rec.wins = (rec.wins || 0) + 1;
    saveRecords(this.records);
    // campeonato
    if (race.mode === 'championship' && this.champ) {
      for (const r of results) {
        const key = r.isPlayer ? '__p' + r.playerIndex : r.character.id;
        const e = this.champ.points[key] || (this.champ.points[key] = { name: r.isPlayer ? r.character.name : r.name, label: r.label, isPlayer: r.isPlayer, playerIndex: r.playerIndex, color: r.character.color, pts: 0 });
        e.pts += POINTS[r.place - 1] || 0;
      }
    }
    this.audio.playMusic('results');
    this.state = 'results';
    this.go('results', { results, mode: race.mode, champ: this.champ, trackDef: def, newRecord, multi: race.multi });
  }

  startChampionship(cup = 0) {
    const C = CUPS[cup] || CUPS[0];
    this.champ = { index: 0, points: {}, difficulty: this.settings.difficulty, multi: this.players > 1, tracks: C.tracks, name: C.name };
    this.startRace({ mode: 'championship', trackIndex: C.tracks[0], difficulty: this.settings.difficulty, level: 0 });
  }
  nextChampRace() {
    const c = this.champ;
    c.index++;
    // no Grande Prêmio (8 pistas) a IA cresce mais devagar
    const level = c.tracks.length > 3 ? Math.floor(c.index / 2.5) : c.index;
    this.startRace({ mode: 'championship', trackIndex: c.tracks[c.index], difficulty: c.difficulty, level });
  }

  // ---------- loop principal ----------
  loop(t) {
    requestAnimationFrame((tt) => this.loop(tt));
    const dt = Math.min(0.1, Math.max(0, (t - this.last) / 1000));
    this.last = t;
    this.frame(dt);
    // FPS
    this.fpsAcc += dt; this.fpsFrames++;
    if (this.fpsAcc > 0.5) {
      this.fps = this.fpsFrames / this.fpsAcc;
      if (this.settings.showFps) document.getElementById('fps').textContent = `${this.fps.toFixed(0)} FPS · ${this.renderer.getPixelRatio().toFixed(2)}x`;
      this.fpsAcc = 0; this.fpsFrames = 0;
    }
    this._dynamicResolution(dt);
  }

  // Resolução dinâmica: se o celular não mantém ~50 FPS, reduz os pixels; se sobra folga, aumenta.
  _dynamicResolution(dt) {
    if (!this.settings.dynamicResolution || !this.race || this.state !== 'race') return;
    const p = this.perf;
    if (p.warm > 0) { p.warm -= dt; return; }
    p.acc += dt; p.frames++;
    if (p.acc < 1) return;
    const fps = p.frames / p.acc;
    p.acc = 0; p.frames = 0;
    if (fps < 50) { p.slowFor++; p.fastFor = 0; } else if (fps > 57) { p.fastFor++; p.slowFor = 0; } else { p.slowFor = 0; p.fastFor = 0; }
    const minScale = 0.55;
    if (p.slowFor >= 2 && this.renderScale > minScale) { this.renderScale = Math.max(minScale, this.renderScale - 0.1); p.slowFor = 0; this.applyQuality(); }
    else if (p.fastFor >= 4 && this.renderScale < 1) { this.renderScale = Math.min(1, this.renderScale + 0.05); p.fastFor = 0; this.applyQuality(); }
  }

  frame(dt) {
    this.input.poll(dt);
    const inp = this.input;
    if (this.state === 'race' && this.race) {
      if (inp.justPressed('pause') && this.race.state !== 'finished') { inp.consume('pause'); this.pause(); }
      else if (inp.justPressed('options') && this.race.state !== 'finished') { inp.consume('options'); this.pause(); this.go('pauseOptions'); }
    } else if (this.state === 'paused') {
      if (inp.justPressed('pause') && this.currentName === 'pause') { inp.consume('pause'); this.resume(); }
    }
    if (this.current) {
      this.nav.update();
      if (this.current && this.current.update) this.current.update(dt);
    }
    if (this.race) {
      this.race.update(dt);
      if (this.state === 'race' || this.state === 'paused' || this.state === 'results') this.hud.update(this.race);
      this.race.render(this.renderer);
    } else if (this.previewVisible) {
      this.previewTurn.rotation.y += dt * 0.6;
      this.renderer.render(this.previewScene, this.previewCam);
    } else {
      this.renderer.setClearColor(0x0c0820);
      this.renderer.clear();
    }
    this._ctrlStateT -= dt;
    if (this._ctrlStateT <= 0) { this._ctrlStateT = 0.2; this._sendControllerState(); }
  }
}

function start() {
  if (window.__app) return;
  try {
    window.__app = new App();
    const boot = document.getElementById('boot');
    if (boot && !boot.dataset.err) boot.remove();
  } catch (e) {
    console.error(e);
    document.body.innerHTML = `<div style="color:#fff;padding:40px;font-family:sans-serif"><h2>Não foi possível iniciar o jogo</h2><p>${e.message}</p><p>Verifique se o navegador suporta WebGL.</p></div>`;
  }
}
// o jogo pode ser carregado depois do DOM pronto (carregador em pedaços)
if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', start); else start();

// Service worker: permite instalar na tela inicial e abrir sem internet (só em https)
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const reg = () => navigator.serviceWorker.register('sw.js').catch(() => {});
  if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg);
}
