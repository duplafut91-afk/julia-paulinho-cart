// Protocolo entre o celular do jogo (host) e o celular-controle.
//
// Pareamento: o host gera um código de sala aleatório e mostra um QR Code com o endereço
// do controle (controller.html?r=SALA&b=BROKER). Os dois aparelhos se encontram num broker
// MQTT público (WebSocket seguro). Em seguida tentam um canal WebRTC direto (DataChannel,
// latência de poucos milissegundos na mesma rede Wi-Fi). Se o canal direto não abrir, as
// mensagens continuam passando pelo broker (mais lento, mas funciona em qualquer rede).

export const BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://test.mosquitto.org:8081/mqtt',
];

export const ICE_SERVERS = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }];

export const TOPIC_ROOT = 'jpcart/v1/';
export const hostTopic = (room) => `${TOPIC_ROOT}${room}/h`;
export const clientTopic = (room, id) => `${TOPIC_ROOT}${room}/c/${id}`;

export function randomId(n = 10) {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  const a = new Uint32Array(n);
  crypto.getRandomValues(a);
  let s = '';
  for (let i = 0; i < n; i++) s += abc[a[i] % abc.length];
  return s;
}

// Botões no layout "standard" da Gamepad API (o controle virtual imita um gamepad comum)
export const BTN = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, SELECT: 8, START: 9, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };

// Entrada compacta: m = máscara de bits dos botões digitais, l/r = gatilhos (0..1), x/y = analógico
export function encodeInput(buttons, axes) {
  let m = 0;
  for (let i = 0; i < 17; i++) if (i !== 6 && i !== 7 && buttons[i] > 0.5) m |= 1 << i;
  return { t: 'in', m, l: round2(buttons[6]), r: round2(buttons[7]), x: round2(axes[0]), y: round2(axes[1]) };
}
export function decodeInput(msg) {
  const b = new Array(17).fill(0);
  for (let i = 0; i < 17; i++) if (msg.m & (1 << i)) b[i] = 1;
  b[6] = clamp01(msg.l); b[7] = clamp01(msg.r);
  return { buttons: b, axes: [clampAxis(msg.x), clampAxis(msg.y), 0, 0] };
}
const round2 = (v) => Math.round((v || 0) * 100) / 100;
const clamp01 = (v) => Math.max(0, Math.min(1, Number(v) || 0));
const clampAxis = (v) => Math.max(-1, Math.min(1, Number(v) || 0));
