// HUD da corrida + minimapa + efeito de linhas de velocidade
import { formatTime } from '../util.js';
import { ITEMS } from '../config.js';

export const ITEM_ICONS = {
  missile: `<svg viewBox="0 0 64 64"><g transform="rotate(-45 32 32)"><rect x="24" y="14" width="16" height="34" rx="6" fill="#e63946" stroke="#3a0000" stroke-width="2"/><path d="M24 18 Q32 0 40 18Z" fill="#fff" stroke="#3a0000" stroke-width="2"/><path d="M24 40 L14 52 L24 48Z M40 40 L50 52 L40 48Z" fill="#ffd23f" stroke="#3a0000" stroke-width="2"/><circle cx="32" cy="26" r="4" fill="#3ee0ff"/><path d="M27 50 Q32 64 37 50Z" fill="#ff9f1c"/></g></svg>`,
  coconut: `<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="22" fill="#7a4a24" stroke="#2a1500" stroke-width="3"/><circle cx="26" cy="22" r="3.5" fill="#2a1500"/><circle cx="36" cy="20" r="3.5" fill="#2a1500"/><circle cx="32" cy="29" r="3.5" fill="#2a1500"/><path d="M18 40 Q24 46 30 44" stroke="#a06a3a" stroke-width="3" fill="none"/></svg>`,
  nitro: `<svg viewBox="0 0 64 64"><rect x="20" y="16" width="24" height="40" rx="8" fill="#ffb703" stroke="#5a2a00" stroke-width="3"/><rect x="26" y="8" width="12" height="10" rx="3" fill="#888" stroke="#333" stroke-width="2"/><path d="M34 22 L26 38 L32 38 L28 50 L40 32 L34 32 L38 22Z" fill="#fff"/></svg>`,
  shield: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="rgba(76,201,240,.45)" stroke="#4cc9f0" stroke-width="4"/><ellipse cx="24" cy="22" rx="8" ry="5" fill="rgba(255,255,255,.75)" transform="rotate(-30 24 22)"/></svg>`,
  mine: `<svg viewBox="0 0 64 64"><g stroke="#9b5de5" stroke-width="5" stroke-linecap="round"><path d="M32 6V58M6 32H58M13 13L51 51M51 13L13 51"/></g><circle cx="32" cy="32" r="17" fill="#3a2a5a" stroke="#120020" stroke-width="3"/><circle cx="32" cy="27" r="4" fill="#ff2a6d"/></svg>`,
  hyper: `<svg viewBox="0 0 64 64"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#06d6a0"/><stop offset=".5" stop-color="#3ee0ff"/><stop offset="1" stop-color="#b388ff"/></linearGradient></defs><path d="M38 4 L14 36 L30 36 L24 60 L50 24 L34 24Z" fill="url(#hg)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`,
};
const ROULETTE = Object.keys(ITEM_ICONS);

const hex = (n) => '#' + n.toString(16).padStart(6, '0');

// HUD de um jogador (tela inteira ou metade da tela)
class HudView {
  constructor(parent, index) {
    const el = document.createElement('div');
    el.className = 'hud-view p' + (index + 1);
    el.innerHTML = `
      <div class="hud-tag">J${index + 1}</div>
      <div class="hud-place"><span class="hud-place-n">8</span><span class="hud-place-s">º</span><small class="hud-place-of">/8</small></div>
      <div class="hud-lap">VOLTA <b class="hud-lap-n">1/3</b></div>
      <div class="hud-time">0:00.000</div>
      <div class="hud-laptimes"></div>
      <div class="hud-item"><div class="hud-item-icon"></div><div class="hud-item-name"></div><div class="hud-item-hint">B</div></div>
      <div class="hud-speed"><svg viewBox="0 0 120 70"><path d="M10 64 A50 50 0 0 1 110 64" class="spd-bg"/><path d="M10 64 A50 50 0 0 1 110 64" class="spd-fg"/></svg><div><b class="hud-speed-n">0</b><small>km/h</small></div></div>
      <div class="hud-drift"><span></span><span></span><span></span></div>
      <div class="hud-center"></div>
      <div class="hud-count"></div>
      <div class="hud-timeleft hidden"></div>
      <div class="hud-wrong hidden">⟲ CONTRAMÃO!</div>
      <div class="hud-lookback hidden">👀 OLHANDO PARA TRÁS</div>
      <div class="hud-done hidden">🏁 Chegou! Aguarde…</div>`;
    parent.appendChild(el);
    this.el = el;
    const q = (c) => el.querySelector('.' + c);
    this.$ = {};
    for (const c of ['hud-place', 'hud-place-n', 'hud-place-of', 'hud-lap-n', 'hud-time', 'hud-laptimes', 'hud-item', 'hud-item-icon', 'hud-item-name', 'hud-item-hint', 'hud-speed', 'hud-speed-n', 'hud-drift', 'hud-center', 'hud-count', 'hud-wrong', 'hud-lookback', 'hud-timeleft', 'hud-done']) this.$[c] = q(c);
    this.arc = el.querySelector('.spd-fg');
    this.lastItem = undefined; this.rollIdx = 0; this.lastCount = 0; this._lt = '';
    this.speedCanvas = document.createElement('canvas');
    this.speedCanvas.className = 'speedlines';
    el.prepend(this.speedCanvas);
    this.slCtx = this.speedCanvas.getContext('2d');
  }

  remove() { this.el.remove(); }

  update(st, input) {
    const $ = this.$;
    $['hud-place-n'].textContent = st.place;
    $['hud-place-of'].textContent = '/' + st.n;
    $['hud-place'].classList.toggle('p1', st.place === 1);
    $['hud-place'].style.display = st.n > 1 ? '' : 'none';
    $['hud-lap-n'].textContent = `${st.lap}/${st.laps}`;
    $['hud-time'].textContent = formatTime(st.time);
    let lt = '';
    if (!st.multi) st.lapTimes.forEach((t, i) => { lt += `<div>V${i + 1}: ${formatTime(t)}${t === st.bestLap ? ' ⭐' : ''}</div>`; });
    if (this._lt !== lt) { $['hud-laptimes'].innerHTML = lt; this._lt = lt; }
    // item
    const itemBox = $['hud-item'];
    if (st.roulette) {
      this.rollIdx = (this.rollIdx + 1) % (ROULETTE.length * 4);
      if (this.rollIdx % 4 === 0) $['hud-item-icon'].innerHTML = ITEM_ICONS[ROULETTE[(this.rollIdx / 4) % ROULETTE.length]];
      itemBox.classList.add('rolling'); itemBox.classList.remove('ready');
      $['hud-item-name'].textContent = '';
      this.lastItem = '__roll';
    } else if (st.item !== this.lastItem) {
      this.lastItem = st.item;
      itemBox.classList.remove('rolling');
      itemBox.classList.toggle('ready', !!st.item);
      $['hud-item-icon'].innerHTML = st.item ? ITEM_ICONS[st.item] : '';
      $['hud-item-name'].textContent = st.item ? ITEMS[st.item].name : '';
    }
    const dev = input ? input.lastDevice : 'gamepad';
    const hint = dev === 'keyboard' ? 'E' : dev === 'remote' ? 'ITEM' : 'B';
    if ($['hud-item-hint'].textContent !== hint) $['hud-item-hint'].textContent = hint;
    // velocidade
    const sp = Math.round(st.speed);
    $['hud-speed-n'].textContent = sp;
    this.arc.style.strokeDashoffset = String(157 * (1 - Math.min(1, sp / 170)));
    $['hud-speed'].classList.toggle('boost', st.boosting);
    // drift
    const dr = $['hud-drift'];
    dr.classList.toggle('on', st.driftTier >= 0);
    for (let i = 0; i < 3; i++) dr.children[i].className = st.driftTier > i ? 't' + (i + 1) : '';
    // contagem
    if (st.countdown !== this.lastCount) {
      this.lastCount = st.countdown;
      $['hud-count'].innerHTML = st.countdown > 0 ? `<span class="n">${st.countdown}</span>` : '';
    }
    // mensagens
    const center = $['hud-center'];
    const ids = new Set(st.messages.map((m) => String(m.id)));
    for (const node of Array.from(center.children)) if (!ids.has(node.dataset.id)) node.remove();
    for (const m of st.messages) {
      if (!center.querySelector(`[data-id="${m.id}"]`)) {
        const d = document.createElement('div');
        d.className = 'msg ' + m.kind; d.dataset.id = m.id; d.textContent = m.text;
        center.appendChild(d);
      }
    }
    $['hud-wrong'].classList.toggle('hidden', !st.wrongWay);
    $['hud-lookback'].classList.toggle('hidden', !st.lookBack);
    $['hud-done'].classList.toggle('hidden', !(st.multi && st.finished && st.state === 'running'));
    const tl = $['hud-timeleft'];
    if (st.timeLeft !== null && st.timeLeft !== undefined) { tl.classList.remove('hidden'); tl.textContent = `⏱ ${Math.ceil(st.timeLeft)}s`; tl.classList.toggle('urgent', st.timeLeft < 10); }
    else tl.classList.add('hidden');
    this.drawSpeedLines(st);
  }

  drawSpeedLines(st) {
    const c = this.speedCanvas, g = this.slCtx;
    const w = Math.max(64, Math.floor(this.el.clientWidth / 3)), h = Math.max(64, Math.floor(this.el.clientHeight / 3));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const p = st.kart;
    const intensity = (st.boosting ? 1 : 0) + Math.max(0, Math.abs(p.speed) / p.stats.maxSpeed - 0.85) * 3;
    if (intensity <= 0.05 || st.state === 'intro') { if (this._slDrawn) { g.clearRect(0, 0, w, h); this._slDrawn = false; } return; }
    g.clearRect(0, 0, w, h);
    this._slDrawn = true;
    const cx = w / 2, cy = h * 0.55;
    const n = Math.floor(10 + intensity * 18);
    g.strokeStyle = st.hyper ? 'rgba(160,255,230,0.35)' : 'rgba(255,255,255,0.28)';
    g.lineWidth = 1.5;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r0 = Math.max(w, h) * (0.35 + Math.random() * 0.25);
      const len = 12 + Math.random() * 35 * Math.min(1.5, intensity);
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 0.7);
      g.lineTo(cx + Math.cos(a) * (r0 + len), cy + Math.sin(a) * (r0 + len) * 0.7);
      g.stroke();
    }
  }
}

export class Hud {
  constructor() {
    this.el = document.getElementById('hud');
    this.mm = document.getElementById('minimap');
    this.mmCtx = this.mm.getContext('2d');
    this.standEl = document.getElementById('hud-standings');
    this.views = [];
    this.standTick = 0;
  }

  show(v) { this.el.classList.toggle('hidden', !v); }

  // monta uma vista por jogador
  setup(race) {
    for (const v of this.views) v.remove();
    this.views = race.humans.map((k, i) => new HudView(this.el, i));
    this.el.classList.toggle('split', race.humans.length > 1);
    this.stack = null;
    this.setTrack(race.track);
  }

  setTrack(track) {
    this.track = track;
    const b = track.bounds();
    const pad = 30;
    const w = b.maxX - b.minX + pad * 2, h = b.maxZ - b.minZ + pad * 2;
    const s = 200 / Math.max(w, h);
    this.mmT = { s, ox: 110 - ((b.minX + b.maxX) / 2) * s, oz: 110 - ((b.minZ + b.maxZ) / 2) * s };
    // pré-renderiza a pista
    const c = document.createElement('canvas'); c.width = 220; c.height = 220;
    const g = c.getContext('2d');
    const P = (x, z) => [x * s + this.mmT.ox, z * s + this.mmT.oz];
    g.lineCap = 'round'; g.lineJoin = 'round';
    const path = () => { g.beginPath(); for (let i = 0; i <= track.n; i += 4) { const [x, y] = P(track.px[i % track.n], track.pz[i % track.n]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
    g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 12; path(); g.stroke();
    g.strokeStyle = '#e8e8f0'; g.lineWidth = 7; path(); g.stroke();
    for (const sc of track.shortcuts) {
      g.strokeStyle = sc.bridge ? '#ff8a3a' : '#c9a36a'; g.lineWidth = 4; g.setLineDash([4, 4]);
      g.beginPath(); for (let i = 0; i < sc.m; i++) { const [x, y] = P(sc.px[i], sc.pz[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      g.setLineDash([]);
    }
    const f = track.frameAt(0);
    const [sx, sy] = P(f.x, f.z);
    g.fillStyle = '#ffd23f'; g.fillRect(sx - 5, sy - 5, 10, 10);
    this.mmBase = c;
  }

  update(race) {
    if (!this.views.length) return;
    const stack = race.layout === 'stack';
    if (stack !== this.stack) { this.stack = stack; this.el.classList.toggle('stack', stack); }
    race.humans.forEach((k, i) => { if (this.views[i]) this.views[i].update(race.hudState(k), k.human.input); });
    // classificação (1 jogador; atualiza 6x/s)
    this.standTick++;
    const multi = race.humans.length > 1;
    if (this.standTick % 10 === 0) {
      let h = '';
      if (race.karts.length > 1 && !multi) {
        for (const k of race.standings || race.karts) {
          h += `<div class="${k.human ? 'me' : ''}">${k.human ? 'Você' : k.name}<i style="background:${hex(k.character.color)}"></i><em>${k.place}º</em></div>`;
        }
      }
      if (this._stand !== h) { this.standEl.innerHTML = h; this._stand = h; }
    }
    this.drawMinimap(race);
  }

  drawMinimap(race) {
    const g = this.mmCtx;
    g.clearRect(0, 0, 220, 220);
    if (this.mmBase) g.drawImage(this.mmBase, 0, 0);
    const { s, ox, oz } = this.mmT;
    for (const e of race.items.entities) {
      if (e.type !== 'missile') continue;
      g.fillStyle = '#ff3355'; g.beginPath(); g.arc(e.x * s + ox, e.z * s + oz, 3, 0, 7); g.fill();
    }
    const ks = [...race.karts].sort((a, b) => (a.human ? 1 : 0) - (b.human ? 1 : 0));
    for (const k of ks) {
      const x = k.x * s + ox, y = k.z * s + oz;
      if (k.human) {
        g.save(); g.translate(x, y); g.rotate(-k.heading);
        g.fillStyle = hex(k.human.color); g.strokeStyle = '#000'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(0, 8); g.lineTo(6, -6); g.lineTo(-6, -6); g.closePath(); g.fill(); g.stroke();
        g.restore();
      } else {
        g.fillStyle = hex(k.character.color); g.strokeStyle = '#fff'; g.lineWidth = 1.5;
        g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); g.stroke();
      }
    }
  }
}
