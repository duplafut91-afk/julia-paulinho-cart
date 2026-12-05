// Dados de jogo: personagens, carrocerias, dificuldades, itens e pistas.

export const CHARACTERS = [
  { id: 'paulinho', name: 'Paulinho', desc: 'O pai piloto, barba e óculos na cabeça', color: 0xffc928, accent: 0xa9cbe8, skin: 0x7a4a2e, feature: 'paulinho', weight: 4, speed: 0.6, accel: 0.2, handling: 0 },
  { id: 'julia', name: 'Julia', desc: 'A filha estilosa de óculos rosa', color: 0xfff29a, accent: 0xff6fc4, skin: 0x7e4b2f, feature: 'julia', weight: 2, speed: 0, accel: 0.8, handling: 0.6 },
  { id: 'rex', name: 'Rex', desc: 'Dinossauro brutamontes', color: 0x3fbf4a, accent: 0xffd23f, skin: 0x58d468, feature: 'dino', weight: 5, speed: 1, accel: -1, handling: -0.5 },
  { id: 'kiko', name: 'Kiko', desc: 'Macaco equilibrado', color: 0xc26a2e, accent: 0xfff1c9, skin: 0x8a4b25, feature: 'monkey', weight: 3, speed: 0, accel: 0, handling: 0 },
  { id: 'nina', name: 'Nina', desc: 'Gata ágil', color: 0x9b5de5, accent: 0xffffff, skin: 0xf2e6ff, feature: 'cat', weight: 1, speed: -0.5, accel: 1.2, handling: 0.6 },
  { id: 'bolt', name: 'Bolt', desc: 'Robô veloz', color: 0x4cc9f0, accent: 0x222831, skin: 0xb8c4cf, feature: 'robot', weight: 4, speed: 0.8, accel: -0.4, handling: 0 },
  { id: 'pepa', name: 'Pepa', desc: 'Pinguim habilidosa', color: 0x2b59c3, accent: 0xff8c42, skin: 0x1d1f2e, feature: 'penguin', weight: 2, speed: -0.2, accel: 0.5, handling: 1 },
  { id: 'flama', name: 'Flama', desc: 'Dragãozinho ousado', color: 0xef233c, accent: 0xffb703, skin: 0xff5a5f, feature: 'dragon', weight: 4, speed: 0.6, accel: 0, handling: -0.3 },
  { id: 'zulu', name: 'Zulu', desc: 'Zebra estilosa', color: 0xf4f4f4, accent: 0x111111, skin: 0xeeeeee, feature: 'zebra', weight: 3, speed: 0.2, accel: 0.2, handling: 0.2 },
  { id: 'momo', name: 'Momo', desc: 'Panda tranquilo', color: 0x06d6a0, accent: 0x111111, skin: 0xffffff, feature: 'panda', weight: 4, speed: 0.3, accel: -0.2, handling: 0.3 },
];

export const BODIES = [
  { id: 'faisca', name: 'Faísca', desc: 'Clássico equilibrado', model: 'classic', speed: 3, accel: 3, handling: 3, offroad: 0 },
  { id: 'trovao', name: 'Trovão', desc: 'Muscle car pesado', model: 'muscle', speed: 5, accel: 2, handling: 2, offroad: 0, weight: 1 },
  { id: 'bolha', name: 'Bolha', desc: 'Compacto e ágil', model: 'bubble', speed: 2, accel: 5, handling: 4, offroad: 0, weight: -1 },
  { id: 'cometa', name: 'Cometa', desc: 'Foguete de corrida', model: 'rocket', speed: 5, accel: 3, handling: 1, offroad: 0 },
  { id: 'bug', name: 'Buggy', desc: 'Bom na terra', model: 'buggy', speed: 3, accel: 4, handling: 3, offroad: 0.25 },
  { id: 'monstro', name: 'Monstro', desc: 'Rodas gigantes', model: 'monster', speed: 3, accel: 2, handling: 3, offroad: 0.4, weight: 1 },
  // inspirados em carros reais (versões "de brinquedo", sem marcas)
  { id: 'fusca', name: 'Fusca', desc: 'Besouro raiz, ágil nas curvas', model: 'fusca', paint: 0x7a4526, paint2: 0x8be024, speed: 2, accel: 4, handling: 4, offroad: 0.1 },
  { id: 'cronos', name: 'Cronos', desc: 'Sedã equilibrado', model: 'cronos', paint: 0xb3121f, speed: 3, accel: 3, handling: 3, offroad: 0 },
  { id: 'golf', name: 'Golf', desc: 'Hatch esportivo', model: 'golf', paint: 0xeeeeee, speed: 3, accel: 4, handling: 3, offroad: 0 },
  { id: 'camaro', name: 'Camaro', desc: 'Muscle car amarelo com faixas', model: 'camaro', paint: 0xffc400, speed: 5, accel: 3, handling: 1, offroad: 0, weight: 1 },
  { id: 'utv', name: 'UTV', desc: 'Off-road: voa na terra', model: 'utv', paint: 0xff6a00, paint2: 0x222222, speed: 3, accel: 4, handling: 2, offroad: 0.45, weight: 1 },
  { id: 'bmw', name: 'BMW', desc: 'Cupê alemão com faixas M', model: 'bmw', paint: 0x2b6fd6, speed: 4, accel: 3, handling: 3, offroad: 0 },
  { id: 'ferrari', name: 'Ferrari', desc: 'Esportivo italiano vermelho', model: 'ferrari', paint: 0xd40000, speed: 5, accel: 3, handling: 2, offroad: 0 },
  { id: 'maserati', name: 'Maserati', desc: 'Gran turismo elegante', model: 'maserati', paint: 0x14254f, speed: 4, accel: 2, handling: 4, offroad: 0, weight: 1 },
  { id: 'lambo', name: 'Lamborghini', desc: 'Superesportivo em cunha', model: 'lambo', paint: 0x8ee000, speed: 5, accel: 4, handling: 1, offroad: 0 },
];

// Converte atributos (escala 1..5) em parâmetros físicos
export function computeStats(ch, body) {
  const sp = body.speed + ch.speed;
  const ac = body.accel + ch.accel;
  const ha = body.handling + ch.handling;
  return {
    maxSpeed: 31.5 + sp * 1.05,          // u/s  (~ 34..38)
    accel: 15 + ac * 2.3,                 // u/s²
    handling: 1.5 + ha * 0.11,            // rad/s
    weight: 0.75 + (ch.weight + (body.weight || 0)) * 0.12,
    offroad: body.offroad,                // reduz perda de velocidade fora da pista
    display: { speed: sp, accel: ac, handling: ha, weight: ch.weight + (body.weight || 0) },
  };
}

export const DIFFICULTIES = {
  easy: { name: 'Fácil (50cc)', speedMul: 0.84, aiSpeed: 0.88, skill: 0.35, itemAggro: 0.35, rubber: 0.10 },
  normal: { name: 'Normal (100cc)', speedMul: 0.93, aiSpeed: 0.97, skill: 0.65, itemAggro: 0.65, rubber: 0.08 },
  hard: { name: 'Difícil (150cc)', speedMul: 1.0, aiSpeed: 1.02, skill: 0.9, itemAggro: 0.9, rubber: 0.06 },
};
export const DIFF_ORDER = ['easy', 'normal', 'hard'];

export const ITEMS = {
  missile: { name: 'Foguete Teleguiado', short: 'Foguete', color: '#ff4d4d' },
  coconut: { name: 'Coco Saltitante', short: 'Coco', color: '#a0522d' },
  nitro: { name: 'Nitro', short: 'Nitro', color: '#ffb703' },
  shield: { name: 'Bolha Escudo', short: 'Escudo', color: '#4cc9f0' },
  mine: { name: 'Mina Elétrica', short: 'Mina', color: '#9b5de5' },
  hyper: { name: 'Hiper Impulso', short: 'Hiper', color: '#06d6a0' },
};

// Probabilidades por faixa de posição (0 = líder, 1 = último)
export function rollItem(posFrac, mode) {
  if (mode === 'training') return 'nitro';
  const table = [
    ['coconut', 34 - posFrac * 28],
    ['mine', 20 - posFrac * 12],
    ['shield', 18 - posFrac * 6],
    ['missile', 6 + posFrac * 24 - Math.max(0, posFrac - 0.8) * 20],
    ['nitro', 10 + posFrac * 22],
    ['hyper', Math.max(0, (posFrac - 0.45) * 40)],
  ];
  let total = 0;
  for (const [, w] of table) total += Math.max(0, w);
  let r = Math.random() * total;
  for (const [id, w] of table) {
    r -= Math.max(0, w);
    if (r <= 0) return id;
  }
  return 'nitro';
}

export const POINTS = [15, 12, 10, 8, 6, 4, 2, 1];

// ---------------- PISTAS ----------------
// points: pontos de controle (x, z) de uma spline fechada (sentido de corrida).
// Posições ao longo da pista são dadas em t (0..1) a partir da linha de chegada.
export const TRACKS = [
  {
    id: 'tropical',
    name: 'Baía Coqueiral',
    subtitle: 'Praias, palmeiras e uma ponte sobre o rio',
    theme: 'tropical',
    music: 'tropical',
    width: 24,
    points: [
      [-40, -200], [80, -205], [180, -180], [240, -120], [250, -50], [300, 10], [320, 90],
      [280, 160], [215, 195], [130, 225], [50, 195], [-10, 240], [-90, 280], [-175, 250],
      [-205, 170], [-160, 105], [-200, 30], [-255, -50], [-215, -150], [-130, -195],
    ],
    startT: 0.0,
    ramps: [{ t: 0.135, len: 12, height: 2.4 }, { t: 0.70, len: 12, height: 2.6 }],
    boostPads: [{ t: 0.04, lat: -0.35 }, { t: 0.45, lat: 0.4 }, { t: 0.82, lat: 0 }],
    itemRows: [0.09, 0.3, 0.5, 0.63, 0.9],
    bridges: [{ t0: 0.545, t1: 0.585, hazard: 'water' }],
    // atalho pela areia: liga dois pontos da pista cortando uma curva
    shortcuts: [{ p0: 4, p1: 8, width: 9, surface: 'dirt', bend: [0, 0] }],
    obstacles: [
      { t: 0.16, lat: 0.55, r: 2.2, type: 'tiki' }, { t: 0.4, lat: -0.5, r: 2.4, type: 'rock' },
      { t: 0.74, lat: 0.45, r: 2.2, type: 'tiki' }, { t: 0.93, lat: -0.55, r: 2.4, type: 'rock' },
    ],
    hazards: [{ type: 'crab', t: 0.48 }, { type: 'crab', t: 0.66 }, { type: 'crab', t: 0.97 }],
    sky: { top: 0x2f8fff, bottom: 0xbfe8ff, fog: 0xbfe8ff, fogNear: 220, fogFar: 900, sun: 0xfff3d6, sunI: 3.0, hemi: [0xbfe8ff, 0x8b7a4a, 1.1] },
  },
  {
    id: 'urban',
    name: 'Neon Avenida',
    subtitle: 'Arranha-céus, túneis e curvas fechadas',
    theme: 'urban',
    music: 'urban',
    width: 21,
    points: [
      [-150, -170], [0, -172], [130, -170], [185, -188], [232, -168], [245, -118], [222, -72], [200, -30], [185, -5],
      [150, 5], [90, 8], [40, 12], [5, 40], [-5, 95], [20, 120], [70, 125], [95, 165], [100, 215],
      [125, 245], [190, 250], [215, 280], [200, 320], [100, 330], [-60, 325], [-140, 300],
      [-175, 240], [-170, 160], [-200, 100], [-215, 0], [-205, -120],
    ],
    startT: 0.0,
    ramps: [{ t: 0.33, len: 12, height: 2.3 }, { t: 0.795, len: 12, height: 2.4 }],
    boostPads: [{ t: 0.07, lat: 0.3 }, { t: 0.42, lat: -0.3 }, { t: 0.63, lat: 0.3 }, { t: 0.95, lat: 0 }],
    itemRows: [0.1, 0.36, 0.56, 0.82],
    tunnels: [{ t0: 0.85, t1: 0.92 }, { t0: 0.66, t1: 0.75 }],
    bridges: [],
    shortcuts: [{ p0: 2, p1: 7, width: 9, surface: 'road', bend: [0, 0] }],
    obstacles: [
      { t: 0.5, lat: 0, r: 2.3, type: 'pillar' }, { t: 0.97, lat: 0.45, r: 2.0, type: 'planter' },
      { t: 0.29, lat: -0.5, r: 2.0, type: 'planter' },
    ],
    hazards: [{ type: 'traffic', t: 0.05, lane: -0.45, speed: 15 }, { type: 'traffic', t: 0.4, lane: 0.45, speed: 17 }, { type: 'traffic', t: 0.72, lane: -0.4, speed: 14 }],
    night: true,
    sky: { top: 0x0b0a2a, bottom: 0x5b2a7a, fog: 0x2a1840, fogNear: 160, fogFar: 700, sun: 0xb8c4ff, sunI: 1.2, hemi: [0x6a5acd, 0x1a1a2e, 0.9] },
  },
  {
    id: 'volcano',
    name: 'Cratera Escaldante',
    subtitle: 'Lava, pontes estreitas e gêiseres',
    theme: 'volcano',
    music: 'volcano',
    width: 20,
    points: [
      [0, -215], [130, -205], [215, -150], [225, -60], [180, 0], [190, 70], [260, 110],
      [265, 190], [190, 240], [110, 222], [60, 285], [-20, 315], [-100, 285], [-160, 215], [-150, 130],
      [-90, 80], [-150, 20], [-230, -20], [-250, -110], [-160, -195],
    ],
    startT: 0.0,
    ramps: [{ t: 0.255, len: 12, height: 2.6 }, { t: 0.69, len: 12, height: 2.6 }],
    boostPads: [{ t: 0.1, lat: 0.35 }, { t: 0.415, lat: 0 }, { t: 0.78, lat: 0.3 }],
    itemRows: [0.07, 0.33, 0.58, 0.85],
    bridges: [{ t0: 0.155, t1: 0.21, hazard: 'lava' }, { t0: 0.5, t1: 0.555, hazard: 'lava' }, { t0: 0.9, t1: 0.94, hazard: 'lava' }],
    shortcuts: [{ p0: 9, p1: 13, width: 8, surface: 'dirt', bend: [0, -6], bridge: 'lava' }],
    obstacles: [
      { t: 0.3, lat: 0.5, r: 2.6, type: 'spire' }, { t: 0.42, lat: -0.45, r: 2.6, type: 'spire' },
      { t: 0.645, lat: 0.4, r: 2.6, type: 'spire' }, { t: 0.98, lat: -0.4, r: 2.4, type: 'spire' },
    ],
    hazards: [{ type: 'geyser', t: 0.37, lat: 0.1 }, { type: 'geyser', t: 0.76, lat: -0.25 }, { type: 'geyser', t: 0.83, lat: 0.3 }, { type: 'geyser', t: 0.06, lat: -0.3 }],
    sky: { top: 0x2a0a0a, bottom: 0xff6a3d, fog: 0x6b2a1a, fogNear: 150, fogFar: 650, sun: 0xffb08a, sunI: 2.0, hemi: [0xff8a5c, 0x3a1010, 0.9] },
  },
];

export const MODES = {
  quick: { name: 'Corrida Rápida', desc: 'Escolha a pista e corra contra 7 adversários.', racers: 8, items: true },
  championship: { name: 'Campeonato', desc: '3 pistas seguidas, pontuação acumulada e IA cada vez mais forte.', racers: 8, items: true },
  versus: { name: 'Contra o Computador', desc: 'Duelo 1 contra 1 com um rival de sua escolha.', racers: 2, items: true },
  training: { name: 'Treino', desc: 'Contra-relógio sozinho. Itens dão apenas Nitro. Recordes salvos.', racers: 1, items: true },
};
