// Telas de menu
import { h, button, option } from './nav.js';
import { CHARACTERS, BODIES, TRACKS, MODES, DIFFICULTIES, DIFF_ORDER, computeStats, POINTS, CUPS } from '../config.js';
import { ACTIONS, describeBinding, STANDARD_BUTTON_NAMES, STANDARD_AXIS_NAMES, standardProfile } from '../input/bindings.js';
import { Track } from '../world/track.js';
import { formatTime } from '../util.js';
import qrcode from 'qrcode-generator';

const hex = (n) => '#' + n.toString(16).padStart(6, '0');

function screen(cls, ...children) { return h('div', { class: `screen ${cls}` }, ...children); }

// ---------------- TÍTULO ----------------
export function titleScreen(app) {
  const el = screen('bg title-screen',
    h('div', { class: 'title-photo' }, h('img', { src: 'assets/title.jpg', alt: 'Paulinho e Julia', draggable: 'false' })),
    h('div', { class: 'title-side' },
    h('div', { class: 'logo' }, h('h1', {}, 'Paulinho e Julia', h('span', {}, 'KART')), h('p', {}, 'CORRIDA ARCADE 3D')),
    h('div', { class: 'menu' },
      button('🏁  Jogar', () => app.go('modes'), { cls: 'center', autofocus: true }),
      button('📱  Conectar celular (Jogador 2)', () => app.go('lobby', { from: 'title' }), { cls: 'center' }),
      button('🎮  Configurar controle', () => app.go('controller', { from: 'title' }), { cls: 'center' }),
      button('⚙️  Opções', () => app.go('settings', { from: 'title' }), { cls: 'center' }),
      button('🏆  Recordes', () => app.go('records'), { cls: 'center' }),
    ),
    h('div', { class: 'hint', html: 'Controle: <span class="key">A</span> confirmar · <span class="key">B</span> voltar · também dá para tocar na tela' }),
    ),
  );
  return { el, onBack: null, title: 'Menu principal' };
}

// ---------------- MODOS ----------------
export function modesScreen(app) {
  const icons = { quick: '⚡', championship: '🏆', versus: '🤖', training: '⏱️' };
  const s = app.settings;
  const desc = (id, m) => {
    if (app.players > 1 && id === 'versus') return 'Jogador 1 contra Jogador 2, sem a CPU';
    if (app.players > 1 && id === 'training') return 'Os dois jogadores treinam juntos, sem rivais';
    return m.desc;
  };
  const p2Info = h('div', { class: 'sub', style: 'margin:8px 0 0;min-height:22px' });
  const refresh = () => {
    const [a1, a2] = app.input.assignment();
    const d1 = a1.find((d) => d.kind !== 'keyboard');
    const d2 = a2[0];
    p2Info.innerHTML = app.players > 1
      ? `J1: <b>${d1 ? (d1.kind === 'remote' ? '📱 celular' : '🎮 ' + d1.label.slice(0, 28)) : 'teclado/toque'}</b> · J2: <b style="color:${d2 ? '#06d6a0' : '#ffd23f'}">${d2 ? (d2.kind === 'remote' ? '📱 celular conectado' : '🎮 ' + d2.label.slice(0, 28)) : 'sem controle — conecte o celular'}</b>`
      : '';
    btns.forEach((b, i) => { const id = Object.keys(MODES)[i]; b.querySelector('small').textContent = desc(id, MODES[id]); });
  };
  const choose = (id) => {
    app.cfg.mode = id;
    if (app.players > 1 && !app.input.assignment()[1].length) app.go('lobby', { next: 'character' });
    else app.go('character', { player: 0 });
  };
  const btns = Object.entries(MODES).map(([id, m], i) => button(`${icons[id]}  ${m.name}`, () => choose(id), { sub: m.desc, autofocus: i === 0 }));
  const el = screen('bg',
    h('h2', { class: 'title' }, 'Modo de jogo'),
    h('div', { class: 'menu', style: 'min-width:560px' },
      option('Jogadores', { get: () => s.players, set: (v) => { s.players = v; app.saveSettings(); if (v > 1) app.host.start(); refresh(); }, values: [1, 2], format: (v) => (v === 1 ? '👤 1 jogador' : '👥 2 jogadores (tela dividida)') }),
      ...btns,
    ),
    p2Info,
  );
  refresh();
  return { el, onBack: () => app.go('title'), onDevices: refresh, title: 'Modo de jogo' };
}

// ---------------- PERSONAGEM / KART ----------------
function statBars(st) {
  const row = (label, v, max) => h('div', {}, h('label', {}, label), h('div', { class: 'bar' }, h('i', { style: `width:${Math.max(5, Math.min(100, (v / max) * 100))}%` })));
  return h('div', { class: 'stats' },
    row('Velocidade', st.display.speed + 1, 7), row('Aceleração', st.display.accel + 1, 7),
    row('Controle', st.display.handling + 1, 7), row('Peso', st.display.weight, 7));
}

export function characterScreen(app, { player = 0 } = {}) {
  const s = app.settings;
  // J1 usa lastCharacter/lastBody; J2 usa p2Character/p2Body
  const CK = player === 0 ? 'lastCharacter' : 'p2Character', BK = player === 0 ? 'lastBody' : 'p2Body';
  const multi = app.players > 1;
  const statsBox = h('div', {});
  const nameBox = h('div', {});
  const update = () => {
    const ch = CHARACTERS[s[CK]], b = BODIES[s[BK]];
    nameBox.innerHTML = `${ch.photo ? `<img src="${ch.photo}" alt="" style="float:right;width:74px;height:74px;border-radius:50%;object-fit:cover;border:3px solid ${hex(ch.color)};margin-left:10px">` : ''}<h3 style="margin:0;font-size:30px;color:${hex(ch.color === 0xf4f4f4 ? 0xdddddd : ch.color)}">${ch.name}</h3><p style="margin:2px 0 8px;opacity:.8">${ch.desc} · kart <b>${b.name}</b> (${b.desc})</p>`;
    statsBox.replaceChildren(statBars(computeStats(ch, b)));
    app.preview.setKart(s[CK], s[BK]);
  };
  const chOpt = option('Personagem', { get: () => s[CK], set: (v) => { s[CK] = v; update(); }, values: CHARACTERS.map((_, i) => i), format: (v) => CHARACTERS[v].name });
  const bOpt = option('Kart', { get: () => s[BK], set: (v) => { s[BK] = v; update(); }, values: BODIES.map((_, i) => i), format: (v) => BODIES[v].name });
  const grid = h('div', { class: 'row', style: 'gap:8px;margin:8px 0;max-width:470px' },
    ...CHARACTERS.map((c, i) => {
      const d = h('div', { class: 'card', style: `width:52px;height:52px;padding:0;border-radius:50%;background:${c.photo ? `center/cover url(${c.photo})` : hex(c.color)};display:flex;align-items:center;justify-content:center;font-weight:900;color:#000;font-size:20px`, title: c.name, onClick: () => { s[CK] = i; chOpt._render(); update(); } }, c.photo ? "" : c.name[0]);
      return d;
    }));
  const el = screen('',
    h('div', { style: 'position:absolute;left:30px;top:30px;bottom:30px;width:520px;display:flex;flex-direction:column;justify-content:center' },
      h('div', { class: 'panel' },
        h('h2', { class: 'title', style: `text-align:left;${player ? 'color:#3ee0ff' : ''}` }, multi ? `Jogador ${player + 1}: piloto e kart` : 'Piloto e kart'),
        nameBox, grid,
        h('div', { class: 'menu', style: 'min-width:0' }, chOpt, bOpt),
        statsBox,
        h('div', { style: 'margin-top:16px' }, button('Confirmar ▶', () => { app.saveSettings(); if (multi && player === 0) app.go('character', { player: 1 }); else app.go(app.cfg.mode === 'championship' ? 'champSetup' : 'track'); }, { cls: 'primary' })),
        h('div', { class: 'hint', html: 'Use <span class="key">◀ ▶</span> para trocar · <span class="key">A</span> confirma' }),
      ),
    ),
  );
  el.style.background = 'linear-gradient(90deg, rgba(12,8,32,.85) 0%, rgba(12,8,32,.4) 45%, transparent 60%)';
  update();
  app.preview.show(true);
  return { el, onBack: () => { if (player > 0) app.go('character', { player: 0 }); else { app.preview.show(false); app.go('modes'); } }, focus: '.opt', onLeave: () => app.preview.show(false), title: `Escolha do piloto (J${player + 1})`, p2Turn: player === 1 };
}

// ---------------- PISTA ----------------
const THEME_COL = { tropical: '#3fbf4a', urban: '#b388ff', volcano: '#ff6a00', forest: '#2f9e44', desert: '#e0a050', ice: '#7cd3ff', island: '#ffb347', metro: '#ff2a6d' };
const NEW_TRACKS = new Set(['forest', 'desert', 'ice', 'island', 'metro']);
const previewCache = new Map();
function trackPreview(def) {
  // o desenho é feito uma vez por pista e copiado (montar a Track custa alguns ms)
  if (previewCache.has(def.id)) {
    const src = previewCache.get(def.id);
    const c = h('canvas', { width: src.width, height: src.height });
    c.getContext('2d').drawImage(src, 0, 0);
    return c;
  }
  const c = h('canvas', { width: 520, height: 360 });
  previewCache.set(def.id, c);
  const tr = new Track(def);
  const g = c.getContext('2d');
  const b = tr.bounds();
  const s = Math.min(480 / (b.maxX - b.minX), 320 / (b.maxZ - b.minZ));
  const ox = 260 - ((b.minX + b.maxX) / 2) * s, oz = 180 - ((b.minZ + b.maxZ) / 2) * s;
  const col = THEME_COL[def.theme] || '#ff6a00';
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath();
  for (let i = 0; i <= tr.n; i += 3) { const x = tr.px[i % tr.n] * s + ox, y = tr.pz[i % tr.n] * s + oz; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.closePath();
  g.strokeStyle = col; g.lineWidth = 22; g.stroke();
  g.strokeStyle = '#fff'; g.lineWidth = 10; g.stroke();
  for (const sc of tr.shortcuts) {
    if (sc.secret) continue; // atalhos secretos não aparecem no mapa
    g.beginPath(); for (let i = 0; i < sc.m; i++) { const x = sc.px[i] * s + ox, y = sc.pz[i] * s + oz; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.setLineDash([8, 8]); g.strokeStyle = '#ffd23f'; g.lineWidth = 5; g.stroke(); g.setLineDash([]);
  }
  // saltos sobre vãos
  for (const r of tr.gaps) { const f2 = tr.frameAt((r.g0 + r.g1) / 2 / tr.length); g.fillStyle = '#ff4d4d'; g.beginPath(); g.arc(f2.x * s + ox, f2.z * s + oz, 10, 0, 7); g.fill(); }
  const f = tr.frameAt(0);
  g.fillStyle = '#ff2a6d'; g.beginPath(); g.arc(f.x * s + ox, f.z * s + oz, 9, 0, 7); g.fill();
  const out = h('canvas', { width: 520, height: 360 });
  out.getContext('2d').drawImage(c, 0, 0);
  return out;
}

export function trackScreen(app) {
  const s = app.settings, cfg = app.cfg;
  if (cfg.track === undefined) cfg.track = 0;
  const cards = TRACKS.map((t, i) => {
    const rec = app.records[t.id];
    const card = h('div', { class: 'card track focusable' + (i === cfg.track ? ' sel' : '') },
      NEW_TRACKS.has(t.id) ? h('span', { class: 'new' }, 'NOVA') : null,
      trackPreview(t), h('h3', {}, t.name), h('p', {}, t.subtitle),
      h('p', { style: 'margin-top:4px;color:#ffd23f' }, rec && rec.bestLap ? `Melhor volta: ${formatTime(rec.bestLap)}` : ' '));
    card.addEventListener('click', () => { cfg.track = i; start(); });
    card._onFocus = () => { cards.forEach((c) => c.classList.remove('sel')); card.classList.add('sel'); cfg.track = i; };
    return card;
  });
  const opts = [];
  if (cfg.mode !== 'training') opts.push(option('Dificuldade', { get: () => s.difficulty, set: (v) => { s.difficulty = v; }, values: DIFF_ORDER, format: (v) => DIFFICULTIES[v].name }));
  opts.push(option('Voltas', { get: () => s.laps, set: (v) => { s.laps = v; }, values: [1, 2, 3, 4, 5] }));
  if (cfg.mode === 'versus' && app.players === 1) {
    if (cfg.rival === undefined || cfg.rival === s.lastCharacter) cfg.rival = (s.lastCharacter + 1) % CHARACTERS.length;
    opts.push(option('Rival', { get: () => cfg.rival, set: (v) => { cfg.rival = v; }, values: CHARACTERS.map((_, i) => i).filter((i) => i !== s.lastCharacter), format: (v) => CHARACTERS[v].name }));
  }
  const start = () => { app.saveSettings(); app.startRace({ mode: cfg.mode, trackIndex: cfg.track, difficulty: s.difficulty, rival: cfg.rival, level: 0 }); };
  const el = screen('bg',
    h('h2', { class: 'title' }, 'Escolha a pista'),
    h('p', { class: 'sub' }, MODES[cfg.mode].name),
    h('div', { class: 'track-grid' }, ...cards),
    h('div', { class: 'menu', style: 'margin-top:12px;min-width:460px' }, ...opts, button('🏁  Correr!', start, { cls: 'primary' })),
  );
  return { el, onBack: () => app.go('character', { player: app.players - 1 }), focus: '.card.sel', title: 'Escolha da pista' };
}

export function champSetupScreen(app) {
  const s = app.settings, cfg = app.cfg;
  if (cfg.cup === undefined) cfg.cup = 0;
  const preview = h('div', { class: 'row', style: 'margin-bottom:14px' });
  const showCup = () => {
    preview.replaceChildren(...CUPS[cfg.cup].tracks.slice(0, 4).map((ti, i) => h('div', { class: 'card track', style: 'width:220px' }, trackPreview(TRACKS[ti]), h('h3', { style: 'font-size:16px' }, `${i + 1}. ${TRACKS[ti].name}`))),
      ...(CUPS[cfg.cup].tracks.length > 4 ? [h('div', { class: 'card', style: 'width:150px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900' }, `+${CUPS[cfg.cup].tracks.length - 4} pistas`)] : []));
  };
  const cupCards = CUPS.map((c, i) => {
    const card = h('div', { class: 'card focusable' + (i === cfg.cup ? ' sel' : '') }, h('h3', {}, '🏆 ' + c.name), h('small', {}, c.tracks.map((ti) => TRACKS[ti].name).join(' · ')));
    card._onFocus = () => { cupCards.forEach((x) => x.classList.remove('sel')); card.classList.add('sel'); cfg.cup = i; showCup(); };
    card.addEventListener('click', () => { cfg.cup = i; app.saveSettings(); app.startChampionship(i); });
    return card;
  });
  showCup();
  const el = screen('bg',
    h('h2', { class: 'title' }, '🏆 Campeonato'),
    h('p', { class: 'sub' }, 'Escolha a copa. A IA fica mais forte a cada corrida. Pontos: ' + POINTS.join(' · ')),
    h('div', { class: 'cup-row' }, ...cupCards),
    preview,
    h('div', { class: 'menu', style: 'min-width:460px' },
      option('Dificuldade inicial', { get: () => s.difficulty, set: (v) => { s.difficulty = v; }, values: DIFF_ORDER, format: (v) => DIFFICULTIES[v].name }),
      option('Voltas', { get: () => s.laps, set: (v) => { s.laps = v; }, values: [1, 2, 3, 4, 5] }),
      button('🏁  Começar campeonato', () => { app.saveSettings(); app.startChampionship(cfg.cup); }, { cls: 'primary', autofocus: true }),
    ),
  );
  return { el, onBack: () => app.go('character', { player: app.players - 1 }), focus: '.cup-row .card.sel', title: 'Campeonato' };
}

// ---------------- OPÇÕES ----------------
export function settingsScreen(app, { from = 'title', overlay = false } = {}) {
  const s = app.settings;
  const ch = () => { app.applySettings(); };
  const el = screen(overlay ? 'dim' : 'bg',
    h('h2', { class: 'title' }, '⚙️ Opções'),
    h('div', { class: 'panel' }, h('div', { class: 'menu', style: 'min-width:520px' },
      option('Volume geral', { get: () => s.masterVolume, set: (v) => { s.masterVolume = v; ch(); }, slider: true }),
      option('Música', { get: () => s.musicVolume, set: (v) => { s.musicVolume = v; ch(); }, slider: true }),
      option('Efeitos', { get: () => s.sfxVolume, set: (v) => { s.sfxVolume = v; ch(); }, slider: true }),
      option('Qualidade gráfica', { get: () => s.quality, set: (v) => { s.quality = v; ch(); }, values: ['low', 'medium', 'high'], format: (v) => ({ low: 'Baixa', medium: 'Média', high: 'Alta' })[v] }),
      option('Efeitos de tela', { get: () => s.post || 'auto', set: (v) => { s.post = v; ch(); }, values: ['auto', 'off', 'light', 'full'], format: (v) => ({ auto: 'Automáticos (pela qualidade)', off: 'Desligados (mais leve)', light: 'Leves (brilho, cor, velocidade)', full: 'Completos (+ oclusão de ambiente)' })[v] }),
      option('Sombras', { get: () => s.shadows || 'auto', set: (v) => { s.shadows = v; ch(); }, values: ['auto', 'off', 'low', 'high'], format: (v) => ({ auto: 'Automáticas (pela qualidade)', off: 'Simples (mais leve)', low: 'Reais', high: 'Reais suaves' })[v] }),
      option('Tela dividida (2 jogadores)', { get: () => s.splitLayout || 'auto', set: (v) => { s.splitLayout = v; ch(); }, values: ['auto', 'side', 'stack'], format: (v) => ({ auto: 'Automática', side: 'Lado a lado', stack: 'Em cima / embaixo' })[v] }),
      option('Resolução automática', { get: () => s.dynamicResolution, set: (v) => { s.dynamicResolution = v; ch(); }, values: [true, false], format: (v) => (v ? 'Ligada (mais fluido)' : 'Desligada') }),
      option('Distância da câmera', { get: () => s.cameraDistance, set: (v) => { s.cameraDistance = v; ch(); }, min: 0.8, max: 1.4, step: 0.1, slider: true, format: (v) => v.toFixed(1) + 'x' }),
      option('Zona morta do analógico', { get: () => s.deadzone, set: (v) => { s.deadzone = v; ch(); }, min: 0.05, max: 0.4, step: 0.01, slider: true, format: (v) => Math.round(v * 100) + '%' }),
      option('Sensibilidade da direção', { get: () => s.steerCurve, set: (v) => { s.steerCurve = v; ch(); }, values: [1, 1.15, 1.3, 1.5, 1.8], format: (v) => ({ 1: 'Linear', 1.15: 'Suave', 1.3: 'Padrão', 1.5: 'Precisa', 1.8: 'Muito precisa' })[v] }),
      option('Vibração do controle', { get: () => s.vibration, set: (v) => { s.vibration = v; ch(); if (v) app.input.rumble(0.6, 0.6, 200); }, values: [true, false], format: (v) => (v ? 'Ligada' : 'Desligada') }),
      option('Mostrar FPS', { get: () => s.showFps, set: (v) => { s.showFps = v; ch(); }, values: [false, true], format: (v) => (v ? 'Sim' : 'Não') }),
      button('🎮  Configurar controle', () => app.go('controller', { from: overlay ? 'pauseOptions' : 'settings', overlay }), { cls: 'center' }),
      button('◀  Voltar', () => back(), { cls: 'center' }),
    )),
    h('div', { class: 'hint' }, 'As opções são salvas automaticamente. Qualidade e sombras valem a partir da próxima corrida. No celular, “Média” é o melhor equilíbrio; use “Baixa” (ou sombras “Simples”) se o jogo ficar lento com 2 jogadores.'),
  );
  const back = () => { app.saveSettings(); if (overlay) app.go('pause'); else app.go(from === 'title' ? 'title' : from); };
  return { el, onBack: back };
}

// ---------------- CONTROLE ----------------
export function controllerScreen(app, { from = 'title', overlay = false } = {}) {
  const input = app.input;
  const info = h('div', { class: 'pad-info' });
  const warn = h('div', {});
  const btnGrid = h('div', { class: 'pad-buttons' });
  const axesBox = h('div', {});
  const bindList = h('div', { class: 'bind-list' });
  let listening = null;
  let wizard = null;

  const bindRows = ACTIONS.map((a) => {
    const cur = h('span', { class: 'cur' });
    const live = h('span', { class: 'live' }, h('i', { style: 'width:0%' }));
    const row = h('div', { class: 'bind focusable' }, h('span', {}, a.label), cur, live);
    row.addEventListener('click', () => startListen(a, row));
    row._cur = cur; row._live = live.firstChild; row._action = a;
    return row;
  });
  bindList.append(...bindRows);

  const renderBindings = () => {
    const gp = input.getActivePad();
    const prof = gp ? input.getProfile(gp) : null;
    for (const r of bindRows) {
      if (r === listening) { r._cur.textContent = '⏺ Pressione o botão/eixo… (Esc cancela)'; continue; }
      r._cur.textContent = prof ? (prof.actions[r._action.id] || []).map(describeBinding).join(' · ') || '—' : 'Sem controle';
    }
  };

  const startListen = (a, row) => {
    const gp = input.getActivePad();
    if (!gp) { app.toast('Conecte o controle e pressione um botão primeiro.', 'warn'); return; }
    if (listening) listening.classList.remove('listening');
    listening = row; row.classList.add('listening');
    app.nav.locked = true;
    renderBindings();
    const timeout = setTimeout(() => input.cancelCapture(), 8000);
    input.startCapture((desc, pad) => {
      clearTimeout(timeout);
      input.setBinding(pad, a.id, [desc]);
      app.audio.sfx('menuSelect');
      app.toast(`${a.label}: ${describeBinding(desc)}`);
      done();
      if (wizard) nextWizard();
    }, () => { clearTimeout(timeout); done(); wizard = null; app.toast('Mapeamento cancelado', 'warn'); });
    const done = () => { row.classList.remove('listening'); listening = null; app.nav.locked = false; renderBindings(); };
  };

  const wizardActions = ['steerLeft', 'steerRight', 'accelerate', 'brake', 'drift', 'jump', 'item', 'lookBack', 'horn', 'pause', 'options', 'confirm', 'back'];
  const nextWizard = () => {
    if (!wizard) return;
    const id = wizardActions[wizard.i++];
    if (!id) { wizard = null; app.toast('✔ Assistente concluído! Mapeamento salvo.'); return; }
    const row = bindRows.find((r) => r._action.id === id);
    app.nav.focus(row, false);
    setTimeout(() => startListen(row._action, row), 250);
  };

  const buttons = h('div', { class: 'row', style: 'justify-content:flex-start;margin:12px 0' },
    button('🧙 Assistente de mapeamento', () => {
      if (!input.getActivePad()) { app.toast('Nenhum controle detectado. Pressione um botão do controle.', 'warn'); return; }
      wizard = { i: 0 }; nextWizard();
    }),
    button('↺ Restaurar padrão', () => {
      const gp = input.getActivePad();
      if (gp) { input.resetProfile(gp); app.toast('Mapeamento padrão restaurado'); renderBindings(); }
    }),
    button('📳 Testar vibração', () => input.rumble(1, 1, 400)),
  );

  const el = screen(overlay ? 'dim' : 'bg',
    h('h2', { class: 'title' }, '🎮 Controle'),
    h('div', { class: 'pad-layout' },
      h('div', { class: 'panel' },
        h('h3', { style: 'margin-top:0' }, 'Controles detectados'), info, warn,
        h('h3', {}, 'Botões (ao vivo)'), btnGrid,
        h('h3', {}, 'Eixos (ao vivo)'), axesBox,
      ),
      h('div', { class: 'panel' },
        h('h3', { style: 'margin-top:0' }, 'Mapeamento (clique/A em uma ação para trocar)'),
        bindList, buttons,
        button('◀  Voltar', () => back(), { cls: 'center' }),
      ),
    ),
  );
  const back = () => {
    if (listening) { input.cancelCapture(); return; }
    app.saveSettings();
    if (overlay) app.go('pauseOptions'); else app.go(from === 'settings' ? 'settings' : 'title', { from: 'title' });
  };

  let lastSig = '';
  const update = () => {
    const pads = input.padList();
    const gp = input.getActivePad();
    const sig = pads.map((p) => p.index + p.id + p.mapping).join('|') + (gp ? gp.index : '');
    if (sig !== lastSig) {
      lastSig = sig;
      if (!pads.length) {
        info.innerHTML = '<b style="color:#ffd23f">Nenhum controle detectado.</b><br>Conecte o GameSir (Bluetooth ou dongle) e <b>pressione qualquer botão</b> — por segurança, os navegadores só mostram o controle depois do primeiro botão pressionado.';
        warn.innerHTML = '';
      } else {
        info.innerHTML = pads.map((p) => `${p.index === gp?.index ? '▶ <b>ATIVO</b>' : '•'} [${p.index}] ${p.id}<br>&nbsp;&nbsp;mapeamento: <b>${p.mapping || 'não-padrão'}</b> · ${p.buttons} botões · ${p.axes} eixos`).join('<br>');
        warn.innerHTML = gp && gp.mapping !== 'standard'
          ? '<div class="warnbox">⚠ Este controle usa <b>mapeamento não-padrão</b> (comum no modo Android/HID via Bluetooth). Os índices podem diferir do modo XInput/dongle. Use o <b>Assistente de mapeamento</b> para configurar — o mapeamento fica salvo para este controle.</div>'
          : '<div class="warnbox" style="border-color:rgba(6,214,160,.6);background:rgba(6,214,160,.12)">✔ Mapeamento padrão (W3C) — botões reconhecidos automaticamente. Se algo não bater, use o assistente.</div>';
      }
      btnGrid.innerHTML = ''; axesBox.innerHTML = '';
      if (gp) {
        gp.buttons.forEach((_, i) => btnGrid.append(h('div', { class: 'pb' }, h('div', { class: 'fill', style: 'height:0%' }), h('b', {}, String(i)), gp.mapping === 'standard' ? (STANDARD_BUTTON_NAMES[i] || '') : '')));
        gp.axes.forEach((_, i) => axesBox.append(h('div', { class: 'axis' }, h('span', { style: 'width:130px' }, gp.mapping === 'standard' ? (STANDARD_AXIS_NAMES[i] || `Eixo ${i}`) : `Eixo ${i}`), h('div', { class: 'track' }, h('i')), h('span', { class: 'v', style: 'width:52px;text-align:right' }, '0.00'))));
      }
      renderBindings();
    }
    if (gp) {
      gp.buttons.forEach((b, i) => {
        const cell = btnGrid.children[i]; if (!cell) return;
        const v = Math.max(b.value || 0, b.pressed ? 1 : 0);
        cell.firstChild.style.height = Math.round(v * 100) + '%';
        cell.classList.toggle('on', b.pressed || v > 0.5);
      });
      gp.axes.forEach((v, i) => {
        const row = axesBox.children[i]; if (!row) return;
        const bar = row.children[1].firstChild;
        const c = Math.max(-1, Math.min(1, v));
        bar.style.left = (c < 0 ? 50 + c * 50 : 50) + '%';
        bar.style.width = Math.abs(c) * 50 + '%';
        row.children[2].textContent = v.toFixed(2);
      });
    }
    for (const r of bindRows) r._live.style.width = Math.round(input.value(r._action.id) * 100) + '%';
  };
  return { el, onBack: back, update, onLeave: () => { if (listening) input.cancelCapture(); } };
}

// ---------------- PAUSA ----------------
export function pauseScreen(app) {
  const el = screen('dim',
    h('h2', { class: 'title' }, '⏸ Pausado'),
    h('div', { class: 'menu' },
      button('▶  Continuar', () => app.resume(), { cls: 'center', autofocus: true }),
      button('↺  Reiniciar corrida', () => app.restartRace(), { cls: 'center' }),
      button('⚙️  Opções', () => app.go('pauseOptions'), { cls: 'center' }),
      button('🎮  Controle', () => app.go('controller', { overlay: true }), { cls: 'center' }),
      button('📱  Conectar celular', () => app.go('lobby', { overlay: true }), { cls: 'center' }),
      button('🏠  Sair para o menu', () => app.quitToMenu(), { cls: 'center' }),
    ),
    h('div', { class: 'hint', html: '<span class="key">Start</span> continua · <span class="key">B</span> volta' }),
  );
  return { el, onBack: () => app.resume(), title: 'Pausa' };
}

// ---------------- RESULTADOS ----------------
const who = (r, multi) => (r.isPlayer ? (multi ? `${r.label} (${r.character.name})` : `Você (${r.character.name})`) : r.name);

export function resultsScreen(app, { results, mode, champ, trackDef, newRecord, multi = false }) {
  const rows = results.map((r) => h('tr', { class: r.isPlayer ? 'me' + (multi ? ' pl' + (r.playerIndex + 1) : '') : '' },
    h('td', { class: 'pos' }, `${r.place}º`),
    h('td', {}, h('span', { style: `display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;background:${hex(r.character.color)};border:2px solid #fff` }), who(r, multi)),
    h('td', { style: 'font-variant-numeric:tabular-nums' }, r.estimated ? `~${formatTime(r.time)}` : formatTime(r.time)),
    h('td', { style: 'opacity:.8;font-size:15px' }, isFinite(r.bestLap) ? `melhor volta ${formatTime(r.bestLap)}` : ''),
    mode === 'championship' ? h('td', { style: 'color:#ffd23f;font-weight:900' }, `+${POINTS[r.place - 1] || 0}`) : null,
  ));
  const humans = results.filter((r) => r.isPlayer).sort((a, b) => a.place - b.place);
  const best = humans[0];
  let title = 'Resultado';
  if (mode === 'training' && !multi) title = '⏱ Treino concluído';
  else if (multi && best) title = best.place === 1 ? `🏆 ${best.label} venceu!` : `${best.label} chegou na frente!`;
  else if (best && best.place === 1 && results.length > 1) title = '🏆 Vitória!';
  const buttons = [];
  if (mode === 'championship') {
    if (champ.index < champ.tracks.length - 1) buttons.push(button('▶  Ver classificação', () => app.go('champStandings'), { cls: 'primary', autofocus: true }));
    else buttons.push(button('🏆  Resultado final', () => app.go('champStandings'), { cls: 'primary', autofocus: true }));
  } else {
    buttons.push(button('↺  Correr de novo', () => app.restartRace(), { cls: 'primary', autofocus: true }));
    buttons.push(button('🗺  Escolher outra pista', () => { app.endRace(); app.state = 'menu'; app.go('track'); }, { cls: 'center' }));
  }
  buttons.push(button('🏠  Menu principal', () => app.quitToMenu(), { cls: 'center' }));
  const el = screen('dim',
    h('h2', { class: 'title' }, title),
    h('p', { class: 'sub' }, trackDef.name + (newRecord ? ' · ⭐ NOVO RECORDE!' : '')),
    h('div', { class: 'panel' }, h('table', { class: 'res' }, ...rows)),
    h('div', { class: 'menu row', style: 'margin-top:14px;flex-direction:row;min-width:0' }, ...buttons),
  );
  return { el, onBack: null, title: 'Resultado' };
}

export function champStandingsScreen(app) {
  const ch = app.champ;
  const list = Object.values(ch.points).sort((a, b) => b.pts - a.pts);
  const final = ch.index >= ch.tracks.length - 1;
  const multi = !!ch.multi;
  const nm = (r) => (r.isPlayer ? (multi ? `${r.label} (${r.name})` : `Você (${r.name})`) : r.name);
  const short = (r) => (r.isPlayer ? (multi ? r.label : 'Você') : r.name);
  const rows = list.map((r, i) => h('tr', { class: r.isPlayer ? 'me' : '' },
    h('td', { class: 'pos' }, `${i + 1}º`),
    h('td', {}, h('span', { style: `display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;background:${hex(r.color)};border:2px solid #fff` }), nm(r)),
    h('td', { style: 'color:#ffd23f;font-weight:900' }, `${r.pts} pts`)));
  const myPos = list.findIndex((r) => r.isPlayer) + 1;
  const champName = list[0] ? short(list[0]) : '';
  const podium = final ? h('div', { class: 'podium' },
    ...[1, 0, 2].map((i) => list[i] ? h('div', { style: `height:${[96, 72, 54][i]}px` }, `${i + 1}º`, h('br'), short(list[i])) : null)) : null;
  const el = screen('bg',
    h('h2', { class: 'title' }, final ? (multi ? `🏆 Campeão: ${champName}!` : (myPos === 1 ? '🏆 Campeão!' : `Campeonato encerrado: ${myPos}º lugar`)) : `${ch.name} — após corrida ${ch.index + 1}/${ch.tracks.length}`),
    podium,
    h('div', { class: 'panel' }, h('table', { class: 'res' }, ...rows)),
    h('div', { class: 'menu', style: 'margin-top:18px' },
      final ? button('🏠  Menu principal', () => app.quitToMenu(), { cls: 'primary', autofocus: true })
        : button(`▶  Próxima: ${TRACKS[ch.tracks[ch.index + 1]].name}`, () => app.nextChampRace(), { cls: 'primary', autofocus: true }),
      final ? null : button('🏠  Abandonar campeonato', () => app.quitToMenu(), { cls: 'center' }),
    ),
  );
  return { el, onBack: null };
}

export function recordsScreen(app) {
  const rows = TRACKS.map((t) => {
    const r = app.records[t.id] || {};
    return h('tr', {}, h('td', {}, t.name), h('td', {}, r.bestLap ? `Volta: ${formatTime(r.bestLap)}` : 'Volta: —'), h('td', {}, r.bestRace ? `Corrida: ${formatTime(r.bestRace)} (${r.bestRaceLaps} voltas)` : 'Corrida: —'), h('td', {}, `Vitórias: ${r.wins || 0}`));
  });
  const el = screen('bg', h('h2', { class: 'title' }, '🏆 Recordes'), h('div', { class: 'panel' }, h('table', { class: 'res' }, ...rows)),
    h('div', { class: 'menu', style: 'margin-top:18px' }, button('◀  Voltar', () => app.go('title'), { cls: 'center', autofocus: true })));
  return { el, onBack: () => app.go('title') };
}

export { standardProfile };

// ---------------- CONECTAR CELULAR (QR CODE) ----------------
function qrSvg(text) {
  // correção 'L' = menos quadradinhos (mais fácil de ler pela câmera, inclusive na TV);
  // margem branca de 4 módulos, como pede o padrão do QR Code
  const qr = qrcode(0, 'L');
  qr.addData(text);
  qr.make();
  return qr.createSvgTag({ cellSize: 6, margin: 4, scalable: true }).replace('<svg ', '<svg shape-rendering="crispEdges" ');
}

export function lobbyScreen(app, { next = null, from = 'title', overlay = false } = {}) {
  const host = app.host;
  host.start();
  const qrBox = h('div', { class: 'qr-box' });
  const status = h('div', { class: 'qr-status' });
  const urlBox = h('div', { class: 'qr-url' });
  const slots = h('div', { class: 'slots' });
  const warn = h('div', {});
  let lastUrl = '';
  const insecure = location.protocol === 'file:' || (location.protocol === 'http:' && !/^(localhost|127\.|192\.168\.|10\.|172\.)/.test(location.hostname));

  const render = () => {
    const st = host.status;
    status.innerHTML = st === 'ready' ? '<b style="color:#06d6a0">● Pronto</b> — escaneie com a câmera do outro celular'
      : st === 'connecting' ? '<b style="color:#ffd23f">● Conectando ao servidor de pareamento…</b>'
        : st === 'error' ? `<b style="color:#ff5a6a">● ${host.error || 'Sem conexão'}</b> (tentando de novo…)` : '';
    const url = host.joinUrl();
    if (url !== lastUrl && (st === 'ready' || st === 'connecting')) {
      lastUrl = url;
      qrBox.innerHTML = qrSvg(url);
      urlBox.textContent = url;
    }
    warn.innerHTML = location.protocol === 'file:'
      ? '<div class="warnbox">⚠ O jogo foi aberto como arquivo local. Para o outro celular conseguir abrir o controle, abra o jogo pelo endereço <b>https</b> (veja o LEIA-ME).</div>'
      : insecure ? '<div class="warnbox">⚠ Endereço sem https: alguns celulares bloqueiam o controle e a Gamepad API. Prefira o endereço https.</div>' : '';
    const [a1, a2] = app.input.assignment();
    const d1 = a1.find((d) => d.kind !== 'keyboard');
    const peers = host.peerList();
    const peerTxt = (id) => { const p = peers.find((x) => x.id === id); return p ? ` · ${p.via === 'rtc' ? 'Wi-Fi direto' : 'via internet'}${p.lat !== null && p.lat !== undefined ? ` · ${p.lat} ms` : ''}` : ''; };
    const line = (n, d, color) => `<div class="slot" style="border-color:${color}"><b style="color:${color}">Jogador ${n}</b><span>${d ? (d.kind === 'remote' ? '📱 ' + d.label + ' (celular)' + peerTxt(d.id) : '🎮 ' + d.label.slice(0, 40)) : (n === 1 ? 'Teclado / toque — conecte o GameSir' : '— aguardando celular —')}</span></div>`;
    slots.innerHTML = line(1, d1, '#ffd23f') + line(2, a2[0], '#3ee0ff');
  };

  const actions = [];
  if (next) actions.push(button('Continuar ▶', () => app.go(next, { player: 0 }), { cls: 'primary', autofocus: true }));
  actions.push(button('↻  Gerar novo código', async () => { await host.renewRoom(); lastUrl = ''; render(); }, { cls: 'center' }));
  actions.push(button('◀  Voltar', () => back(), { cls: 'center', autofocus: !next }));
  const back = () => { if (overlay) app.go('pause'); else if (next) app.go('modes'); else app.go(from === 'title' ? 'title' : from); };

  const el = screen(overlay ? 'dim' : 'bg',
    h('h2', { class: 'title' }, '📱 Conectar celular como controle'),
    h('div', { class: 'lobby' },
      h('div', { class: 'panel qr-panel' }, qrBox, status),
      h('div', { class: 'panel', style: 'flex:1;min-width:0' },
        h('ol', { class: 'steps' },
          h('li', { html: 'No <b>outro celular</b>, abra a <b>câmera</b> e aponte para o QR Code.' }),
          h('li', { html: 'Toque no link que aparecer. O controle abre no navegador.' }),
          h('li', { html: 'Deite o celular (horizontal). Pronto: ele vira o controle do <b>Jogador 2</b>.' }),
        ),
        slots, warn,
        h('div', { class: 'hint', style: 'text-align:left;margin-top:8px' }, 'Os dois celulares precisam de internet. Na mesma rede Wi-Fi a conexão fica direta e mais rápida. Se o controle fechar, é só abrir o mesmo link de novo.'),
        urlBox,
        h('div', { class: 'menu row', style: 'flex-direction:row;margin-top:10px;min-width:0;justify-content:flex-start' }, ...actions),
      ),
    ),
  );
  render();
  const timer = setInterval(render, 1000);
  return { el, onBack: back, onNetStatus: render, onDevices: render, onLeave: () => clearInterval(timer), title: 'Conectar celular' };
}
