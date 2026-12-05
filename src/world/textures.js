// Texturas procedurais geradas em canvas (nenhum arquivo de imagem necessário)
import * as THREE from 'three';
import { makeCanvas, mulberry32 } from '../util.js';

const cache = new Map();
let maxAniso = 4;
export function setMaxAnisotropy(a) { maxAniso = a; }

function tex(key, w, h, draw, { repeat = true, srgb = true } = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  draw(g, w, h);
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
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < count; i++) {
    const v = (rnd() - 0.5) * variance;
    g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
    const s = size * (0.5 + rnd());
    g.fillRect(rnd() * w, rnd() * h, s, s);
  }
}

export function roadTexture(theme) {
  return tex('road-' + theme, 256, 512, (g, w, h) => {
    const base = theme === 'volcano' ? '#3a3433' : theme === 'urban' ? '#2c2d33' : '#6d6a66';
    noise(g, w, h, base, 0.25, 9000, 3, 2);
    // marcas de borda
    const edge = theme === 'volcano' ? '#ff8c3a' : theme === 'urban' ? '#f8f8f8' : '#ffffff';
    g.fillStyle = edge; g.globalAlpha = 0.85;
    g.fillRect(10, 0, 6, h); g.fillRect(w - 16, 0, 6, h);
    // faixa central tracejada
    g.fillStyle = theme === 'urban' ? '#ffd23f' : theme === 'volcano' ? '#ffb070' : '#ffffff';
    g.globalAlpha = 0.8;
    for (let y = 0; y < h; y += 128) g.fillRect(w / 2 - 4, y, 8, 64);
    g.globalAlpha = 1;
    // manchas de pneu
    g.fillStyle = 'rgba(0,0,0,0.12)';
    g.fillRect(w * 0.3, 0, 14, h); g.fillRect(w * 0.66, 0, 14, h);
  });
}

export function curbTexture(theme) {
  return tex('curb-' + theme, 64, 128, (g, w, h) => {
    const a = theme === 'volcano' ? '#ff6a00' : theme === 'urban' ? '#ff2a6d' : '#e63946';
    const b = theme === 'volcano' ? '#222' : '#ffffff';
    g.fillStyle = a; g.fillRect(0, 0, w, h / 2);
    g.fillStyle = b; g.fillRect(0, h / 2, w, h / 2);
  });
}

export function groundTexture(kind) {
  return tex('ground-' + kind, 512, 512, (g, w, h) => {
    const rnd = mulberry32(kind.length * 31);
    if (kind === 'grass') {
      noise(g, w, h, '#5fb442', 0.22, 30000, 5, 2);
      for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(40,110,30,${0.15 + rnd() * 0.2})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 10 + rnd() * 30, 0, 7); g.fill(); }
    } else if (kind === 'sand') {
      noise(g, w, h, '#ecd59a', 0.18, 30000, 6, 2);
      for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(200,170,100,${0.1 + rnd() * 0.15})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 10 + rnd() * 40, 0, 7); g.fill(); }
    } else if (kind === 'dirt') {
      noise(g, w, h, '#a87a4a', 0.25, 25000, 7, 3);
    } else if (kind === 'rock') {
      noise(g, w, h, '#4a3b36', 0.3, 30000, 8, 3);
      g.strokeStyle = 'rgba(255,90,20,0.35)'; g.lineWidth = 2;
      for (let i = 0; i < 25; i++) {
        g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y);
        for (let k = 0; k < 6; k++) { x += (rnd() - 0.5) * 50; y += (rnd() - 0.5) * 50; g.lineTo(x, y); }
        g.stroke();
      }
    } else if (kind === 'concrete') {
      noise(g, w, h, '#55565e', 0.18, 20000, 9, 2);
      g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 3;
      for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); }
    } else if (kind === 'asphaltCity') {
      noise(g, w, h, '#26262e', 0.2, 20000, 10, 2);
    }
  });
}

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

export function rampTexture() {
  return tex('ramp', 128, 128, (g, w, h) => {
    g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#222';
    for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 16 + 64, h); g.lineTo(i * 32 + 64, h); g.fill(); }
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

export function wallTexture(theme) {
  return tex('wall-' + theme, 256, 64, (g, w, h) => {
    if (theme === 'tropical') {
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

export function textTexture(text, { w = 512, h = 128, bg = '#111', fg = '#fff', font = 'bold 72px sans-serif', border = null } = {}) {
  return tex('txt-' + text + bg + fg, w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (border) { g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); }
    g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 4);
  }, { repeat: false });
}

// Atlas com todos os letreiros de néon (uma textura e um material para todos)
const NEON_WORDS = ['JULIA', 'PAULINHO', 'NITRO', 'KART CITY', 'PIZZA 24H', 'NEON', 'ARCADE', 'HOTEL', 'CAFÉ'];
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

export function tunnelTexture() {
  return tex('tunnel', 256, 128, (g, w, h) => {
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
