// Texturas procedurais geradas em canvas (nenhum arquivo de imagem necessário).
// Cada superfície tem cor (map) e relevo (normalMap) gerados a partir do mesmo "mapa de altura",
// o que dá profundidade real ao asfalto, terra, areia, neve, gelo e pedra sob a luz do sol.
import * as THREE from 'three';
import { makeCanvas, mulberry32 } from '../util.js';

const cache = new Map();
let maxAniso = 4;
let TEX = 512; // resolução base (cai para 256 na qualidade baixa)
export function setMaxAnisotropy(a) { maxAniso = a; }
export function setTextureQuality(q) {
  const size = q === 'low' ? 256 : 512;
  if (size !== TEX) { TEX = size; for (const t of cache.values()) t.dispose(); cache.clear(); }
}

function tex(key, w, h, draw, { repeat = true, srgb = true } = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  draw(g, w, h, c);
  const t = new THREE.CanvasTexture(c);
  if (repeat) { t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; }
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  t.needsUpdate = true;
  cache.set(key, t);
  return t;
}

function noise(g, w, h, base, variance, count, seed = 1, size = 2) {
  const rnd = mulberry32(seed);
  if (base) { g.fillStyle = base; g.fillRect(0, 0, w, h); }
  for (let i = 0; i < count; i++) {
    const v = (rnd() - 0.5) * variance;
    g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
    const s = size * (0.5 + rnd());
    g.fillRect(rnd() * w, rnd() * h, s, s);
  }
}

// Ruído fractal (fbm) que repete sem emenda: soma de várias grades aleatórias interpoladas.
function fbm(g, w, h, seed, { octaves = 5, base = 4, alpha = 0.55, contrast = 1 } = {}) {
  const rnd = mulberry32(seed * 7919 + 13);
  const acc = new Float32Array(w * h);
  let a = 1, norm = 0;
  for (let o = 0; o < octaves; o++) {
    const nx = base << o, ny = Math.max(1, Math.round((base << o) * h / w));
    const grid = new Float32Array(nx * ny);
    for (let i = 0; i < grid.length; i++) grid[i] = rnd() - 0.5;
    for (let y = 0; y < h; y++) {
      const fy = (y / h) * ny, y0 = Math.floor(fy), ty = fy - y0;
      const sy = ty * ty * (3 - 2 * ty);
      const r0 = (y0 % ny) * nx, r1 = ((y0 + 1) % ny) * nx;
      for (let x = 0; x < w; x++) {
        const fx = (x / w) * nx, x0 = Math.floor(fx), tx = fx - x0;
        const sx = tx * tx * (3 - 2 * tx);
        const xa = x0 % nx, xb = (x0 + 1) % nx;
        const top = grid[r0 + xa] + (grid[r0 + xb] - grid[r0 + xa]) * sx;
        const bot = grid[r1 + xa] + (grid[r1 + xb] - grid[r1 + xa]) * sx;
        acc[y * w + x] += (top + (bot - top) * sy) * a;
      }
    }
    norm += a; a *= 0.55;
  }
  const img = g.createImageData(w, h);
  const d = img.data;
  const k = 255 * alpha * 2 * contrast / norm;
  for (let i = 0; i < w * h; i++) {
    const v = Math.max(0, Math.min(255, 128 + acc[i] * k));
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
}

// Converte uma imagem em tons de cinza (altura) num mapa de normais (espaço tangente)
function heightToNormal(src, strength = 2) {
  const w = src.width, h = src.height;
  const sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const out = makeCanvas(w, h);
  const og = out.getContext('2d');
  const img = og.createImageData(w, h);
  const d = img.data;
  const H = (x, y) => sd[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
      const l = Math.hypot(dx, dy, 1);
      const i = (y * w + x) * 4;
      d[i] = (-dx / l * 0.5 + 0.5) * 255;
      d[i + 1] = (dy / l * 0.5 + 0.5) * 255;
      d[i + 2] = (1 / l * 0.5 + 0.5) * 255;
      d[i + 3] = 255;
    }
  }
  og.putImageData(img, 0, 0);
  return out;
}

// Gera o par (cor, normal) a partir de uma função que desenha a altura e outra que pinta a cor
function pair(key, w, h, drawHeight, paint, strength = 2) {
  const ck = key + '#c', nk = key + '#n';
  const rk = key + '#r';
  if (cache.has(ck)) return { map: cache.get(ck), normal: cache.get(nk), rough: cache.get(rk) };
  const hc = makeCanvas(w, h);
  const hg = hc.getContext('2d', { willReadFrequently: true });
  drawHeight(hg, w, h);
  const ncan = heightToNormal(hc, strength);
  const map = tex(ck, w, h, (g) => paint(g, w, h, hc));
  const normal = new THREE.CanvasTexture(ncan);
  normal.wrapS = normal.wrapT = THREE.RepeatWrapping;
  normal.anisotropy = maxAniso;
  cache.set(nk, normal);
  // rugosidade: partes altas (desgastadas) mais lisas; frestas e rachaduras mais ásperas.
  // (canal verde = rugosidade no three.js)
  const rc = makeCanvas(w, h);
  const rg = rc.getContext('2d');
  const hd = hg.getImageData(0, 0, w, h).data;
  const img = rg.createImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    const v = Math.max(70, Math.min(255, 255 - (hd[i * 4] - 128) * 1.6 - 25));
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  rg.putImageData(img, 0, 0);
  if (key.startsWith('road')) {
    // trilhas de pneu mais polidas
    rg.globalAlpha = 0.35; rg.fillStyle = '#000';
    rg.fillRect(w * 0.25, 0, w * 0.12, h); rg.fillRect(w * 0.63, 0, w * 0.12, h);
    rg.globalAlpha = 1;
  }
  const rough = new THREE.CanvasTexture(rc);
  rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
  rough.anisotropy = maxAniso;
  cache.set(rk, rough);
  return { map, normal, rough };
}

// pinta a cor usando a altura como luminosidade (base + variação)
function tint(g, w, h, hc, [r, gg, b], amount = 0.6, overlay = null) {
  const hd = hc.getContext('2d').getImageData(0, 0, w, h).data;
  const img = g.createImageData(w, h);
  const d = img.data;
  for (let i = 0; i < w * h; i++) {
    const v = (hd[i * 4] / 255 - 0.5) * amount + 1;
    d[i * 4] = Math.min(255, r * v); d[i * 4 + 1] = Math.min(255, gg * v); d[i * 4 + 2] = Math.min(255, b * v); d[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  if (overlay) overlay(g, w, h);
}

const hexRgb = (hx) => [(hx >> 16) & 255, (hx >> 8) & 255, hx & 255];

// ---------------- ASFALTO ----------------
const ROAD_BASE = { volcano: 0x3d3634, urban: 0x2e2f36, metro: 0x302e40, tropical: 0x6a6763, forest: 0x5d5a55, desert: 0x857766, ice: 0x5e6878, island: 0x6f6a63 };
const ROAD_EDGE = { volcano: '#ff8c3a', urban: '#f8f8f8', metro: '#3ee0ff', desert: '#fff4dc', ice: '#e8f6ff' };
const ROAD_MID = { urban: '#ffd23f', volcano: '#ffb070', metro: '#ff2a6d', desert: '#ffd23f' };

function roadPair(theme) {
  const W = TEX / 2, H = TEX;
  return pair('road-' + theme + TEX, W, H, (g, w, h) => {
    fbm(g, w, h, 3, { octaves: 5, base: 4, alpha: 0.35 });
    // brita: pontinhos de agregado
    noise(g, w, h, null, 0.5, w * h / 6, 5, 1.6);
    // rachaduras
    const rnd = mulberry32(17);
    g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 1.2;
    for (let i = 0; i < 7; i++) {
      g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y);
      for (let k = 0; k < 7; k++) { x += (rnd() - 0.5) * 30; y += rnd() * 26; g.lineTo(x, y); }
      g.stroke();
    }
  }, (g, w, h, hc) => {
    tint(g, w, h, hc, hexRgb(ROAD_BASE[theme] || 0x5a5a5e), 0.75, (gg) => {
      const rnd = mulberry32(23);
      // manchas de óleo e de pneu
      for (let i = 0; i < 10; i++) { gg.fillStyle = `rgba(0,0,0,${0.06 + rnd() * 0.08})`; gg.beginPath(); gg.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 18, 10 + rnd() * 30, 0, 0, 7); gg.fill(); }
      gg.fillStyle = 'rgba(0,0,0,0.13)';
      gg.fillRect(w * 0.27, 0, w * 0.07, h); gg.fillRect(w * 0.66, 0, w * 0.07, h);
      // faixas de borda e central
      gg.globalAlpha = 0.9;
      gg.fillStyle = ROAD_EDGE[theme] || '#ffffff';
      gg.fillRect(w * 0.04, 0, w * 0.024, h); gg.fillRect(w * 0.936, 0, w * 0.024, h);
      gg.fillStyle = ROAD_MID[theme] || '#ffffff';
      gg.globalAlpha = 0.8;
      for (let y = 0; y < h; y += h / 4) gg.fillRect(w / 2 - w * 0.016, y, w * 0.032, h / 8);
      gg.globalAlpha = 1;
      if (theme === 'ice' || theme === 'desert') {
        // neve/areia acumulada nas bordas
        for (let i = 0; i < 80; i++) {
          const side = rnd() < 0.5 ? rnd() * w * 0.12 : w - rnd() * w * 0.12;
          gg.fillStyle = theme === 'ice' ? `rgba(240,248,255,${0.2 + rnd() * 0.4})` : `rgba(230,200,140,${0.2 + rnd() * 0.4})`;
          gg.beginPath(); gg.ellipse(side, rnd() * h, 4 + rnd() * 10, 6 + rnd() * 20, 0, 0, 7); gg.fill();
        }
      }
    });
  }, 2.2);
}
export function roadTexture(theme) { return roadPair(theme).map; }
export function roadNormal(theme) { return roadPair(theme).normal; }
export function roadRough(theme) { return roadPair(theme).rough; }

const CURB = {
  volcano: ['#ff6a00', '#222'], urban: ['#ff2a6d', '#ffffff'], metro: ['#3ee0ff', '#ff2a6d'], forest: ['#2e9e3a', '#f4f0e0'],
  desert: ['#ff7b2e', '#fff4dc'], ice: ['#4cc9f0', '#ffffff'], island: ['#e63946', '#ffffff'], tropical: ['#e63946', '#ffffff'],
};
export function curbTexture(theme) {
  return tex('curb-' + theme, 64, 128, (g, w, h) => {
    const [a, b] = CURB[theme] || CURB.tropical;
    g.fillStyle = a; g.fillRect(0, 0, w, h / 2);
    g.fillStyle = b; g.fillRect(0, h / 2, w, h / 2);
    noise(g, w, h, null, 0.12, 600, 3, 2);
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 0, 4, h);
  });
}

// ---------------- TERRENOS ----------------
const GROUND = {
  grass: { col: 0x5fae40, amt: 0.6, str: 1.6 },
  forest: { col: 0x4f8f34, amt: 0.7, str: 1.8 },
  sand: { col: 0xe9d39a, amt: 0.35, str: 2.6 },
  dune: { col: 0xe6c27e, amt: 0.4, str: 3 },
  dirt: { col: 0xa87a4a, amt: 0.6, str: 2.4 },
  mud: { col: 0x6e4f33, amt: 0.5, str: 2 },
  rock: { col: 0x4a3b36, amt: 0.8, str: 3 },
  canyon: { col: 0xb5603a, amt: 0.7, str: 3.2 },
  concrete: { col: 0x55565e, amt: 0.4, str: 1.4 },
  asphaltCity: { col: 0x26262e, amt: 0.5, str: 1.4 },
  snow: { col: 0xf2f6ff, amt: 0.18, str: 1.6 },
  ice: { col: 0xbfe6ff, amt: 0.3, str: 1.2 },
  neonGrid: { col: 0x14102a, amt: 0.4, str: 1.2 },
  jungle: { col: 0x3f8f34, amt: 0.65, str: 1.8 },
};

function groundPair(kind) {
  const G = GROUND[kind] || GROUND.grass;
  return pair('ground-' + kind + TEX, TEX, TEX, (g, w, h) => {
    const seed = kind.length * 31 + kind.charCodeAt(0);
    if (kind === 'sand' || kind === 'dune') {
      fbm(g, w, h, seed, { octaves: 4, base: 4, alpha: 0.4 });
      // ondulações do vento
      g.globalAlpha = 0.35;
      for (let y = 0; y < h; y += 7) {
        g.strokeStyle = y % 14 ? '#000' : '#fff'; g.lineWidth = 2;
        g.beginPath();
        for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * 0.05 + y * 0.2) * 3);
        g.stroke();
      }
      g.globalAlpha = 1;
      noise(g, w, h, null, 0.3, w * h / 10, seed, 1);
    } else if (kind === 'grass' || kind === 'forest' || kind === 'jungle') {
      fbm(g, w, h, seed, { octaves: 5, base: 4, alpha: 0.45 });
      // folhinhas
      const rnd = mulberry32(seed);
      for (let i = 0; i < w * h / 18; i++) {
        const x = rnd() * w, y = rnd() * h, l = 2 + rnd() * 5;
        g.strokeStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.35)'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 2, y - l); g.stroke();
      }
    } else if (kind === 'rock' || kind === 'canyon') {
      fbm(g, w, h, seed, { octaves: 6, base: 2, alpha: 0.6, contrast: 1.3 });
      if (kind === 'canyon') {
        g.globalAlpha = 0.25;
        for (let y = 0; y < h; y += 10 + (y % 7)) { g.fillStyle = y % 20 < 10 ? '#fff' : '#000'; g.fillRect(0, y, w, 4); }
        g.globalAlpha = 1;
      }
    } else if (kind === 'snow') {
      fbm(g, w, h, seed, { octaves: 4, base: 3, alpha: 0.4 });
      noise(g, w, h, null, 0.25, w * h / 12, seed, 1.5);
    } else if (kind === 'ice') {
      fbm(g, w, h, seed, { octaves: 4, base: 2, alpha: 0.3 });
      const rnd = mulberry32(seed);
      g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 1.5;
      for (let i = 0; i < 26; i++) {
        g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y);
        for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 90; y += (rnd() - 0.5) * 90; g.lineTo(x, y); }
        g.stroke();
      }
    } else if (kind === 'concrete' || kind === 'neonGrid') {
      fbm(g, w, h, seed, { octaves: 4, base: 4, alpha: 0.3 });
      noise(g, w, h, null, 0.3, w * h / 8, seed, 1.5);
      g.strokeStyle = 'rgba(0,0,0,0.8)'; g.lineWidth = 3;
      for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); }
    } else {
      fbm(g, w, h, seed, { octaves: 5, base: 4, alpha: 0.5 });
      noise(g, w, h, null, 0.35, w * h / 8, seed, 2);
    }
  }, (g, w, h, hc) => {
    tint(g, w, h, hc, hexRgb(G.col), G.amt, (gg) => {
      const rnd = mulberry32(kind.length * 31);
      if (kind === 'grass' || kind === 'forest' || kind === 'jungle') {
        for (let i = 0; i < 70; i++) { gg.fillStyle = `rgba(${kind === 'forest' ? '30,80,20' : '40,110,30'},${0.12 + rnd() * 0.18})`; gg.beginPath(); gg.arc(rnd() * w, rnd() * h, 10 + rnd() * 34, 0, 7); gg.fill(); }
        for (let i = 0; i < 40; i++) { gg.fillStyle = `rgba(200,220,90,${0.08 + rnd() * 0.12})`; gg.beginPath(); gg.arc(rnd() * w, rnd() * h, 6 + rnd() * 20, 0, 7); gg.fill(); }
        if (kind === 'forest') for (let i = 0; i < 120; i++) { gg.fillStyle = ['#b5651d', '#8b4513', '#d2a24c', '#6b8e23'][Math.floor(rnd() * 4)]; gg.globalAlpha = 0.55; gg.beginPath(); gg.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 3, 1 + rnd() * 2, rnd() * 3, 0, 7); gg.fill(); gg.globalAlpha = 1; }
      } else if (kind === 'concrete') {
        for (let i = 0; i < 20; i++) { gg.fillStyle = `rgba(0,0,0,${0.05 + rnd() * 0.08})`; gg.beginPath(); gg.arc(rnd() * w, rnd() * h, 8 + rnd() * 30, 0, 7); gg.fill(); }
      } else if (kind === 'neonGrid') {
        gg.strokeStyle = 'rgba(62,224,255,0.55)'; gg.lineWidth = 2;
        for (let i = 0; i <= 4; i++) { gg.beginPath(); gg.moveTo(i * w / 4, 0); gg.lineTo(i * w / 4, h); gg.stroke(); gg.beginPath(); gg.moveTo(0, i * h / 4); gg.lineTo(w, i * h / 4); gg.stroke(); }
      } else if (kind === 'rock') {
        gg.strokeStyle = 'rgba(255,90,20,0.35)'; gg.lineWidth = 2;
        for (let i = 0; i < 25; i++) {
          gg.beginPath(); let x = rnd() * w, y = rnd() * h; gg.moveTo(x, y);
          for (let k = 0; k < 6; k++) { x += (rnd() - 0.5) * 50; y += (rnd() - 0.5) * 50; gg.lineTo(x, y); }
          gg.stroke();
        }
      } else if (kind === 'snow') {
        for (let i = 0; i < 300; i++) { gg.fillStyle = `rgba(200,230,255,${0.3 + rnd() * 0.5})`; gg.fillRect(rnd() * w, rnd() * h, 1.5, 1.5); }
      }
    });
  }, G.str);
}
export function groundTexture(kind) { return groundPair(kind).map; }
export function groundNormal(kind) { return groundPair(kind).normal; }
export function groundRough(kind) { return groundPair(kind).rough; }

// tufo de capim (alpha recortado) para a vegetação rasteira
export function grassBladeTexture() {
  return tex('grassblade', 128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const rnd = mulberry32(31);
    for (let i = 0; i < 26; i++) {
      const x = 10 + rnd() * (w - 20), top = 10 + rnd() * 60, bend = (rnd() - 0.5) * 30;
      const grd = g.createLinearGradient(0, h, 0, top);
      grd.addColorStop(0, '#2f6b1f'); grd.addColorStop(1, rnd() < 0.3 ? '#b8d45a' : '#6fbf3a');
      g.fillStyle = grd;
      g.beginPath(); g.moveTo(x - 3, h); g.quadraticCurveTo(x + bend * 0.5, (h + top) / 2, x + bend, top); g.quadraticCurveTo(x + bend * 0.5 + 2, (h + top) / 2, x + 3, h); g.fill();
    }
  }, { repeat: false });
}

// ---------------- ÁGUA E LAVA ----------------
export function lavaTexture() {
  return tex('lava', 256, 256, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, '#ff3d00'); grd.addColorStop(0.5, '#ff9100'); grd.addColorStop(1, '#ff3d00');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    const rnd = mulberry32(42);
    for (let i = 0; i < 70; i++) {
      g.fillStyle = `rgba(60,10,0,${0.3 + rnd() * 0.5})`;
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 26, 4 + rnd() * 14, rnd() * 3, 0, 7); g.fill();
    }
    for (let i = 0; i < 40; i++) {
      g.fillStyle = `rgba(255,240,120,${0.3 + rnd() * 0.5})`;
      g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 6, 0, 7); g.fill();
    }
  });
}

export function waterTexture() {
  return tex('water', 256, 256, (g, w, h) => {
    g.fillStyle = '#1aa5c8'; g.fillRect(0, 0, w, h);
    const rnd = mulberry32(11);
    for (let i = 0; i < 160; i++) {
      g.strokeStyle = `rgba(255,255,255,${0.08 + rnd() * 0.25})`;
      g.lineWidth = 1 + rnd() * 2;
      const x = rnd() * w, y = rnd() * h, l = 8 + rnd() * 20;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 3, x + l, y); g.stroke();
    }
  });
}

// normal map de ondas (repete sem emenda) para água com reflexo
export function waterNormal() {
  const key = 'waterN';
  if (cache.has(key)) return cache.get(key);
  const S = 256;
  const hc = makeCanvas(S, S);
  const g = hc.getContext('2d', { willReadFrequently: true });
  fbm(g, S, S, 99, { octaves: 4, base: 4, alpha: 0.6 });
  // cristas de onda
  g.globalAlpha = 0.25;
  for (let y = 0; y < S; y += 6) { g.strokeStyle = y % 12 ? '#000' : '#fff'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= S; x += 8) g.lineTo(x, y + Math.sin((x / S) * Math.PI * 4 + y) * 3); g.stroke(); }
  g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(heightToNormal(hc, 3));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  cache.set(key, t);
  return t;
}

// textura de cachoeira (listras verticais) e espuma
export function waterfallTexture() {
  return tex('waterfall', 128, 256, (g, w, h) => {
    g.fillStyle = '#6fd0f0'; g.fillRect(0, 0, w, h);
    const rnd = mulberry32(5);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + rnd() * 0.6})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 4, 20 + rnd() * 80); }
  });
}

// ---------------- MARCAÇÕES ----------------
export function chevronTexture(color = '#ffb703') {
  return tex('chev-' + color, 128, 128, (g, w, h) => {
    g.fillStyle = '#20140a'; g.fillRect(0, 0, w, h);
    g.fillStyle = color;
    for (let k = 0; k < 2; k++) {
      const y = k * h / 2;
      g.beginPath(); g.moveTo(10, y + 56); g.lineTo(w / 2, y + 12); g.lineTo(w - 10, y + 56); g.lineTo(w - 10, y + 40); g.lineTo(w / 2, y - 4 + 12); g.lineTo(10, y + 40); g.closePath();
      g.fill();
    }
  });
}

export function rampTexture(color = '#ffd23f') {
  return tex('ramp' + color, 128, 128, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.fillStyle = '#222';
    for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 16 + 64, h); g.lineTo(i * 32 + 64, h); g.fill(); }
    noise(g, w, h, null, 0.15, 800, 9, 2);
  });
}

export function checkerTexture() {
  return tex('checker', 128, 32, (g, w, h) => {
    const s = 16;
    for (let y = 0; y < h / s; y++) for (let x = 0; x < w / s; x++) {
      g.fillStyle = (x + y) % 2 ? '#111' : '#fff'; g.fillRect(x * s, y * s, s, s);
    }
  });
}

// ---------------- MUROS ----------------
export function wallTexture(theme) {
  return tex('wall-' + theme, 256, 64, (g, w, h) => {
    const rnd = mulberry32(theme.length * 5);
    if (theme === 'tropical' || theme === 'island') {
      noise(g, w, h, '#b7834a', 0.25, 3000, 12, 2);
      g.fillStyle = 'rgba(70,40,10,0.6)';
      for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 3, h);
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 6);
    } else if (theme === 'urban') {
      for (let x = 0; x < w; x += 64) {
        g.fillStyle = '#e8e8ea'; g.fillRect(x, 0, 32, h);
        g.fillStyle = '#ff2a6d'; g.fillRect(x + 32, 0, 32, h);
      }
      g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(0, h - 10, w, 10);
    } else if (theme === 'metro') {
      g.fillStyle = '#1a1830'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#3ee0ff'; g.fillRect(0, 6, w, 5);
      g.fillStyle = '#ff2a6d'; g.fillRect(0, h - 14, w, 4);
      for (let x = 0; x < w; x += 32) { g.fillStyle = '#2c2a48'; g.fillRect(x, 14, 2, h - 30); }
    } else if (theme === 'forest') {
      // troncos empilhados
      for (let y = 0; y < h; y += 16) {
        g.fillStyle = y % 32 ? '#7a4f2a' : '#6b4423'; g.fillRect(0, y, w, 16);
        g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, y + 14, w, 2);
      }
      noise(g, w, h, null, 0.3, 2500, 4, 2);
      for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(60,140,40,0.6)'; g.beginPath(); g.arc(rnd() * w, rnd() * h * 0.4, 3 + rnd() * 6, 0, 7); g.fill(); }
    } else if (theme === 'desert') {
      noise(g, w, h, '#c98b55', 0.3, 3000, 6, 3);
      g.strokeStyle = 'rgba(90,50,20,0.45)'; g.lineWidth = 2;
      for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? 0 : 20; x < w; x += 40) g.strokeRect(x, y, 40, 16);
      g.fillStyle = '#fff4dc'; g.fillRect(0, 0, w, 5);
    } else if (theme === 'ice') {
      const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, '#e8f8ff'); grd.addColorStop(1, '#7ab8e0');
      g.fillStyle = grd; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 32) g.strokeRect(x, 0, 32, h);
      noise(g, w, h, null, 0.2, 1500, 8, 2);
    } else {
      noise(g, w, h, '#2e2422', 0.3, 4000, 13, 3);
      g.fillStyle = '#ff6a00'; g.fillRect(0, 0, w, 4);
    }
  });
}

export function windowsTexture(seed = 1, night = true) {
  return tex('win-' + seed + night, 128, 256, (g, w, h) => {
    const rnd = mulberry32(seed * 77);
    g.fillStyle = night ? '#141826' : '#8aa0b8'; g.fillRect(0, 0, w, h);
    const cols = 4, rows = 8;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const lit = rnd() < 0.55;
      const hue = rnd() < 0.7 ? '255,214,140' : rnd() < 0.5 ? '140,220,255' : '255,120,200';
      g.fillStyle = night ? (lit ? `rgba(${hue},${0.7 + rnd() * 0.3})` : 'rgba(40,50,70,1)') : (lit ? '#cfe6ff' : '#5a7088');
      g.fillRect(x * (w / cols) + 6, y * (h / rows) + 6, w / cols - 12, h / rows - 12);
    }
  });
}

export function emissiveWindows(seed = 1) {
  return tex('winE-' + seed, 128, 256, (g, w, h) => {
    const rnd = mulberry32(seed * 77);
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    const cols = 4, rows = 8;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const lit = rnd() < 0.55;
      const hue = rnd() < 0.7 ? '255,200,120' : rnd() < 0.5 ? '120,210,255' : '255,100,190';
      rnd(); rnd();
      if (lit) { g.fillStyle = `rgba(${hue},1)`; g.fillRect(x * (w / cols) + 6, y * (h / rows) + 6, w / cols - 12, h / rows - 12); }
    }
  });
}

// prédios futuristas: faixas de néon horizontais
export function futureWindows(seed = 1) {
  return tex('fwin-' + seed, 128, 256, (g, w, h) => {
    const rnd = mulberry32(seed * 31);
    g.fillStyle = '#0d0b1c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 8) {
        if (rnd() < 0.5) { g.fillStyle = `rgba(150,200,255,${0.25 + rnd() * 0.5})`; g.fillRect(x + 1, y + 3, 6, 9); }
      }
    }
    const cols = ['#3ee0ff', '#ff2a6d', '#b388ff'];
    g.fillStyle = cols[seed % 3]; g.fillRect(0, 0, w, 3); g.fillRect(0, h / 2, w, 3);
  });
}
export function futureEmissive(seed = 1) {
  return tex('fwinE-' + seed, 128, 256, (g, w, h) => {
    const rnd = mulberry32(seed * 31);
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 8) {
        if (rnd() < 0.5) { const a = 0.25 + rnd() * 0.5; g.fillStyle = `rgba(150,200,255,${a})`; g.fillRect(x + 1, y + 3, 6, 9); }
      }
    }
    const cols = ['#3ee0ff', '#ff2a6d', '#b388ff'];
    g.fillStyle = cols[seed % 3]; g.fillRect(0, 0, w, 3); g.fillRect(0, h / 2, w, 3);
  });
}

export function textTexture(text, { w = 512, h = 128, bg = '#111', fg = '#fff', font = 'bold 72px sans-serif', border = null } = {}) {
  return tex('txt-' + text + bg + fg, w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (border) { g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); }
    g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 4, w - 24);
  }, { repeat: false });
}

// Atlas com todos os letreiros de néon (uma textura e um material para todos)
const NEON_WORDS = ['PAULINHO', 'JULIA', 'NITRO', 'KART CITY', 'PIZZA 24H', 'NEON', 'ARCADE', 'HOTEL', 'CAFÉ', '2099', 'TURBO', 'ROBÔ'];
const NEON_COLS = ['#ff2a6d', '#3ee0ff', '#ffd23f', '#06d6a0', '#b388ff'];
export function neonAtlas() {
  const CW = 256, CH = 64, COLS = 3, ROWS = 6;
  const t = tex('neon-atlas', CW * COLS, CH * ROWS, (g) => {
    for (let i = 0; i < COLS * ROWS; i++) {
      const x = (i % COLS) * CW, y = Math.floor(i / COLS) * CH;
      const word = NEON_WORDS[i % NEON_WORDS.length];
      const fg = NEON_COLS[i % NEON_COLS.length], bd = NEON_COLS[(i * 2 + 1) % NEON_COLS.length];
      g.fillStyle = '#0a0a14'; g.fillRect(x, y, CW, CH);
      g.strokeStyle = bd; g.lineWidth = 4; g.strokeRect(x + 3, y + 3, CW - 6, CH - 6);
      g.fillStyle = fg; g.font = 'bold 36px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(word, x + CW / 2, y + CH / 2 + 2, CW - 20);
    }
  }, { repeat: false });
  return {
    texture: t, count: COLS * ROWS,
    // [u0, v0, u1, v1] (v com origem embaixo, como no WebGL)
    uv: (i) => { const cx = i % COLS, cy = Math.floor(i / COLS); return [cx / COLS, 1 - (cy + 1) / ROWS, (cx + 1) / COLS, 1 - cy / ROWS]; },
  };
}

export function tunnelTexture(style = 'neon') {
  return tex('tunnel-' + style, 256, 128, (g, w, h) => {
    if (style === 'cave') { noise(g, w, h, '#3a2a26', 0.35, 7000, 21, 3); g.strokeStyle = 'rgba(255,90,20,0.5)'; g.lineWidth = 2; const rnd = mulberry32(4); for (let i = 0; i < 12; i++) { g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 40; y += (rnd() - 0.5) * 30; g.lineTo(x, y); } g.stroke(); } return; }
    if (style === 'tree') { g.fillStyle = '#6b4423'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 6) { g.fillStyle = `rgba(0,0,0,${0.1 + (x % 18) / 60})`; g.fillRect(x, 0, 3, h); } noise(g, w, h, null, 0.25, 3000, 22, 2); return; }
    if (style === 'ice') { const grd = g.createLinearGradient(0, 0, w, h); grd.addColorStop(0, '#bfe8ff'); grd.addColorStop(1, '#5aa8d8'); g.fillStyle = grd; g.fillRect(0, 0, w, h); noise(g, w, h, null, 0.25, 3000, 23, 3); return; }
    noise(g, w, h, '#4a4a52', 0.2, 6000, 14, 2);
    g.fillStyle = 'rgba(0,0,0,0.3)';
    for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 2, h);
  });
}

export function itemBoxTexture() {
  return tex('itembox', 128, 128, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, '#ff5fd2'); grd.addColorStop(0.33, '#ffd23f'); grd.addColorStop(0.66, '#3ee0ff'); grd.addColorStop(1, '#8a5cff');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('?', w / 2, h / 2 + 6);
  }, { repeat: false });
}

// mancha escura suave (oclusão de ambiente falsa sob objetos, sombras "blob")
export function softShadowTexture() {
  return tex('softshadow', 64, 64, (g, w) => {
    const grd = g.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2);
    grd.addColorStop(0, 'rgba(0,0,0,0.6)'); grd.addColorStop(0.55, 'rgba(0,0,0,0.3)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(0, 0, w, w);
  }, { repeat: false, srgb: false });
}

// brilho radial (halos de luz, itens, faróis) — usado com mistura aditiva
export function glowTexture() {
  return tex('glow', 64, 64, (g, w) => {
    const grd = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.25, 'rgba(255,255,255,0.55)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, w, w);
  }, { repeat: false });
}

// relevo fino da pintura dos karts (flocos metálicos) e banda de rodagem
export function paintFlakeNormal() {
  const key = 'flakeN';
  if (cache.has(key)) return cache.get(key);
  const hc = makeCanvas(128, 128);
  noise(hc.getContext('2d', { willReadFrequently: true }), 128, 128, '#808080', 0.5, 5000, 77, 1);
  const t = new THREE.CanvasTexture(heightToNormal(hc, 0.6));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  cache.set(key, t);
  return t;
}
