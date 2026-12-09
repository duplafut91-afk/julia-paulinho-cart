// Lógica da pista: amostragem da linha central, consultas espaciais e superfícies.
import * as THREE from 'three';
import { clamp } from '../util.js';

const SAMPLES = 1200;
export const SHOULDER = 7;       // largura da faixa fora da pista (grama/areia) até o muro
export const CHECKPOINTS = 24;

export class Track {
  constructor(def) {
    this.def = def;
    this.halfW = def.width / 2;
    this.wallDist = this.halfW + SHOULDER;
    const pts = def.points.map(([x, z]) => new THREE.Vector3(x, 0, z));
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    const sp = this.curve.getSpacedPoints(SAMPLES);
    const n = SAMPLES;
    this.n = n;
    this.px = new Float32Array(n); this.pz = new Float32Array(n);
    this.tx = new Float32Array(n); this.tz = new Float32Array(n);
    this.cum = new Float32Array(n + 1);
    // Rotaciona para que o índice 0 corresponda a startT
    const off = Math.round((def.startT || 0) * n);
    for (let i = 0; i < n; i++) {
      const p = sp[(i + off) % n];
      this.px[i] = p.x; this.pz[i] = p.z;
    }
    let total = 0;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const dx = this.px[j] - this.px[i], dz = this.pz[j] - this.pz[i];
      this.cum[i] = total;
      total += Math.hypot(dx, dz);
    }
    this.cum[n] = total;
    this.length = total;
    for (let i = 0; i < n; i++) {
      const a = (i - 1 + n) % n, b = (i + 1) % n;
      let dx = this.px[b] - this.px[a], dz = this.pz[b] - this.pz[a];
      const l = Math.hypot(dx, dz) || 1;
      this.tx[i] = dx / l; this.tz[i] = dz / l;
    }
    // curvatura (para a IA): diferença angular entre tangentes a ~8 unidades
    this.curv = new Float32Array(n);
    const k = Math.max(2, Math.round(8 / (total / n)));
    for (let i = 0; i < n; i++) {
      const j = (i + k) % n;
      const cross = this.tx[i] * this.tz[j] - this.tz[i] * this.tx[j];
      const dot = this.tx[i] * this.tx[j] + this.tz[i] * this.tz[j];
      this.curv[i] = Math.atan2(cross, dot);
    }
    this.segLen = total / n;

    this.bridges = (def.bridges || []).map((b) => ({ ...b }));
    this.tunnels = (def.tunnels || []).map((b) => ({ ...b }));
    this.ramps = (def.ramps || []).map((r) => ({ ...r, s0: r.t * total, g0: r.t * total + r.len, g1: r.t * total + r.len + (r.gap || 0) }));
    this.gaps = this.ramps.filter((r) => r.gap > 0);
    // zonas de superfície sobre a pista (gelo, poças, areia…); lat em unidades de meia-largura
    this.zones = (def.zones || []).map((z) => ({ lat0: -1, lat1: 1, ...z }));
    this.offSurface = def.ground || 'grass';
    this.boostPads = (def.boostPads || []).map((b) => {
      const f = this.frameAt(b.t);
      return { ...b, x: f.x + f.rx * b.lat * this.halfW, z: f.z + f.rz * b.lat * this.halfW, tx: f.tx, tz: f.tz };
    });
    this.shortcuts = (def.shortcuts || []).map((s) => this._buildShortcut(s));
  }

  // Quadro de referência em t (0..1): posição, tangente, direita
  frameAt(t, out = {}) {
    t = ((t % 1) + 1) % 1;
    const f = t * this.n;
    const i = Math.floor(f) % this.n;
    const j = (i + 1) % this.n;
    const u = f - Math.floor(f);
    out.x = this.px[i] + (this.px[j] - this.px[i]) * u;
    out.z = this.pz[i] + (this.pz[j] - this.pz[i]) * u;
    let tx = this.tx[i] + (this.tx[j] - this.tx[i]) * u;
    let tz = this.tz[i] + (this.tz[j] - this.tz[i]) * u;
    const l = Math.hypot(tx, tz) || 1;
    tx /= l; tz /= l;
    out.tx = tx; out.tz = tz;
    out.rx = -tz; out.rz = tx; // vetor "direita" (tangente × up)
    out.index = i;
    out.heading = Math.atan2(tx, tz);
    return out;
  }

  indexToT(i) { return this.cum[((i % this.n) + this.n) % this.n] / this.length; }

  // t do ponto da linha central mais próximo de um ponto de controle
  tOfPoint(x, z) {
    let best = 0, bd = Infinity;
    for (let i = 0; i < this.n; i++) {
      const d = (this.px[i] - x) ** 2 + (this.pz[i] - z) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    return this.cum[best] / this.length;
  }

  _buildShortcut(s) {
    if (s.p0 !== undefined) {
      const P = this.def.points;
      s = { ...s, t0: this.tOfPoint(P[s.p0][0], P[s.p0][1]), t1: this.tOfPoint(P[s.p1][0], P[s.p1][1]) };
    }
    const a = this.frameAt(s.t0), b = this.frameAt(s.t1);
    const mid = new THREE.Vector3((a.x + b.x) / 2 + (s.bend?.[0] || 0), 0, (a.z + b.z) / 2 + (s.bend?.[1] || 0));
    const lead = 16;
    const ctrl = [
      new THREE.Vector3(a.x - a.tx * 6, 0, a.z - a.tz * 6),
      new THREE.Vector3(a.x + a.tx * lead, 0, a.z + a.tz * lead),
      mid,
      new THREE.Vector3(b.x - b.tx * lead, 0, b.z - b.tz * lead),
      new THREE.Vector3(b.x + b.tx * 6, 0, b.z + b.tz * 6),
    ];
    const curve = new THREE.CatmullRomCurve3(ctrl, false, 'centripetal');
    const len = curve.getLength();
    const m = Math.max(10, Math.round(len / 2.5));
    const sp = curve.getSpacedPoints(m);
    const px = new Float32Array(m + 1), pz = new Float32Array(m + 1);
    sp.forEach((p, i) => { px[i] = p.x; pz[i] = p.z; });
    return { ...s, px, pz, m: m + 1, halfW: s.width / 2, corridor: s.width / 2 + 2.5, length: len };
  }

  // Projeção de um ponto em uma polilinha (fechada ou aberta)
  _projectPoly(px, pz, n, closed, x, z, out, coarse = 1, hint = -1) {
    let best = 0, bd = Infinity;
    if (hint >= 0 && coarse > 1) {
      // busca local em torno da dica + verificação global grossa
      for (let k = -30; k <= 30; k++) {
        const i = closed ? (hint + k + n) % n : clamp(hint + k, 0, n - 1);
        const dx = x - px[i], dz = z - pz[i];
        const d = dx * dx + dz * dz;
        if (d < bd) { bd = d; best = i; }
      }
    }
    if (hint < 0 || bd > 900) {
      for (let i = 0; i < n; i += coarse) {
        const dx = x - px[i], dz = z - pz[i];
        const d = dx * dx + dz * dz;
        if (d < bd) { bd = d; best = i; }
      }
      if (coarse > 1) {
        const c0 = best;
        for (let k = -coarse; k <= coarse; k++) {
          const i = closed ? (c0 + k + n) % n : clamp(c0 + k, 0, n - 1);
          const dx = x - px[i], dz = z - pz[i];
          const d = dx * dx + dz * dz;
          if (d < bd) { bd = d; best = i; }
        }
      }
    }
    // refina nos dois segmentos adjacentes
    let rBest = Infinity;
    const segs = [best - 1, best];
    for (let si of segs) {
      let a, b;
      if (closed) { a = (si + n) % n; b = (a + 1) % n; }
      else { a = si; b = si + 1; if (a < 0 || b >= n) continue; }
      const ax = px[a], az = pz[a];
      const ex = px[b] - ax, ez = pz[b] - az;
      const l2 = ex * ex + ez * ez || 1e-6;
      const u = clamp(((x - ax) * ex + (z - az) * ez) / l2, 0, 1);
      const cx = ax + ex * u, cz = az + ez * u;
      const dx = x - cx, dz = z - cz;
      const d = dx * dx + dz * dz;
      if (d < rBest) {
        rBest = d;
        const l = Math.sqrt(l2);
        const tx = ex / l, tz = ez / l;
        out.index = a; out.u = u; out.cx = cx; out.cz = cz; out.segTx = tx; out.segTz = tz;
        out.lateral = dx * -tz + dz * tx; // projeção no vetor direita
      }
    }
    out.dist = Math.sqrt(rBest);
    return out;
  }

  // Consulta completa: progresso, lateral, superfície, altura do chão, muro, etc.
  contact(x, z, out = {}, hint = -1) {
    const q = this._projectPoly(this.px, this.pz, this.n, true, x, z, out, 4, hint);
    const s = this.cum[q.index] + q.u * (this.cum[q.index + 1] - this.cum[q.index]);
    out.s = s;
    out.t = s / this.length;
    out.tangentX = this.tx[q.index]; out.tangentZ = this.tz[q.index];
    out.cp = Math.floor(out.t * CHECKPOINTS) % CHECKPOINTS;

    // atalhos
    out.sc = null; out.scDist = Infinity;
    for (const sc of this.shortcuts) {
      const tmp = this._scTmp || (this._scTmp = {});
      this._projectPoly(sc.px, sc.pz, sc.m, false, x, z, tmp);
      if (tmp.dist < out.scDist) {
        out.scDist = tmp.dist; out.sc = sc;
        out.scCx = tmp.cx; out.scCz = tmp.cz; out.scLat = tmp.lateral; out.scIndex = tmp.index;
      }
    }
    const onMain = q.dist <= this.halfW;
    const onSc = out.sc && out.scDist <= out.sc.halfW;
    const inScCorridor = out.sc && out.scDist <= out.sc.corridor;
    let surface = onMain ? 'road' : onSc ? out.sc.surface : this.offSurface;
    if (!onSc || onMain) {
      const latN = q.lateral / this.halfW;
      for (const z of this.zones) {
        if (this.inRange(out.t, z.t0, z.t1) && latN >= z.lat0 && latN <= z.lat1) { surface = z.surface; break; }
      }
    }
    out.surface = surface;
    out.onMain = onMain;
    out.onRoad = onMain || (onSc && out.sc.surface === 'road');

    // altura do chão
    let ground = 0;
    out.hazard = null;
    out.onRamp = false; out.inGap = false;
    if (onMain) {
      for (const r of this.ramps) {
        let ds = s - r.s0;
        if (ds < -this.length / 2) ds += this.length;
        if (ds >= 0 && ds <= r.len) { ground = (ds / r.len) * r.height; out.onRamp = r; break; }
      }
    }
    // vão depois de uma rampa de salto: não há chão em toda a largura
    if (q.dist < this.wallDist + 1 && !inScCorridor) {
      for (const r of this.gaps) {
        let ds = s - r.g0;
        if (ds < -this.length / 2) ds += this.length;
        if (ds > 0 && ds < r.g1 - r.g0) { ground = -40; out.hazard = r.hazard || 'void'; out.inGap = true; break; }
      }
    }
    // atalho em ponte (ex.: ponte de pedra sobre lava): sair dela = cair
    if (out.sc && out.sc.bridge && q.dist > this.wallDist - 2 && out.scDist > out.sc.halfW + 0.5 && out.scDist < out.sc.corridor + 30) {
      ground = -40; out.hazard = out.sc.bridge;
    }
    if (!onMain && !inScCorridor) {
      for (const b of this.bridges) {
        if (this.inRange(out.t, b.t0, b.t1) && q.dist > this.halfW + 0.6) { ground = -40; out.hazard = b.hazard; }
      }
    }
    out.ground = ground;

    // muros: empurra de volta para o corredor mais próximo
    out.wallExcess = 0;
    const mainEx = q.dist - this.wallDist;
    const scEx = out.sc ? out.scDist - out.sc.corridor : Infinity;
    if (mainEx > 0 && scEx > 0) {
      if (mainEx <= scEx) {
        out.wallExcess = mainEx;
        const inv = 1 / (q.dist || 1);
        out.wallNx = -(x - q.cx) * inv; out.wallNz = -(z - q.cz) * inv;
      } else {
        out.wallExcess = scEx;
        const inv = 1 / (out.scDist || 1);
        out.wallNx = -(x - out.scCx) * inv; out.wallNz = -(z - out.scCz) * inv;
      }
    }

    // pads de turbo
    out.boostPad = false;
    if (onMain) {
      for (const p of this.boostPads) {
        const dx = x - p.x, dz = z - p.z;
        const along = dx * p.tx + dz * p.tz;
        const lat = dx * -p.tz + dz * p.tx;
        if (Math.abs(along) < 3.5 && Math.abs(lat) < 3.2) { out.boostPad = true; break; }
      }
    }
    return out;
  }

  inRange(t, t0, t1) {
    if (t0 <= t1) return t >= t0 && t <= t1;
    return t >= t0 || t <= t1;
  }
  isBridge(t) { return this.bridges.some((b) => this.inRange(t, b.t0, b.t1)); }
  isTunnel(t) { return this.tunnels.some((b) => this.inRange(t, b.t0, b.t1)); }
  // trecho sem chão (vão do salto), com margem em metros
  isGap(t, margin = 0) {
    const s = t * this.length;
    return this.gaps.some((r) => { let ds = s - r.g0; if (ds < -this.length / 2) ds += this.length; return ds > -margin && ds < r.g1 - r.g0 + margin; });
  }
  // rampa de salto logo à frente (para a IA e o "impulso" de rampa)
  gapRampAhead(t, dist) {
    const s = t * this.length;
    for (const r of this.gaps) { let ds = r.s0 - s; if (ds < -this.length / 2) ds += this.length; if (ds > -r.len && ds < dist) return r; }
    return null;
  }
  // t seguro para reaparecer (nunca dentro/perto de um vão)
  safeRespawnT(t) {
    const s = t * this.length;
    for (const r of this.gaps) {
      let ds = s - r.s0; if (ds < -this.length / 2) ds += this.length;
      if (ds > -12 && ds < r.len + r.gap + 3) return (((r.s0 - 26) / this.length) % 1 + 1) % 1;
    }
    return t;
  }
  zoneAt(t, surface) { return this.zones.find((z) => z.surface === surface && this.inRange(t, z.t0, z.t1)); }

  // distância (aprox.) até a malha viária mais próxima (para posicionar cenário)
  distanceToRoads(x, z) {
    const tmp = {};
    this._projectPoly(this.px, this.pz, this.n, true, x, z, tmp, 4);
    let d = tmp.dist - this.halfW;
    for (const sc of this.shortcuts) {
      const t2 = {};
      this._projectPoly(sc.px, sc.pz, sc.m, false, x, z, t2);
      d = Math.min(d, t2.dist - sc.halfW);
    }
    return d;
  }

  // Posições do grid de largada (atrás da linha)
  gridSlot(i) {
    const row = Math.floor(i / 2), col = i % 2;
    const back = 8 + row * 7.5;
    const t = 1 - back / this.length;
    const f = this.frameAt(t);
    const lat = (col === 0 ? -0.38 : 0.38) * this.halfW + (col === 0 ? 0 : 0);
    const stagger = col === 1 ? 3 : 0;
    const f2 = this.frameAt(t - stagger / this.length);
    return { x: f2.x + f2.rx * lat, z: f2.z + f2.rz * lat, heading: f.heading, t };
  }

  bounds() {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < this.n; i++) {
      minX = Math.min(minX, this.px[i]); maxX = Math.max(maxX, this.px[i]);
      minZ = Math.min(minZ, this.pz[i]); maxZ = Math.max(maxZ, this.pz[i]);
    }
    return { minX, maxX, minZ, maxZ };
  }
}
