// Perigos dinâmicos: caranguejos, trânsito (e carros voadores), gêiseres, troncos/bolas de neve/arbustos
// rolando, cogumelos saltitantes, tempestade de areia, bombas do vulcão e portões de laser.
import * as THREE from 'three';
import { KART_RADIUS } from '../game/kart.js';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.1, ...o });

function crabMesh() {
  const g = new THREE.Group();
  const red = std(0xe2442f);
  const body = new THREE.Mesh(new THREE.SphereGeometry(1.2, 14, 10), red);
  body.scale.set(1.3, 0.6, 1); body.position.y = 0.9; body.castShadow = true; g.add(body);
  const legs = [];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 1.3, 5), red);
      leg.position.set(s * 1.3, 0.5, -0.5 + i * 0.5); leg.rotation.z = s * 0.9; leg.castShadow = true;
      g.add(leg); legs.push(leg);
    }
    const claw = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), red);
    claw.position.set(s * 1.1, 1.1, 1.2); claw.scale.set(1, 0.7, 1.3); claw.castShadow = true; g.add(claw);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), std(0xffffff));
    eye.position.set(s * 0.35, 1.6, 0.7); g.add(eye);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), std(0x000000));
    pupil.position.set(s * 0.35, 1.62, 0.86); g.add(pupil);
  }
  g.scale.setScalar(1.15);
  g.userData.legs = legs;
  return g;
}

function carMesh(color, bus = false, hover = false) {
  const g = new THREE.Group();
  if (hover) {
    const paint = std(color, { metalness: 0.7, roughness: 0.2 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(1.3, 3.2, 4, 10).rotateX(Math.PI / 2), paint);
    body.scale.set(1, 0.55, 1); body.position.y = 1.6; body.castShadow = true; g.add(body);
    const cab = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(0x223344, { metalness: 0.8, roughness: 0.05 }));
    cab.position.set(0, 2.1, -0.3); g.add(cab);
    const jet = new THREE.Mesh(new THREE.CircleGeometry(1.4, 16), new THREE.MeshBasicMaterial({ color: 0x3ee0ff, transparent: true, opacity: 0.8 }));
    jet.rotation.x = Math.PI / 2; jet.position.y = 0.55; g.add(jet);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.2, 0.1), new THREE.MeshBasicMaterial({ color: 0xff2a6d })); tl.position.set(0, 1.6, -2.95); g.add(tl);
    g.userData.len = 5.6; g.userData.wid = 2.6; g.userData.hover = true;
    return g;
  }
  const paint = std(color, { metalness: 0.4, roughness: 0.35 });
  const L = bus ? 10 : 5.2, W = bus ? 3 : 2.4, H = bus ? 3.4 : 1.4;
  const body = new THREE.Mesh(new THREE.BoxGeometry(W, H, L), paint);
  body.position.y = H / 2 + 0.5; body.castShadow = true; g.add(body);
  if (!bus) {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(W * 0.85, 1, L * 0.5), std(0x223344, { metalness: 0.6, roughness: 0.15 }));
    cab.position.set(0, H + 1, -0.2); cab.castShadow = true; g.add(cab);
  } else {
    const win = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.9, L * 0.85), std(0x223344, { metalness: 0.6, roughness: 0.15 }));
    win.position.set(0, H * 0.75 + 0.5, 0); g.add(win);
  }
  const lightF = new THREE.MeshBasicMaterial({ color: 0xfff6c0 });
  const lightB = new THREE.MeshBasicMaterial({ color: 0xff2020 });
  for (const s of [-1, 1]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.1), lightF); hl.position.set(s * W * 0.32, 1.1, L / 2 + 0.02); g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.1), lightB); tl.position.set(s * W * 0.32, 1.1, -L / 2 - 0.02); g.add(tl);
    for (const z of [L * 0.33, -L * 0.33]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 12), std(0x111111));
      w.rotation.z = Math.PI / 2; w.position.set(s * W / 2, 0.5, z); g.add(w);
    }
  }
  g.userData.len = L; g.userData.wid = W;
  return g;
}

function geyserMesh() {
  const g = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.7, 8, 18), std(0x2b1f1d, { roughness: 0.9 }));
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.2; rim.castShadow = true; g.add(rim);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(2.3, 18), new THREE.MeshBasicMaterial({ color: 0xff6a00 }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = 0.15; g.add(pool);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.2, 14, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xff8a1a, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
  col.position.y = 7; col.visible = false; g.add(col);
  const warn = new THREE.Mesh(new THREE.RingGeometry(3.2, 3.8, 24), new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
  warn.rotation.x = -Math.PI / 2; warn.position.y = 0.1; warn.visible = false; g.add(warn);
  g.userData = { pool, col, warn };
  return g;
}

export class Hazards {
  constructor(scene, track, fx, race) {
    this.scene = scene; this.track = track; this.fx = fx; this.race = race;
    this.group = new THREE.Group(); scene.add(this.group);
    this.list = [];
    const colors = [0xffd23f, 0x4cc9f0, 0x06d6a0, 0xff8c42, 0xffffff];
    let ci = 0;
    for (const h of track.def.hazards || []) {
      if (h.type === 'crab') this.list.push(this._crab(h));
      else if (h.type === 'traffic') this.list.push(this._traffic(h, colors[ci++ % colors.length], ci % 3 === 0));
      else if (h.type === 'geyser') this.list.push(this._geyser(h));
      else if (h.type === 'roller') this.list.push(this._roller(h));
      else if (h.type === 'mushroom') this.list.push(this._mushroom(h));
      else if (h.type === 'sandstorm') this.list.push(this.storm = this._sandstorm(h));
      else if (h.type === 'lavaBomb') this.list.push(this._lavaBomb(h));
      else if (h.type === 'laser') this.list.push(this._laser(h));
    }
  }

  // aplica um golpe e avisa a corrida (som, vibração, mensagem)
  _hit(k, kind, what) {
    const r = k.hit(kind);
    if (r === 'hit') this.race.onItemEvent('hazardHit', { kart: k, what });
    else if (r === 'blocked') this.race.onItemEvent('blocked', { kart: k });
    return r;
  }

  // intensidade da tempestade de areia para um kart (0..1): usada na neblina de cada vista
  stormAt(k) { return this.storm ? this.storm.intensity(k) : 0; }

  dispose() { this.scene.remove(this.group); }

  update(dt, karts, time) { for (const h of this.list) h.update(dt, karts, time); }

  _crab(h) {
    const tr = this.track;
    const f = tr.frameAt(h.t);
    const mesh = crabMesh();
    this.group.add(mesh);
    const phase = Math.random() * 6;
    const self = {
      x: f.x, z: f.z, r: 1.7,
      dangerAt: () => ({ x: self.x, z: self.z, r: 1.7 }),
      update: (dt, karts, time) => {
        const lat = Math.sin(time * 0.45 + phase) * 0.78 * tr.halfW;
        self.x = f.x + f.rx * lat; self.z = f.z + f.rz * lat;
        mesh.position.set(self.x, 0, self.z);
        mesh.rotation.y = f.heading + Math.PI / 2 * (Math.cos(time * 0.45 + phase) > 0 ? 0 : 0);
        mesh.userData.legs.forEach((l, i) => { l.rotation.x = Math.sin(time * 14 + i) * 0.4; });
        for (const k of karts) {
          if (k.respawnT > 0) continue;
          const dx = k.x - self.x, dz = k.z - self.z;
          const d = Math.hypot(dx, dz);
          if (d < self.r + KART_RADIUS && k.y < 2) {
            const nx = dx / (d || 1), nz = dz / (d || 1);
            k.x = self.x + nx * (self.r + KART_RADIUS); k.z = self.z + nz * (self.r + KART_RADIUS);
            const r = k.hit('spin');
            if (r === 'hit') this.race.onItemEvent('hazardHit', { kart: k, what: 'crab' });
            else if (r === 'blocked') this.race.onItemEvent('blocked', { kart: k });
          }
        }
      },
    };
    return self;
  }

  _traffic(h, color, bus) {
    const tr = this.track;
    const mesh = carMesh(color, bus && !h.hover, !!h.hover);
    this.group.add(mesh);
    const len = mesh.userData.len;
    const f = {};
    const self = {
      t: h.t, x: 0, z: 0, heading: 0,
      dangerAt: () => ({ x: self.x, z: self.z, r: len / 2 }),
      update: (dt, karts) => {
        self.t = (self.t + (h.speed * dt) / tr.length) % 1;
        tr.frameAt(self.t, f);
        self.x = f.x + f.rx * h.lane * tr.halfW; self.z = f.z + f.rz * h.lane * tr.halfW;
        self.heading = f.heading;
        mesh.position.set(self.x, h.hover ? 0.4 + Math.sin(self.t * 400) * 0.25 : 0, self.z); mesh.rotation.y = f.heading;
        // colisão: dois círculos ao longo do comprimento
        for (const k of karts) {
          if (k.respawnT > 0 || k.y > 4) continue;
          for (const off of [-len * 0.28, len * 0.28]) {
            const cx = self.x + f.tx * off, cz = self.z + f.tz * off;
            const dx = k.x - cx, dz = k.z - cz;
            const d = Math.hypot(dx, dz);
            const min = 1.7 + KART_RADIUS;
            if (d < min) {
              const nx = dx / (d || 1), nz = dz / (d || 1);
              k.x = cx + nx * min; k.z = cz + nz * min;
              const rel = Math.abs(k.speed - h.speed);
              k.extX += nx * 12; k.extZ += nz * 12;
              if (k.hyperT > 0) break;
              k.speed *= 0.5;
              if (rel > 14) {
                const r = k.hit('spin');
                if (r === 'hit') this.race.onItemEvent('hazardHit', { kart: k, what: 'car' });
              } else this.race.onItemEvent('bump', { kart: k, impact: rel });
              break;
            }
          }
        }
      },
    };
    return self;
  }

  _geyser(h) {
    const tr = this.track;
    const f = tr.frameAt(h.t);
    const mesh = geyserMesh();
    const x = f.x + f.rx * (h.lat || 0) * tr.halfW, z = f.z + f.rz * (h.lat || 0) * tr.halfW;
    mesh.position.set(x, 0, z);
    this.group.add(mesh);
    const offset = Math.random() * 7;
    let wasErupting = false;
    const self = {
      x, z, r: 3.4, state: 'idle',
      dangerAt: () => (self.state !== 'idle' ? { x, z, r: 3.6 } : null),
      update: (dt, karts, time) => {
        const p = (time + offset) % 7;
        const u = mesh.userData;
        self.state = p < 4.2 ? 'idle' : p < 5.4 ? 'warn' : 'erupt';
        u.warn.visible = self.state === 'warn';
        if (u.warn.visible) u.warn.material.opacity = 0.4 + 0.5 * Math.abs(Math.sin(time * 10));
        u.col.visible = self.state === 'erupt';
        if (self.state === 'erupt') {
          u.col.scale.set(1 + Math.sin(time * 20) * 0.08, Math.min(1, (p - 5.4) * 4), 1 + Math.cos(time * 17) * 0.08);
          u.col.position.y = 7 * u.col.scale.y;
          for (let i = 0; i < 3; i++) this.fx.glow.emit({ x: x + (Math.random() - 0.5) * 2, y: 1 + Math.random() * 12, z: z + (Math.random() - 0.5) * 2, vx: (Math.random() - 0.5) * 6, vy: 8 + Math.random() * 10, vz: (Math.random() - 0.5) * 6, life: 0.7, size: 1.8, size1: 0.3, color: 0xffd080, color1: 0xff2a00, gravity: 20 });
          if (!wasErupting) this.race.onItemEvent('geyser', { x, z });
          for (const k of karts) {
            if (k.respawnT > 0) continue;
            if (Math.hypot(k.x - x, k.z - z) < self.r + 1) {
              const r = k.hit('launch');
              if (r === 'hit') { this.race.onItemEvent('hazardHit', { kart: k, what: 'geyser' }); this.fx.explosion(k.x, k.y, k.z, 0.6); }
            }
          }
        } else if (Math.random() < (self.state === 'warn' ? 0.6 : 0.08)) {
          this.fx.glow.emit({ x: x + (Math.random() - 0.5) * 3, y: 0.3, z: z + (Math.random() - 0.5) * 3, vx: 0, vy: 2 + Math.random() * 3, vz: 0, life: 0.5, size: 0.9, size1: 0.2, color: 0xffa040, color1: 0xff2a00, gravity: 6 });
        }
        wasErupting = self.state === 'erupt';
      },
    };
    return self;
  }

  // Objeto que atravessa a pista rolando (tronco, bola de neve, arbusto seco)
  _roller(h) {
    const tr = this.track;
    const f = tr.frameAt(h.t);
    const kind = h.kind || 'log';
    let mesh, r, len = 0;
    if (kind === 'log') {
      len = 9; r = 1.1;
      mesh = new THREE.Group();
      const bark = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), std(0x6b4423, { roughness: 0.95 }));
      bark.rotation.z = Math.PI / 2; bark.castShadow = true; mesh.add(bark);
      for (const s of [-1, 1]) { const ring = new THREE.Mesh(new THREE.CircleGeometry(r * 0.95, 12), std(0xd8b07a)); ring.position.x = s * (len / 2 + 0.01); ring.rotation.y = s * Math.PI / 2; mesh.add(ring); }
      mesh.userData.spin = bark;
    } else if (kind === 'snowball') {
      r = 2.6;
      mesh = new THREE.Group();
      const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), std(0xf4f8ff, { roughness: 0.8, flatShading: true }));
      ball.castShadow = true; mesh.add(ball); mesh.userData.spin = ball;
    } else {
      r = 1.4;
      mesh = new THREE.Group();
      const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), new THREE.MeshStandardMaterial({ color: 0xa8824a, wireframe: true }));
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(r * 0.7, 0), std(0x8a6a3a, { flatShading: true }));
      ball.add(core); ball.castShadow = true; mesh.add(ball); mesh.userData.spin = ball;
    }
    // sombra (aviso de onde ele vai passar)
    const sh = new THREE.Mesh(new THREE.CircleGeometry(1, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false }));
    sh.scale.set(len ? len / 2 : r, 1, r); this.group.add(sh);
    this.group.add(mesh);
    const span = tr.wallDist + 10;
    const period = h.period || 6;
    const offset = Math.random() * period;
    let lastCycle = -1;
    const self = {
      x: f.x, z: f.z, r, active: false,
      dangerAt: () => (self.active ? { x: self.x, z: self.z, r: (len ? len / 2 : r) + 0.5 } : null),
      update: (dt, karts, time) => {
        const tt = (time + offset) / period;
        const cycle = Math.floor(tt);
        const p = tt - cycle;
        const dir = cycle % 2 ? 1 : -1;
        const moving = p < 0.62;
        const u = moving ? p / 0.62 : 1;
        const lat = dir * (-span + 2 * span * u);
        self.x = f.x + f.rx * lat; self.z = f.z + f.rz * lat;
        self.active = moving && Math.abs(lat) < tr.wallDist + 2;
        const bounce = kind === 'tumbleweed' ? Math.abs(Math.sin(time * 6)) * 1.6 : 0;
        mesh.visible = moving; sh.visible = moving;
        mesh.position.set(self.x, r + bounce, self.z);
        mesh.rotation.y = f.heading;
        const roll = (time * (2 * span / (0.62 * period)) / r) * dir;
        if (kind === 'log') mesh.userData.spin.rotation.x = roll; else mesh.userData.spin.rotation.z = -roll;
        sh.position.set(self.x, 0.07, self.z); sh.rotation.y = f.heading;
        if (moving && cycle !== lastCycle) { lastCycle = cycle; this.race.onItemEvent('roller', { x: self.x, z: self.z, kind }); }
        if (moving && kind === 'snowball' && Math.random() < 0.5) this.fx.dust(self.x, 0.2, self.z, 0xffffff, 1, 1.6);
        if (moving && kind === 'log' && Math.random() < 0.2) this.fx.dust(self.x, 0.2, self.z, 0x8a6a3a, 1, 1);
        if (!self.active) return;
        for (const k of karts) {
          if (k.respawnT > 0 || k.y > (kind === 'tumbleweed' ? 3.5 : 2.4) + bounce) continue;
          // colisão: tronco = vários círculos ao longo do eixo (paralelo à pista)
          let hitIt = false, nx = 0, nz = 0;
          const segs = len ? [-len * 0.35, 0, len * 0.35] : [0];
          for (const off of segs) {
            const cx = self.x + f.tx * off, cz = self.z + f.tz * off;
            const dx = k.x - cx, dz = k.z - cz;
            const d = Math.hypot(dx, dz);
            if (d < r + KART_RADIUS) { hitIt = true; nx = dx / (d || 1); nz = dz / (d || 1); k.x = cx + nx * (r + KART_RADIUS); k.z = cz + nz * (r + KART_RADIUS); break; }
          }
          if (!hitIt) continue;
          if (kind === 'tumbleweed') {
            if (!k._twT || time - k._twT > 0.8) { k._twT = time; k.speed *= 0.7; k.extX += f.rx * dir * 6; k.extZ += f.rz * dir * 6; this.race.onItemEvent('bump', { kart: k, impact: 8 }); this.fx.dust(k.x, 0.6, k.z, 0xc8a46a, 8, 1.4); }
          } else {
            k.extX += f.rx * dir * 10; k.extZ += f.rz * dir * 10;
            if (this._hit(k, 'spin', kind) === 'hit' && kind === 'snowball') this.fx.splash(k.x, 1, k.z, 0xffffff, 30);
          }
        }
      },
    };
    return self;
  }

  // Cogumelo saltitante: lança o kart para o alto (vale manobra e turbo na aterrissagem)
  _mushroom(h) {
    const tr = this.track;
    const f = tr.frameAt(h.t);
    const x = f.x + f.rx * (h.lat || 0) * tr.halfW, z = f.z + f.rz * (h.lat || 0) * tr.halfW;
    const g = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.9, 12), std(0xf4ead0));
    stem.position.y = 0.45; g.add(stem);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(2.6, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), std(0xff3d7f, { emissive: 0xff3d7f, emissiveIntensity: 0.25 }));
    cap.scale.y = 0.35; cap.position.y = 0.8; cap.castShadow = true; g.add(cap);
    const dots = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.22, 6, 10), std(0xffffff));
    dots.rotation.x = Math.PI / 2; dots.position.y = 1.4; g.add(dots);
    g.position.set(x, 0, z);
    this.group.add(g);
    let squash = 0;
    const self = {
      x, z, r: 2.6,
      update: (dt, karts, time) => {
        squash = Math.max(0, squash - dt * 3);
        const sy = 1 - Math.sin(squash * Math.PI) * 0.45;
        g.scale.set(1 + (1 - sy) * 0.5, sy * (1 + Math.sin(time * 3) * 0.04), 1 + (1 - sy) * 0.5);
        for (const k of karts) {
          if (k.respawnT > 0 || k.y > 1.2 || !k.grounded) continue;
          if (Math.hypot(k.x - x, k.z - z) < 2.8 + KART_RADIUS * 0.5) {
            k.vy = 14; k.grounded = false; k.airFromRamp = true;
            k.speed = Math.max(k.speed, 22);
            squash = 1;
            k.emit('bounce');
            this.race.onItemEvent('mushroom', { kart: k, x, z });
          }
        }
      },
    };
    return self;
  }

  // Tempestade de areia: vento lateral com rajadas e visibilidade reduzida no trecho
  _sandstorm(h) {
    const tr = this.track;
    const self = {
      gust: 0,
      intensity: (k) => {
        if (!tr.inRange(k.t, h.t0, h.t1)) {
          // entra/sai suavemente
          const d = Math.min(Math.abs(k.t - h.t0), Math.abs(k.t - h.t1)) * tr.length;
          return d < 40 ? (1 - d / 40) * 0.5 : 0;
        }
        return 0.6 + self.gust * 0.4;
      },
      update: (dt, karts, time) => {
        self.gust = Math.max(0, Math.sin(time * 0.7) * 0.6 + Math.sin(time * 2.3) * 0.4);
        for (const k of karts) {
          if (k.respawnT > 0 || !tr.inRange(k.t, h.t0, h.t1)) continue;
          const f = tr.frameAt(k.t, self._f || (self._f = {}));
          const w = (2.2 + self.gust * 5.5) * (k.hyperT > 0 ? 0.2 : 1) / k.stats.weight;
          k.extX += f.rx * w * dt * 3; k.extZ += f.rz * w * dt * 3;
        }
        // grãos de areia voando em volta de cada jogador dentro da tempestade
        for (const p of this.race.humans) {
          const it = self.intensity(p);
          if (it <= 0.05) continue;
          const f = tr.frameAt(p.t, self._f2 || (self._f2 = {}));
          const n = Math.ceil(it * (this.fx.quality === 'low' ? 2 : 5));
          for (let i = 0; i < n; i++) {
            const ox = (Math.random() - 0.5) * 70, oz = (Math.random() - 0.5) * 70;
            this.fx.smoke.emit({ x: p.x + ox - f.rx * 25, y: 0.5 + Math.random() * 6, z: p.z + oz - f.rz * 25, vx: f.rx * (18 + self.gust * 14), vy: Math.random() * 2, vz: f.rz * (18 + self.gust * 14), life: 1.4, size: 3 + Math.random() * 4, size1: 8, color: 0xd8b07a, color1: 0xc89a60, alpha: 0.35 * it, alpha1: 0 });
          }
        }
      },
    };
    return self;
  }

  // Bombas de lava do vulcão: alvo marcado no chão antes do impacto
  _lavaBomb(h) {
    const tr = this.track;
    const top = new THREE.Vector3(0, 80, 0);
    if (tr.def.volcano) top.set(tr.def.volcano.x, 80, tr.def.volcano.z);
    const bombs = [];
    const warnMat = new THREE.MeshBasicMaterial({ color: 0xff3d00, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
    const rockMat = std(0x2a1a14, { emissive: 0xff4a00, emissiveIntensity: 0.9, roughness: 0.9, flatShading: true });
    let next = 1 + Math.random() * h.every;
    const self = {
      dangerAt: () => (bombs.length ? { x: bombs[0].x, z: bombs[0].z, r: 4 } : null),
      update: (dt, karts, time) => {
        next -= dt;
        if (next <= 0 && this.race.running) {
          next = h.every * (0.7 + Math.random() * 0.6);
          // mira perto de um kart que está no trecho (ou um ponto aleatório do trecho)
          const inZone = karts.filter((k) => tr.inRange(k.t, h.t0, h.t1));
          let t;
          if (inZone.length && Math.random() < 0.7) { const k = inZone[Math.floor(Math.random() * inZone.length)]; t = k.t + (k.speed * 1.6) / tr.length; }
          else t = h.t0 + Math.random() * ((h.t1 - h.t0 + 1) % 1);
          const f = tr.frameAt(t);
          const lat = (Math.random() - 0.5) * 1.4 * tr.halfW;
          const x = f.x + f.rx * lat, z = f.z + f.rz * lat;
          const ring = new THREE.Mesh(new THREE.RingGeometry(3.2, 4.2, 24).rotateX(-Math.PI / 2), warnMat.clone());
          ring.position.set(x, 0.12, z); this.group.add(ring);
          const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.3, 0), rockMat);
          this.group.add(rock);
          bombs.push({ x, z, t: 0, dur: 1.7, ring, rock });
          this.race.onItemEvent('lavaLaunch', { x: top.x, z: top.z });
        }
        for (let i = bombs.length - 1; i >= 0; i--) {
          const b = bombs[i];
          b.t += dt;
          const u = Math.min(1, b.t / b.dur);
          b.rock.position.set(top.x + (b.x - top.x) * u, top.y * (1 - u) + Math.sin(u * Math.PI) * 60 + 1, top.z + (b.z - top.z) * u);
          b.rock.rotation.x += dt * 5; b.rock.rotation.y += dt * 4;
          b.ring.material.opacity = 0.3 + 0.5 * Math.abs(Math.sin(time * 12));
          b.ring.scale.setScalar(1.3 - u * 0.3);
          if (Math.random() < 0.6) this.fx.glow.emit({ x: b.rock.position.x, y: b.rock.position.y, z: b.rock.position.z, vx: 0, vy: 0, vz: 0, life: 0.5, size: 2.4, size1: 0.4, color: 0xffc060, color1: 0xff2000 });
          if (u >= 1) {
            this.fx.explosion(b.x, 0, b.z, 1);
            this.race.onItemEvent('explosion', { x: b.x, z: b.z });
            for (const k of karts) if (k.respawnT <= 0 && k.y < 3 && Math.hypot(k.x - b.x, k.z - b.z) < 4.2) this._hit(k, 'launch', 'lava');
            this.group.remove(b.ring, b.rock); b.ring.geometry.dispose(); b.ring.material.dispose();
            bombs.splice(i, 1);
          }
        }
      },
    };
    return self;
  }

  // Portão de laser: alterna metade esquerda / metade direita (pisca antes de ligar)
  _laser(h) {
    const tr = this.track;
    const f = tr.frameAt(h.t);
    const g = new THREE.Group();
    g.position.set(f.x, 0, f.z); g.rotation.y = f.heading;
    const W = tr.wallDist;
    const postM = std(0x22203a, { metalness: 0.7, roughness: 0.3 });
    for (const s of [-1, 0, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4.6, 0.8), postM);
      post.position.set(s * W, 2.3, 0); post.castShadow = true; g.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2a6d }));
      cap.position.set(s * W, 4.8, 0); g.add(cap);
    }
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xff2050, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
    const halves = [-1, 1].map((s) => {
      const hg = new THREE.Group();
      for (const y of [0.7, 1.6, 2.6]) {
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, W, 6), beamMat);
        beam.rotation.z = Math.PI / 2; beam.position.set(s * W / 2, y, 0); hg.add(beam);
        const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, W, 8), new THREE.MeshBasicMaterial({ color: 0xff2050, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }));
        glow.rotation.z = Math.PI / 2; glow.position.set(s * W / 2, y, 0); hg.add(glow);
      }
      g.add(hg);
      return { s, group: hg };
    });
    this.group.add(g);
    const offset = Math.random() * 6;
    const PERIOD = 6.4;
    const self = {
      active: 0,
      dangerAt: () => (self.active ? { x: f.x + f.rx * self.active * W / 2, z: f.z + f.rz * self.active * W / 2, r: W / 2 } : null),
      update: (dt, karts, time) => {
        const p = (time + offset) % PERIOD;
        // 0-0.6 aviso esq · 0.6-2.4 esq ligado · 2.4-3.0 desligado · 3.0-3.6 aviso dir · 3.6-5.4 dir ligado · resto desligado
        let side = 0, warn = 0;
        if (p < 0.6) warn = -1; else if (p < 2.4) side = -1; else if (p >= 3.0 && p < 3.6) warn = 1; else if (p >= 3.6 && p < 5.4) side = 1;
        const was = self.active;
        self.active = side;
        for (const hh of halves) {
          const on = hh.s === side;
          const blink = hh.s === warn && Math.floor(time * 14) % 2 === 0;
          hh.group.visible = on || blink;
          hh.group.children.forEach((b, i) => { b.material.opacity = on ? (i % 2 ? 0.18 : 0.9) : 0.35; });
        }
        if (side && side !== was) this.race.onItemEvent('laserOn', { x: f.x, z: f.z });
        if (!side) return;
        for (const k of karts) {
          if (k.respawnT > 0 || k.y > 3) continue;
          const dx = k.x - f.x, dz = k.z - f.z;
          const along = dx * f.tx + dz * f.tz;
          const lat = dx * f.rx + dz * f.rz;
          if (Math.abs(along) < 1.2 && lat * side > -0.5 && Math.abs(lat) < W) {
            if (this._hit(k, 'zap', 'laser') === 'hit') this.fx.sparks(k.x, k.y + 1, k.z, 0xff2050, 20, 10);
          }
        }
      },
    };
    return self;
  }
}
