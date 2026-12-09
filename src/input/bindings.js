// Definição das ações do jogo e dos mapeamentos padrão de controle.
//
// Cada ação recebe uma lista de "descritores" de entrada. Um descritor pode ser:
//   { t: 'button', i }                 -> botão (usa .value analógico, útil p/ gatilhos)
//   { t: 'axis', i, d, rest }          -> semi-eixo: d=+1 ou -1; rest = valor em repouso
//                                         (gatilhos via eixo costumam repousar em -1)
//   { t: 'hat', i, dir }               -> "hat switch" (d-pad exposto como eixo único em
//                                         controles DirectInput/HID genéricos)
// Todas as leituras são normalizadas para 0..1, o que permite tratar botões, gatilhos e
// eixos de forma uniforme (e remapear qualquer ação para qualquer entrada física).

export const ACTIONS = [
  { id: 'steerLeft', label: 'Virar à esquerda', group: 'race', analog: true },
  { id: 'steerRight', label: 'Virar à direita', group: 'race', analog: true },
  { id: 'accelerate', label: 'Acelerar', group: 'race', analog: true },
  { id: 'brake', label: 'Frear / Ré', group: 'race', analog: true },
  { id: 'drift', label: 'Derrapagem (Drift)', group: 'race' },
  { id: 'jump', label: 'Pular', group: 'race' },
  { id: 'item', label: 'Usar item', group: 'race' },
  { id: 'lookBack', label: 'Olhar para trás', group: 'race' },
  { id: 'horn', label: 'Buzina', group: 'race' },
  { id: 'throwForward', label: 'Mirar item p/ frente', group: 'race' },
  { id: 'pause', label: 'Pausar (Start/Menu)', group: 'system' },
  { id: 'options', label: 'Opções (Select/View)', group: 'system' },
  { id: 'confirm', label: 'Menu: confirmar', group: 'menu' },
  { id: 'back', label: 'Menu: voltar', group: 'menu' },
  { id: 'menuUp', label: 'Menu: cima', group: 'menu' },
  { id: 'menuDown', label: 'Menu: baixo', group: 'menu' },
  { id: 'menuLeft', label: 'Menu: esquerda', group: 'menu' },
  { id: 'menuRight', label: 'Menu: direita', group: 'menu' },
];

export const ACTION_IDS = ACTIONS.map((a) => a.id);

const B = (i) => ({ t: 'button', i });
const AX = (i, d, rest = 0) => ({ t: 'axis', i, d, rest });
const HAT = (i, dir) => ({ t: 'hat', i, dir });

// Versão do mapeamento padrão. Ao mudar o padrão, perfis antigos são migrados (input.js).
// v2: Y = drift, A = pular (antes A fazia drift e Y buzinava).
export const PROFILE_VERSION = 2;

// Layout "standard" da Gamepad API (W3C): o navegador já reorganiza os índices.
// Vale para GameSir Nova Lite no modo XInput (dongle 2.4G / cabo) e, na maioria dos
// navegadores, no modo Switch via Bluetooth. 0=baixo 1=direita 2=esquerda 3=cima (posição).
export function standardProfile() {
  return {
    steerLeft: [AX(0, -1), B(14)],
    steerRight: [AX(0, +1), B(15)],
    accelerate: [B(7)],
    brake: [B(6)],
    drift: [B(3), B(5)],
    jump: [B(0)],
    item: [B(1), B(4)],
    lookBack: [B(2)],
    horn: [B(13), B(10)],
    throwForward: [AX(1, -1), B(12)],
    pause: [B(9)],
    options: [B(8)],
    confirm: [B(0)],
    back: [B(1)],
    menuUp: [AX(1, -1), B(12)],
    menuDown: [AX(1, +1), B(13)],
    menuLeft: [AX(0, -1), B(14)],
    menuRight: [AX(0, +1), B(15)],
  };
}

// Palpite para controles sem mapeamento padrão (HID genérico / DirectInput).
// Os índices variam por modelo e modo de conexão — por isso o jogo sugere o assistente
// de configuração sempre que detecta mapping !== 'standard'.
export function genericProfile(gp) {
  const nb = gp ? gp.buttons.length : 16;
  const na = gp ? gp.axes.length : 4;
  const hatAxis = gp ? findHatAxis(gp) : -1;
  const p = {
    steerLeft: [AX(0, -1)],
    steerRight: [AX(0, +1)],
    accelerate: [B(Math.min(7, nb - 1))],
    brake: [B(Math.min(6, nb - 1))],
    drift: [B(Math.min(3, nb - 1))],
    jump: [B(0)],
    item: [B(1)],
    lookBack: [B(2)],
    horn: [B(Math.min(10, nb - 1))],
    throwForward: [AX(1, -1)],
    pause: [B(Math.min(9, nb - 1))],
    options: [B(Math.min(8, nb - 1))],
    confirm: [B(0)],
    back: [B(1)],
    menuUp: [AX(1, -1)],
    menuDown: [AX(1, +1)],
    menuLeft: [AX(0, -1)],
    menuRight: [AX(0, +1)],
  };
  if (hatAxis >= 0) {
    p.steerLeft.push(HAT(hatAxis, 'left'));
    p.steerRight.push(HAT(hatAxis, 'right'));
    p.menuUp.push(HAT(hatAxis, 'up'));
    p.menuDown.push(HAT(hatAxis, 'down'));
    p.menuLeft.push(HAT(hatAxis, 'left'));
    p.menuRight.push(HAT(hatAxis, 'right'));
    p.throwForward.push(HAT(hatAxis, 'up'));
  }
  if (na < 2) { p.menuUp = [B(12)]; p.menuDown = [B(13)]; }
  return p;
}

// Eixo de "hat" em repouso fica em ~1.2857 (valor fora da faixa -1..1).
export function findHatAxis(gp) {
  for (let i = 0; i < gp.axes.length; i++) {
    const v = gp.axes[i];
    if (v > 1.1 && v < 1.5) return i;
  }
  return -1;
}

// Valores de hat no Chrome: -1 = cima, -0.714 = cima-dir, -0.428 = dir, -0.142 = baixo-dir,
// 0.142 = baixo, 0.428 = baixo-esq, 0.714 = esq, 1 = cima-esq, ~1.286 = neutro.
const HAT_DIRS = [
  { v: -1.0, d: ['up'] }, { v: -0.714, d: ['up', 'right'] }, { v: -0.428, d: ['right'] },
  { v: -0.142, d: ['down', 'right'] }, { v: 0.142, d: ['down'] }, { v: 0.428, d: ['down', 'left'] },
  { v: 0.714, d: ['left'] }, { v: 1.0, d: ['up', 'left'] },
];
export function hatDirections(v) {
  if (v === undefined || v > 1.1 || v < -1.1) return [];
  let best = null, bd = 0.1;
  for (const h of HAT_DIRS) {
    const d = Math.abs(h.v - v);
    if (d < bd) { bd = d; best = h; }
  }
  return best ? best.d : [];
}

export function describeBinding(b) {
  if (!b) return '—';
  if (b.t === 'button') return STANDARD_BUTTON_NAMES[b.i] ? `Botão ${b.i} (${STANDARD_BUTTON_NAMES[b.i]})` : `Botão ${b.i}`;
  if (b.t === 'axis') {
    const name = STANDARD_AXIS_NAMES[b.i] || `Eixo ${b.i}`;
    return `${name} ${b.d > 0 ? '+' : '−'}`;
  }
  if (b.t === 'hat') return `D-pad (eixo ${b.i}) ${({ up: '↑', down: '↓', left: '←', right: '→' })[b.dir]}`;
  if (b.t === 'key') return `Tecla ${b.code}`;
  return '?';
}

// Nomes por posição (layout Xbox), usados apenas para exibição no modo standard.
export const STANDARD_BUTTON_NAMES = [
  'A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View/Select', 'Menu/Start',
  'L3', 'R3', 'D-pad ↑', 'D-pad ↓', 'D-pad ←', 'D-pad →', 'Home',
];
export const STANDARD_AXIS_NAMES = ['Analóg. esq. X', 'Analóg. esq. Y', 'Analóg. dir. X', 'Analóg. dir. Y'];

// Teclado padrão
export const KEYBOARD_DEFAULT = {
  steerLeft: ['ArrowLeft', 'KeyA'],
  steerRight: ['ArrowRight', 'KeyD'],
  accelerate: ['ArrowUp', 'KeyW'],
  brake: ['ArrowDown', 'KeyS'],
  drift: ['ShiftLeft', 'KeyK'],
  jump: ['Space', 'KeyJ'],
  item: ['KeyE', 'ControlLeft'],
  lookBack: ['KeyQ'],
  horn: ['KeyH'],
  throwForward: ['KeyF'],
  pause: ['Escape', 'KeyP'],
  options: ['KeyO'],
  confirm: ['Enter', 'Space'],
  back: ['Escape', 'Backspace'],
  menuUp: ['ArrowUp', 'KeyW'],
  menuDown: ['ArrowDown', 'KeyS'],
  menuLeft: ['ArrowLeft', 'KeyA'],
  menuRight: ['ArrowRight', 'KeyD'],
};
