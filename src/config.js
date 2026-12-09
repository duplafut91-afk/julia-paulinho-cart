// Dados de jogo: personagens, carrocerias, dificuldades, itens e pistas.

export const CHARACTERS = [
  { id: 'paulinho', name: 'Paulinho', desc: 'O pai piloto, barba e óculos na cabeça', color: 0xffc928, accent: 0xa9cbe8, skin: 0x7a4a2e, feature: 'paulinho', weight: 4, speed: 0.6, accel: 0.2, handling: 0 },
  { id: 'julia', name: 'Julia', desc: 'A filha estilosa de óculos rosa', color: 0xfff29a, accent: 0xff6fc4, skin: 0x7e4b2f, feature: 'julia', voice: 'assets/voz-julia.m4a', weight: 2, speed: 0, accel: 0.8, handling: 0.6 },
  { id: 'isabella', name: 'Isabella', desc: 'A irmã do sorrisão e do cabelão', color: 0xc77dff, accent: 0xffd6f0, skin: 0xb07a58, feature: 'isabella', photo: 'assets/isabella.jpg', voice: 'assets/voz-isabella.m4a', weight: 2, speed: 0.3, accel: 0.5, handling: 0.7 },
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

// Itens. dur = duração do efeito (s); defense = bloqueado por escudo/campo de força.
export const ITEMS = {
  missile: { name: 'Foguete Teleguiado', short: 'Foguete', color: '#ff4d4d' },
  coconut: { name: 'Coco Saltitante', short: 'Coco', color: '#a0522d' },
  nitro: { name: 'Nitro', short: 'Nitro', color: '#ffb703' },
  shield: { name: 'Bolha Escudo', short: 'Escudo', color: '#4cc9f0' },
  mine: { name: 'Mina Explosiva', short: 'Mina', color: '#9b5de5' },
  hyper: { name: 'Hiper Impulso', short: 'Hiper', color: '#06d6a0' },
  lightning: { name: 'Raio Elétrico', short: 'Raio', color: '#ffe14d' },
  tornado: { name: 'Tornado', short: 'Tornado', color: '#9ad7ff' },
  superTurbo: { name: 'Super Turbo x3', short: 'Super Turbo', color: '#ff7b00', charges: 3 },
  forcefield: { name: 'Campo de Força', short: 'Campo', color: '#7cf5ff' },
  freeze: { name: 'Congelamento', short: 'Gelo', color: '#a8e6ff' },
  teleport: { name: 'Teletransporte', short: 'Teleporte', color: '#d16bff' },
  speedMult: { name: 'Multiplicador de Velocidade', short: 'Vel. x1.25', color: '#ffd23f' },
  tripleMissile: { name: 'Foguete Triplo', short: 'Foguete x3', color: '#ff4d4d', charges: 3 },
  fireball: { name: 'Bola de Fogo', short: 'Fogo', color: '#ff7b00' },
  bomb: { name: 'Bomba Explosiva', short: 'Bomba', color: '#333333' },
  boomerang: { name: 'Bumerangue', short: 'Bumerangue', color: '#c97a2a' },
  energyCannon: { name: 'Canhão de Energia', short: 'Canhão', color: '#3ee0ff' },
  globalLightning: { name: 'Raio Global', short: 'Raio Global', color: '#fff36a', rare: true },
  shockwave: { name: 'Onda de Choque', short: 'Choque', color: '#b388ff' },
  speedPortal: { name: 'Portal de Velocidade', short: 'Portal', color: '#06d6a0' },
  magnet: { name: 'Campo Magnético', short: 'Ímã', color: '#ff4d6d' },
  ghost: { name: 'Fantasma', short: 'Fantasma', color: '#bfe8ff' },
  reflector: { name: 'Escudo Refletor', short: 'Refletor', color: '#ffe9a8' },
  meteors: { name: 'Chuva de Meteoros', short: 'Meteoros', color: '#ff5a1a', rare: true },
};
ITEMS.freeze.name = 'Raio Congelante';

// Equilíbrio dos poderes (durações e intensidades). Ajuste aqui sem mexer na lógica.
// A ideia: quem está atrás recebe itens de recuperação (raio, teleporte, multiplicador),
// quem lidera recebe itens defensivos (coco, mina, escudo). Nenhum efeito tira o controle
// por mais de ~2,5 s, e todo ataque tem defesa (escudo, campo de força ou hiper).
export const BALANCE = {
  nitro: { boost: 1.6 },
  superTurbo: { boost: 1.15, topMul: 1.38, charges: 3 },
  hyper: { time: 3.4 },
  shield: { time: 10 },
  forcefield: { time: 6, push: 9 },          // bloqueia tudo enquanto dura e empurra quem encosta
  lightning: { slow: 2.4, speedKeep: 0.5, maxTargets: 3, range: 220, cooldown: 14 }, // cooldown global (s) entre raios
  freeze: { time: 2.4, steerMul: 0.3, topMul: 0.8, range: 140 },
  tornado: { life: 7, radius: 3.6, speed: 9 },
  teleport: { dist: 42, invuln: 1.2 },
  speedMult: { time: 5, topMul: 1.25, accelMul: 1.25 },
  mine: { radius: 3.6, life: 45 },
  fireball: { speed: 58, life: 4, bounces: 1 },
  bomb: { fuse: 2.6, radius: 7, launchRadius: 4.5 },
  boomerang: { range: 60, speed: 62, maxHits: 3 },
  energyCannon: { speed: 150, life: 1.6 },
  // raio global: raro, recarga longa; atinge todos menos quem usou; só campo de força / refletor / hiper defendem
  globalLightning: { time: 3.2, topMul: 0.68, gripMul: 0.6, cooldown: 40 },
  shockwave: { radius: 14, hitRadius: 7, push: 22 },
  speedPortal: { ahead: 26, life: 9, boost: 1.5 },
  magnet: { time: 6, boxRange: 22, pullRange: 11 },
  ghost: { time: 4 },
  reflector: { time: 8 },
  meteors: { time: 6, every: 0.32, cooldown: 22, obstacleLife: 6 },
  useCooldown: 0.45, // intervalo mínimo entre dois usos de item do mesmo kart
};

// Probabilidades por faixa de posição (0 = líder, 1 = último)
export function rollItem(posFrac, mode, ctx = {}) {
  if (mode === 'training') return Math.random() < 0.7 ? 'nitro' : 'superTurbo';
  const p = posFrac;
  const back = Math.max(0, p - 0.45);
  const ready = (id) => !ctx.cooldown || ctx.cooldown(id);
  // pesos por posição: líder ganha defesa/armadilha; quem está atrás ganha ataque e recuperação.
  // Raio global e chuva de meteoros são raros e têm recarga global na corrida.
  const table = [
    ['coconut', 26 - p * 22],
    ['mine', 15 - p * 10],
    ['bomb', 8 - p * 4],
    ['shield', 14 - p * 6],
    ['reflector', 4 + p * 3],
    ['forcefield', 3 + p * 5],
    ['ghost', 3 + p * 4],
    ['missile', 5 + p * 16 - Math.max(0, p - 0.8) * 15],
    ['tripleMissile', Math.max(0, (p - 0.35) * 14)],
    ['fireball', 6 + p * 6],
    ['boomerang', 5 + p * 5],
    ['energyCannon', 2 + p * 7],
    ['nitro', 9 + p * 12],
    ['superTurbo', Math.max(0, (p - 0.2) * 16)],
    ['speedMult', Math.max(0, (p - 0.25) * 10)],
    ['speedPortal', 2 + p * 5],
    ['magnet', 2 + p * 3],
    ['shockwave', 3 + (1 - Math.abs(p - 0.5) * 2) * 5],
    ['freeze', 3 + p * 6],
    ['tornado', 3 + (1 - Math.abs(p - 0.5) * 2) * 4],
    ['teleport', back * 20],
    ['lightning', (ctx.lightningReady === false || !ready('lightning')) ? 0 : Math.max(0, (p - 0.6) * 18)],
    ['globalLightning', ready('globalLightning') ? Math.max(0, (p - 0.55) * 7) : 0],
    ['meteors', ready('meteors') ? Math.max(0, (p - 0.3) * 4) : 0],
    ['hyper', Math.max(0, (p - 0.5) * 30)],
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
    ground: 'grass',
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
    ground: 'pavement',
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
    ground: 'rock',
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
  // ---------- pistas novas ----------
  {
    id: 'forest',
    name: 'Floresta Encantada',
    subtitle: 'Árvores gigantes, cachoeira, tronco-túnel e cogumelos saltitantes',
    theme: 'forest',
    music: 'forest',
    ground: 'grass',
    width: 21,
    points: [
      [0, -220], [120, -230], [220, -190], [260, -110], [220, -40], [150, -20], [110, 30], [140, 100], [220, 130], [270, 200],
      [230, 270], [140, 280], [60, 240], [0, 170], [-60, 200], [-140, 260], [-220, 230], [-250, 150], [-200, 80], [-230, 0],
      [-250, -90], [-200, -170], [-110, -215],
    ],
    startT: 0.0,
    ramps: [{ t: 0.062, len: 12, height: 2.4 }, { t: 0.912, len: 12, height: 3.3, gap: 14, hazard: 'water' }],
    boostPads: [{ t: 0.03, lat: 0.35 }, { t: 0.49, lat: -0.3 }, { t: 0.895, lat: 0 }, { t: 0.7, lat: 0.3 }],
    itemRows: [0.1, 0.27, 0.42, 0.6, 0.78, 0.96],
    bridges: [{ t0: 0.805, t1: 0.84, hazard: 'water' }],
    tunnels: [{ t0: 0.302, t1: 0.336, style: 'tree' }],
    shortcuts: [
      { p0: 2, p1: 4, width: 8, surface: 'dirt', bend: [-12, 0] },
      { p0: 12, p1: 15, width: 8, surface: 'dirt', bend: [0, 42], secret: true },
    ],
    zones: [
      { t0: 0.14, t1: 0.172, surface: 'puddle', lat0: -0.95, lat1: -0.05 },
      { t0: 0.62, t1: 0.665, surface: 'dirt', lat0: 0.05, lat1: 1 },
      { t0: 0.745, t1: 0.775, surface: 'puddle', lat0: 0.1, lat1: 0.95 },
    ],
    obstacles: [
      { t: 0.2, lat: 0.5, r: 2.2, type: 'stump' }, { t: 0.37, lat: -0.5, r: 2.4, type: 'mossrock' },
      { t: 0.57, lat: 0.45, r: 2.2, type: 'stump' }, { t: 0.69, lat: -0.45, r: 2.4, type: 'mossrock' },
    ],
    hazards: [
      { type: 'roller', kind: 'log', t: 0.25, period: 6.5 }, { type: 'roller', kind: 'log', t: 0.535, period: 7.5 },
      { type: 'mushroom', t: 0.455, lat: -0.55 }, { type: 'mushroom', t: 0.86, lat: 0.5 }, { type: 'mushroom', t: 0.115, lat: -0.4 },
    ],
    fx: { leaves: true, fireflies: true },
    sky: { top: 0x3c8dd8, bottom: 0xd6efcf, fog: 0xbcd9b4, fogNear: 170, fogFar: 740, sun: 0xfff0c8, sunI: 2.7, hemi: [0xd8f0ff, 0x3a5a2a, 1.0] },
  },
  {
    id: 'desert',
    name: 'Deserto Radical',
    subtitle: 'Dunas, cânion com salto, tempestade de areia e caverna secreta',
    theme: 'desert',
    music: 'desert',
    ground: 'sand',
    width: 24,
    points: [
      [-200, -250], [0, -260], [200, -250], [300, -180], [310, -60], [250, 20], [150, 40], [60, 80], [40, 160], [100, 230],
      [220, 250], [300, 320], [260, 400], [120, 420], [-40, 400], [-160, 340], [-250, 250], [-300, 120], [-290, -20], [-280, -160],
    ],
    startT: 0.0,
    ramps: [{ t: 0.1, len: 12, height: 2.6 }, { t: 0.345, len: 10, height: 1.8 }, { t: 0.66, len: 12, height: 3.4, gap: 17, hazard: 'void' }, { t: 0.885, len: 12, height: 2.6 }],
    boostPads: [{ t: 0.05, lat: -0.3 }, { t: 0.4, lat: 0.3 }, { t: 0.645, lat: 0 }, { t: 0.8, lat: -0.3 }],
    itemRows: [0.07, 0.23, 0.42, 0.56, 0.74, 0.93],
    bridges: [],
    canyon: { t0: 0.6, t1: 0.75 },
    sandstorm: { t0: 0.19, t1: 0.33 },
    shortcuts: [
      { p0: 15, p1: 17, width: 9, surface: 'sand', bend: [22, -22] },
      { p0: 3, p1: 5, width: 8, surface: 'dirt', bend: [-28, 0], secret: true, cave: true },
    ],
    zones: [
      { t0: 0.45, t1: 0.49, surface: 'sand', lat0: -1, lat1: -0.15 },
      { t0: 0.9, t1: 0.935, surface: 'sand', lat0: 0.15, lat1: 1 },
      { t0: 0.52, t1: 0.55, surface: 'dirt', lat0: -1, lat1: 1 },
    ],
    obstacles: [
      { t: 0.17, lat: 0.55, r: 1.6, type: 'cactus' }, { t: 0.3, lat: -0.5, r: 1.6, type: 'cactus' },
      { t: 0.5, lat: 0.5, r: 2.6, type: 'boulder' }, { t: 0.82, lat: -0.55, r: 1.6, type: 'cactus' }, { t: 0.96, lat: 0.5, r: 2.6, type: 'boulder' },
    ],
    hazards: [
      { type: 'roller', kind: 'tumbleweed', t: 0.15, period: 4 }, { type: 'roller', kind: 'tumbleweed', t: 0.27, period: 5 },
      { type: 'roller', kind: 'tumbleweed', t: 0.5, period: 4.5 }, { type: 'roller', kind: 'tumbleweed', t: 0.78, period: 3.8 },
      { type: 'sandstorm', t0: 0.19, t1: 0.33 },
    ],
    fx: { heat: true },
    sky: { top: 0x3a7fd8, bottom: 0xffe2a8, fog: 0xf0d8a8, fogNear: 260, fogFar: 1000, sun: 0xfff2d0, sunI: 3.3, hemi: [0xffefd0, 0xa07040, 1.1] },
  },
  {
    id: 'ice',
    name: 'Reino Congelado',
    subtitle: 'Lago congelado, ponte de gelo, fenda para saltar e aurora boreal',
    theme: 'ice',
    music: 'ice',
    ground: 'snow',
    width: 22,
    points: [
      [0, -200], [130, -200], [230, -160], [260, -80], [200, -20], [230, 60], [280, 140], [230, 220], [120, 240], [40, 190],
      [-40, 240], [-140, 250], [-210, 180], [-180, 100], [-240, 40], [-250, -60], [-200, -150], [-110, -200],
    ],
    startT: 0.0,
    ramps: [{ t: 0.035, len: 12, height: 2.4 }, { t: 0.886, len: 12, height: 3.3, gap: 13, hazard: 'void' }],
    boostPads: [{ t: 0.08, lat: -0.3 }, { t: 0.31, lat: 0.3 }, { t: 0.87, lat: 0 }, { t: 0.62, lat: -0.3 }],
    itemRows: [0.12, 0.3, 0.46, 0.66, 0.8, 0.95],
    bridges: [{ t0: 0.252, t1: 0.282, hazard: 'void' }],
    tunnels: [{ t0: 0.556, t1: 0.592, style: 'ice' }],
    lake: { t0: 0.395, t1: 0.49 },
    shortcuts: [
      { p0: 9, p1: 11, width: 9, surface: 'ice', bend: [0, -55] },
      { p0: 15, p1: 17, width: 8, surface: 'snow', bend: [32, 32], secret: true },
    ],
    zones: [
      { t0: 0.395, t1: 0.49, surface: 'ice', lat0: -1.6, lat1: 1.6 },
      { t0: 0.835, t1: 0.87, surface: 'ice', lat0: -1, lat1: 0 },
      { t0: 0.6, t1: 0.635, surface: 'snow', lat0: 0.25, lat1: 1 },
      { t0: 0.15, t1: 0.175, surface: 'ice', lat0: 0, lat1: 1 },
    ],
    obstacles: [
      { t: 0.2, lat: 0.5, r: 2.0, type: 'crystal' }, { t: 0.35, lat: -0.5, r: 2.0, type: 'snowman' },
      { t: 0.7, lat: 0.45, r: 2.0, type: 'crystal' }, { t: 0.96, lat: -0.5, r: 2.0, type: 'snowman' },
    ],
    hazards: [{ type: 'roller', kind: 'snowball', t: 0.13, period: 6 }, { type: 'roller', kind: 'snowball', t: 0.72, period: 7 }, { type: 'roller', kind: 'snowball', t: 0.5, period: 8 }],
    fx: { snow: true, aurora: true },
    sky: { top: 0x0f1a4a, bottom: 0xa8c4ee, fog: 0xc6d6ee, fogNear: 170, fogFar: 720, sun: 0xe8f0ff, sunI: 2.3, hemi: [0xdfeeff, 0x8090b0, 1.25] },
  },
  {
    id: 'island',
    name: 'Ilha do Vulcão',
    subtitle: 'Praias, lagoa, caverna de lava, salto sobre o mar e bombas do vulcão',
    theme: 'island',
    music: 'island',
    ground: 'sand',
    width: 22,
    points: [
      [-30, -260], [110, -250], [220, -200], [290, -110], [300, 0], [250, 80], [290, 170], [230, 260], [110, 290], [20, 240],
      [-60, 290], [-170, 270], [-250, 190], [-230, 90], [-290, 10], [-270, -110], [-180, -220],
    ],
    startT: 0.0,
    ramps: [{ t: 0.1, len: 12, height: 2.4 }, { t: 0.6, len: 12, height: 2.6 }, { t: 0.83, len: 12, height: 3.3, gap: 14, hazard: 'water' }],
    boostPads: [{ t: 0.05, lat: 0.3 }, { t: 0.32, lat: -0.3 }, { t: 0.815, lat: 0 }, { t: 0.7, lat: 0.3 }],
    itemRows: [0.08, 0.27, 0.4, 0.55, 0.72, 0.94],
    bridges: [{ t0: 0.415, t1: 0.452, hazard: 'water' }],
    tunnels: [{ t0: 0.192, t1: 0.232, style: 'cave' }],
    volcano: { x: 10, z: 20 },
    shortcuts: [
      { p0: 4, p1: 6, width: 8, surface: 'dirt', bend: [16, 0] },
      { p0: 12, p1: 14, width: 8, surface: 'sand', bend: [-26, 0], secret: true },
    ],
    zones: [
      { t0: 0.0, t1: 0.08, surface: 'sand', lat0: 0.55, lat1: 1 },
      { t0: 0.64, t1: 0.665, surface: 'puddle', lat0: -1, lat1: 1 },
      { t0: 0.9, t1: 0.94, surface: 'sand', lat0: -1, lat1: -0.5 },
    ],
    obstacles: [
      { t: 0.15, lat: 0.5, r: 2.2, type: 'tiki' }, { t: 0.36, lat: -0.5, r: 2.4, type: 'rock' },
      { t: 0.5, lat: 0.45, r: 2.2, type: 'tiki' }, { t: 0.75, lat: -0.5, r: 2.4, type: 'rock' },
    ],
    hazards: [
      { type: 'lavaBomb', t0: 0.24, t1: 0.4, every: 2.2 }, { type: 'lavaBomb', t0: 0.46, t1: 0.58, every: 2.8 },
      { type: 'crab', t: 0.04 }, { type: 'crab', t: 0.92 }, { type: 'crab', t: 0.68 },
    ],
    fx: { embers: true },
    sky: { top: 0x3a6fd8, bottom: 0xffcc9e, fog: 0xf4cba4, fogNear: 220, fogFar: 900, sun: 0xffe0b0, sunI: 3.0, hemi: [0xffe0c0, 0x6a5a3a, 1.0] },
  },
  {
    id: 'metro',
    name: 'Metrópole Neon 2099',
    subtitle: 'Cidade futurista, lasers, túneis de néon e salto entre prédios',
    theme: 'metro',
    music: 'metro',
    ground: 'pavement',
    width: 21,
    points: [
      [-220, -220], [-40, -230], [140, -230], [240, -200], [260, -120], [200, -70], [100, -60], [60, -10], [80, 60], [180, 70],
      [260, 110], [270, 200], [200, 260], [60, 270], [-40, 230], [-80, 150], [-160, 120], [-240, 170], [-290, 100], [-280, -40], [-270, -160],
    ],
    startT: 0.0,
    ramps: [{ t: 0.05, len: 12, height: 2.4 }, { t: 0.6, len: 12, height: 3.4, gap: 16, hazard: 'void' }, { t: 0.9, len: 12, height: 2.6 }],
    boostPads: [{ t: 0.03, lat: -0.3 }, { t: 0.3, lat: 0.3 }, { t: 0.585, lat: 0 }, { t: 0.95, lat: 0.3 }],
    itemRows: [0.09, 0.24, 0.36, 0.5, 0.68, 0.85],
    bridges: [],
    tunnels: [{ t0: 0.13, t1: 0.185, style: 'neon' }, { t0: 0.4, t1: 0.445, style: 'neon' }],
    shortcuts: [
      { p0: 13, p1: 15, width: 8, surface: 'road', bend: [30, -20], secret: true },
      { p0: 17, p1: 19, width: 9, surface: 'road', bend: [30, 0] },
    ],
    zones: [
      { t0: 0.25, t1: 0.28, surface: 'puddle', lat0: -1, lat1: 0 },
      { t0: 0.7, t1: 0.725, surface: 'puddle', lat0: 0, lat1: 1 },
      { t0: 0.96, t1: 0.985, surface: 'puddle', lat0: -0.6, lat1: 0.6 },
    ],
    obstacles: [
      { t: 0.22, lat: 0.5, r: 2.0, type: 'holopillar' }, { t: 0.48, lat: -0.5, r: 2.0, type: 'holopillar' },
      { t: 0.76, lat: 0.45, r: 2.0, type: 'holopillar' },
    ],
    hazards: [
      { type: 'laser', t: 0.32 }, { type: 'laser', t: 0.53 }, { type: 'laser', t: 0.87 },
      { type: 'traffic', t: 0.02, lane: -0.45, speed: 18, hover: true }, { type: 'traffic', t: 0.5, lane: 0.45, speed: 16, hover: true },
    ],
    fx: { rain: true },
    night: true,
    sky: { top: 0x05031a, bottom: 0x3a1060, fog: 0x1c0d3a, fogNear: 150, fogFar: 680, sun: 0xa8b4ff, sunI: 1.1, hemi: [0x7a5aff, 0x10102a, 0.95] },
  },
];

// Copas do campeonato (índices em TRACKS)
export const CUPS = [
  { id: 'classic', name: 'Copa Clássica', tracks: [0, 1, 2] },
  { id: 'adventure', name: 'Copa Aventura', tracks: [3, 4, 5] },
  { id: 'extreme', name: 'Copa Extrema', tracks: [6, 7, 4] },
  { id: 'grand', name: 'Grande Prêmio (8 pistas)', tracks: [0, 3, 1, 4, 2, 5, 6, 7] },
];

export const MODES = {
  quick: { name: 'Corrida Rápida', desc: 'Escolha a pista e corra contra 7 adversários.', racers: 8, items: true },
  championship: { name: 'Campeonato', desc: 'Copas de 3 pistas (ou o Grande Prêmio com as 8), pontuação acumulada e IA cada vez mais forte.', racers: 8, items: true },
  versus: { name: 'Contra o Computador', desc: 'Duelo 1 contra 1 com um rival de sua escolha.', racers: 2, items: true },
  training: { name: 'Treino', desc: 'Contra-relógio sozinho. Itens dão apenas Nitro. Recordes salvos.', racers: 1, items: true },
};
