// Controle virtual: roda no celular do Jogador 2 (aberto pelo QR Code).
// Imita um gamepad "standard" e envia o estado em tempo real para o celular do jogo.
import { MqttClient } from '../net/mqtt.js';
import { RtcLink } from '../net/rtc.js';
import { BROKERS, hostTopic, clientTopic, randomId, encodeInput, BTN } from '../net/protocol.js';
import { ITEM_ICONS } from '../ui/hud.js';

const params = new URLSearchParams(location.search);
const ROOM = (params.get('r') || '').replace(/[^a-z0-9]/gi, '').slice(0, 24);
const BROKER = params.get('bu') || BROKERS[Math.min(BROKERS.length - 1, Math.max(0, parseInt(params.get('b') || '0', 10) || 0))];
const app = document.getElementById('app');

// ---------- opções salvas ----------
const OPT_KEY = 'jpcart.ctrl';
const opts = Object.assign({ steer: 'stick', auto: true, vib: true, invert: false }, (() => { try { return JSON.parse(localStorage.getItem(OPT_KEY) || '{}'); } catch { return {}; } })());
const saveOpts = () => { try { localStorage.setItem(OPT_KEY, JSON.stringify(opts)); } catch { /* */ } };

let cid;
try { cid = sessionStorage.getItem('jpcart.cid'); } catch { /* */ }
if (!cid) { cid = 'c' + randomId(8); try { sessionStorage.setItem('jpcart.cid', cid); } catch { /* */ } }

// ---------- estado ----------
const buttons = new Array(17).fill(0);
const axes = [0, 0];
let screenMode = 'menu'; // menu | race | pause
let info = {};
let link = 'off'; // off | connecting | joining | ok
let via = 'internet';
let latency = null;
let mqtt = null, rtc = null;
let lastHostMsg = 0;
let seq = 0;

const vibrate = (ms) => { if (opts.vib && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) { try { navigator.vibrate(ms); } catch { /* */ } } };

// ---------- comunicação ----------
function sendToHost(msg) {
  if (rtc && rtc.send(msg)) return;
  if (mqtt && mqtt.connected) mqtt.publish(hostTopic(ROOM), { ...msg, from: cid });
}

function onHost(msg) {
  lastHostMsg = performance.now();
  switch (msg.t) {
    case 'welcome':
      if (link !== 'ok') { link = 'ok'; render(); startRtc(); vibrate(40); }
      break;
    case 'who': sendToHost({ t: 'hello', name: deviceName() }); break;
    case 'full': link = 'full'; render(); break;
    case 'kicked': link = 'kicked'; render(); break;
    case 'state': {
      const prev = screenMode;
      screenMode = msg.screen === 'race' ? 'race' : msg.screen === 'pause' ? 'pause' : 'menu';
      info = msg;
      if (prev !== screenMode) render(); else updateInfo();
      break;
    }
    case 'vib': vibrate(Math.min(400, msg.ms || 100)); break;
    case 'pong': latency = (performance.now() - msg.ts) / 2; sendToHost({ t: 'lat', v: latency }); updateStatus(); break;
    case 'sig': if (rtc) rtc.handleSignal(msg); break;
    default: break;
  }
}

function deviceName() {
  const ua = navigator.userAgent;
  if (/iPhone/.test(ua)) return 'iPhone';
  if (/iPad/.test(ua)) return 'iPad';
  if (/Android/.test(ua)) return 'Android';
  return 'Celular';
}

function startRtc() {
  if (rtc || typeof RTCPeerConnection === 'undefined') return;
  rtc = new RtcLink('offer', (s) => { if (mqtt && mqtt.connected) mqtt.publish(hostTopic(ROOM), { t: 'sig', from: cid, ...s }); }, {
    onOpen: () => { via = 'direto'; updateStatus(); },
    onMessage: (m) => onHost(m),
    onClose: () => { via = 'internet'; rtc = null; updateStatus(); setTimeout(() => { if (link === 'ok') startRtc(); }, 3000); },
  });
}

async function connect() {
  if (!ROOM) { link = 'noroom'; render(); return; }
  link = 'connecting'; render();
  for (let attempt = 0; ; attempt++) {
    const c = new MqttClient(BROKER, cid + randomId(3), {
      onMessage: (topic, payload) => { try { onHost(JSON.parse(payload)); } catch { /* */ } },
      onClose: () => { mqtt = null; if (link === 'ok' && rtc && rtc.open) return; link = 'connecting'; render(); setTimeout(connect, 1500); },
    });
    try {
      await c.connect(7000);
      mqtt = c;
      c.subscribe(clientTopic(ROOM, cid));
      if (link !== 'ok') { link = 'joining'; render(); }
      break;
    } catch {
      await new Promise((r) => setTimeout(r, Math.min(5000, 1000 + attempt * 1000)));
    }
  }
  // apresenta-se até o jogo responder
  const hello = () => { if (link === 'joining') { sendToHost({ t: 'hello', name: deviceName() }); setTimeout(hello, 1000); } };
  hello();
}

// laço de envio: imediato quando algo muda; senão, "batimento" a cada 250 ms
let lastSent = '', lastSentAt = 0, lastPing = 0;
function tick(now) {
  requestAnimationFrame(tick);
  if (link !== 'ok') return;
  readTilt();
  const b = buttons.slice();
  if (screenMode === 'race' && opts.auto && b[BTN.LT] < 0.5) b[BTN.RT] = 1; // acelerar sozinho
  const msg = encodeInput(b, axes);
  const sig = `${msg.m}|${msg.l}|${msg.r}|${msg.x}|${msg.y}`;
  if (sig !== lastSent || now - lastSentAt > 250) {
    msg.s = ++seq;
    sendToHost(msg);
    lastSent = sig; lastSentAt = now;
  }
  if (now - lastPing > 2000) { lastPing = now; sendToHost({ t: 'ping', ts: now }); }
  if (lastHostMsg && now - lastHostMsg > 7000) { lastHostMsg = 0; link = 'joining'; render(); const hello = () => { if (link === 'joining') { sendToHost({ t: 'hello', name: deviceName() }); setTimeout(hello, 1000); } }; hello(); }
}

// ---------- interface ----------
const ICON = (name) => (name && ITEM_ICONS[name]) || '';
const ROLL = Object.keys(ITEM_ICONS);

function topBar() {
  const p = info.player || 2;
  return `<div class="top">
    <span class="badge ${p === 1 ? 'p1' : ''}">J${p}</span>
    <span class="status" id="st"></span>
    <span class="race-info ${screenMode === 'race' ? '' : 'hidden'}"><span class="pos" id="pos"></span><span class="lap" id="lap"></span><span class="item" id="item"></span></span>
    <button class="gear" id="gear" aria-label="Opções">⚙️</button>
  </div>`;
}

function btn(cls, b, label, sub, style) { return `<div class="btn ${cls}" data-b="${b}" style="${style}"><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div>`; }

function raceLayout() {
  const auto = opts.auto;
  const left = opts.steer === 'tilt'
    ? `<div class="zone" id="tiltzone"><div class="tilt-meter"><i id="tiltdot"></i></div><div class="lbl">Incline o celular para virar · toque aqui para recalibrar</div></div>`
    : `<div class="zone" id="stick"><div class="lbl">Arraste para virar (para cima = mirar item à frente)</div></div>`;
  return `${topBar()}<div class="pad">
    <div class="left">${left}</div>
    <div class="right">
      ${btn('b-small', BTN.X, '👀', 'TRÁS', 'width:62px;height:62px;right:calc(100% - 64px);top:0')}
      ${btn('b-small', BTN.DOWN, '📯', 'BUZINA', 'width:62px;height:62px;right:calc(100% - 136px);top:0')}
      ${btn('b-start', BTN.START, '⏸', '', 'width:62px;height:46px;right:0;top:0')}
      ${auto
    ? btn('b-drift', BTN.Y, 'DRIFT', 'segure', 'width:118px;height:118px;right:0;bottom:0')
      + btn('b-jump', BTN.A, 'PULO', '', 'width:92px;height:92px;right:126px;bottom:0')
      + btn('b-item', BTN.B, 'ITEM', '', 'width:96px;height:96px;right:40px;bottom:128px')
      + btn('b-brake', BTN.LT, 'FREIO', 'ré', 'width:76px;height:76px;right:226px;bottom:0')
    : btn('b-gas', BTN.RT, 'GÁS', '', 'width:112px;height:112px;right:0;bottom:0')
      + btn('b-drift', BTN.Y, 'DRIFT', 'segure', 'width:96px;height:96px;right:120px;bottom:0')
      + btn('b-jump', BTN.A, 'PULO', '', 'width:80px;height:80px;right:224px;bottom:0')
      + btn('b-item', BTN.B, 'ITEM', '', 'width:90px;height:90px;right:60px;bottom:122px')
      + btn('b-brake', BTN.LT, 'FREIO', 'ré', 'width:72px;height:72px;right:160px;bottom:104px')}
    </div></div>`;
}

function menuLayout() {
  const title = screenMode === 'pause' ? 'Jogo pausado' : (info.yourTurn ? 'Sua vez de escolher!' : 'Menu');
  return `${topBar()}<div class="pad">
    <div class="left">
      ${btn('b-dir', BTN.UP, '▲', '', 'width:84px;height:76px;left:50%;margin-left:-42px;top:4%')}
      ${btn('b-dir', BTN.DOWN, '▼', '', 'width:84px;height:76px;left:50%;margin-left:-42px;bottom:4%')}
      ${btn('b-dir', BTN.LEFT, '◀', '', 'width:84px;height:76px;left:calc(50% - 132px);top:50%;margin-top:-38px')}
      ${btn('b-dir', BTN.RIGHT, '▶', '', 'width:84px;height:76px;left:calc(50% + 48px);top:50%;margin-top:-38px')}
    </div>
    <div class="right">
      <div style="position:absolute;left:0;right:0;top:4px;text-align:center;font-weight:900;color:var(--yellow);font-size:18px">${title}</div>
      ${btn('b-a', BTN.A, 'A', 'OK', 'width:110px;height:110px;right:12px;top:50%;margin-top:-40px')}
      ${btn('b-b', BTN.B, 'B', 'VOLTAR', 'width:90px;height:90px;right:140px;top:50%;margin-top:10px')}
      ${btn('b-start', BTN.START, screenMode === 'pause' ? '▶ CONTINUAR' : '⏸ START', '', 'width:150px;height:48px;left:50%;margin-left:-75px;bottom:2px;border-radius:14px')}
    </div></div>`;
}

function messageLayout() {
  const m = {
    noroom: ['Código inválido', 'Abra o jogo no celular principal, vá em <b>“📱 Conectar celular”</b> e escaneie o QR Code de novo.'],
    connecting: ['Conectando…', 'Procurando o servidor de pareamento. Os dois celulares precisam de internet.'],
    joining: ['Procurando o jogo…', 'Deixe o jogo aberto no celular principal (tela “Conectar celular”).'],
    full: ['Jogo cheio', 'Já existem controles conectados. Desconecte um deles no jogo e tente de novo.'],
    kicked: ['Código renovado', 'O jogo gerou um novo QR Code. Escaneie o código novo para conectar.'],
  }[link] || ['…', ''];
  const spin = link === 'connecting' || link === 'joining';
  return `<div class="center">${spin ? '<div class="spinner"></div>' : ''}<h1>${m[0]}</h1><p>${m[1]}</p>
    ${link === 'kicked' || link === 'full' ? '<button class="big-btn" onclick="location.reload()">Tentar de novo</button>' : ''}</div>`;
}

function render() {
  releaseAll();
  if (link !== 'ok') app.innerHTML = messageLayout();
  else app.innerHTML = screenMode === 'race' ? raceLayout() : menuLayout();
  bind();
  updateInfo();
  updateStatus();
}

function updateStatus() {
  const el = document.getElementById('st');
  if (!el) return;
  const cls = latency === null ? 'ok' : latency < 40 ? 'ok' : latency < 120 ? 'slow' : 'bad';
  el.innerHTML = `<span class="dot ${cls}"></span>Conectado · ${via === 'direto' ? 'Wi-Fi direto' : 'via internet'}${latency !== null ? ` · ${Math.round(latency)} ms` : ''}`;
}

let rollIdx = 0;
function updateInfo() {
  const pos = document.getElementById('pos');
  if (!pos || screenMode !== 'race') return;
  pos.textContent = info.finished ? '🏁' : `${info.place || '-'}º`;
  document.getElementById('lap').textContent = `V ${info.lap || 1}/${info.laps || 3}`;
  const it = document.getElementById('item');
  if (info.rolling) { it.classList.add('rolling'); it.innerHTML = ICON(ROLL[(rollIdx++) % ROLL.length]); }
  else { it.classList.remove('rolling'); it.innerHTML = ICON(info.item); }
}

// ---------- toque ----------
const held = new Map(); // pointerId -> elemento
function press(el, on) {
  const b = Number(el.dataset.b);
  buttons[b] = on ? 1 : 0;
  el.classList.toggle('down', on);
  if (on) vibrate(12);
}
function releaseAll() { buttons.fill(0); axes[0] = 0; axes[1] = 0; held.clear(); }

function bind() {
  for (const el of app.querySelectorAll('.btn')) {
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { /* */ } held.set(e.pointerId, el); press(el, true); });
    const up = (e) => { if (held.get(e.pointerId) === el) { held.delete(e.pointerId); if (![...held.values()].includes(el)) press(el, false); } };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
  }
  const stick = document.getElementById('stick');
  if (stick) bindStick(stick);
  const tz = document.getElementById('tiltzone');
  if (tz) tz.addEventListener('pointerdown', () => { tiltZero = tiltRaw; vibrate(30); });
  const gear = document.getElementById('gear');
  if (gear) gear.addEventListener('click', openSheet);
}

function bindStick(zone) {
  let id = null, ox = 0, oy = 0, base = null, knob = null;
  const R = 62;
  zone.addEventListener('pointerdown', (e) => {
    if (id !== null) return;
    e.preventDefault();
    id = e.pointerId;
    try { zone.setPointerCapture(id); } catch { /* */ }
    const r = zone.getBoundingClientRect();
    ox = e.clientX - r.left; oy = e.clientY - r.top;
    base = document.createElement('div'); base.className = 'stick-base';
    knob = document.createElement('div'); knob.className = 'stick-knob';
    base.style.left = knob.style.left = ox + 'px'; base.style.top = knob.style.top = oy + 'px';
    zone.append(base, knob);
  });
  zone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const r = zone.getBoundingClientRect();
    let dx = e.clientX - r.left - ox, dy = e.clientY - r.top - oy;
    const d = Math.hypot(dx, dy);
    if (d > R) { dx *= R / d; dy *= R / d; }
    axes[0] = dx / R; axes[1] = dy / R;
    knob.style.left = ox + dx + 'px'; knob.style.top = oy + dy + 'px';
  });
  const end = (e) => {
    if (e.pointerId !== id) return;
    id = null; axes[0] = 0; axes[1] = 0;
    base && base.remove(); knob && knob.remove();
  };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
}

// ---------- direção por inclinação (acelerômetro) ----------
let tiltRaw = 0, tiltZero = 0, tiltOn = false;
function onMotion(e) {
  const g = e.accelerationIncludingGravity;
  if (!g || g.x === null) return;
  const ang = (screen.orientation && typeof screen.orientation.angle === 'number') ? screen.orientation.angle : (window.orientation || 90);
  // componente da gravidade ao longo do eixo comprido do aparelho (deitado)
  const along = ang === 90 ? g.y : -g.y;
  const across = Math.abs(g.x) + 0.0001;
  let a = Math.atan2(along, across) * 180 / Math.PI;
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) a = -a; // iOS usa o sinal oposto
  tiltRaw = opts.invert ? -a : a;
}
async function enableTilt() {
  try {
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      const r = await DeviceMotionEvent.requestPermission();
      if (r !== 'granted') return false;
    }
  } catch { return false; }
  if (!tiltOn) { window.addEventListener('devicemotion', onMotion); tiltOn = true; }
  setTimeout(() => { tiltZero = tiltRaw; }, 300);
  return true;
}
function readTilt() {
  if (opts.steer !== 'tilt' || screenMode !== 'race') return;
  const v = Math.max(-1, Math.min(1, (tiltRaw - tiltZero) / 32));
  axes[0] = Math.abs(v) < 0.06 ? 0 : v;
  const dot = document.getElementById('tiltdot');
  if (dot) dot.style.left = (50 + axes[0] * 50) + '%';
}

// ---------- painel de opções ----------
function openSheet() {
  releaseAll();
  const s = document.createElement('div');
  s.className = 'sheet';
  const seg = (key, vals) => `<div class="seg">${vals.map(([v, l]) => `<button data-k="${key}" data-v="${v}" class="${String(opts[key]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  s.innerHTML = `<div class="box"><h2>⚙️ Opções do controle</h2>
    <div class="row">Direção ${seg('steer', [['stick', 'Analógico'], ['tilt', 'Inclinar']])}</div>
    <div class="row">Acelerar sozinho ${seg('auto', [[true, 'Sim'], [false, 'Não']])}</div>
    <div class="row">Vibração ${seg('vib', [[true, 'Sim'], [false, 'Não']])}</div>
    <div class="row">Inverter inclinação ${seg('invert', [[false, 'Não'], [true, 'Sim']])}</div>
    <p style="font-size:13px;opacity:.75">“Acelerar sozinho” é ótimo para crianças: o kart acelera e você só vira, faz drift e usa itens. A vibração funciona em celulares Android (o Safari do iPhone não permite).</p>
    <button class="big-btn" id="close" style="width:100%">OK</button></div>`;
  document.body.appendChild(s);
  s.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'close') { s.remove(); render(); return; }
    const k = b.dataset.k; let v = b.dataset.v;
    v = v === 'true' ? true : v === 'false' ? false : v;
    if (k === 'steer' && v === 'tilt') { const ok = await enableTilt(); if (!ok) { alert('Sem permissão para usar o sensor de movimento.'); return; } }
    opts[k] = v; saveOpts();
    for (const x of s.querySelectorAll(`button[data-k="${k}"]`)) x.classList.toggle('on', x === b);
  });
}

// ---------- manter a tela acesa / tela cheia ----------
let wake = null;
async function keepAwake() {
  try { if ('wakeLock' in navigator && !wake && document.visibilityState === 'visible') { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } } catch { /* */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') keepAwake(); else releaseAll(); });
window.addEventListener('pointerup', () => {
  keepAwake();
  const de = document.documentElement;
  if (!document.fullscreenElement && de.requestFullscreen && !/iPhone|iPad/.test(navigator.userAgent)) de.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
}, { passive: true });
document.addEventListener('gesturestart', (e) => e.preventDefault());
window.addEventListener('pagehide', () => { sendToHost({ t: 'bye' }); });

if (opts.steer === 'tilt') enableTilt();
render();
connect();
requestAnimationFrame(tick);
window.__ctrl = { buttons, axes, get link() { return link; }, get via() { return via; }, get screen() { return screenMode; }, opts };
