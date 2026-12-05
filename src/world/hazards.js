// Perigos dinâmicos: caranguejos (tropical), trânsito (urbano), gêiseres (vulcão)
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

function carMesh(color, bus = false) {
  const g = new THREE.Group();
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
    }
  }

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
    const mesh = carMesh(color, bus);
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
        mesh.position.set(self.x, 0, self.z); mesh.rotation.y = f.heading;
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
}
