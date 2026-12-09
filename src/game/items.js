// Caixas de item, roleta e itens em jogo (projéteis e armadilhas)
import * as THREE from 'three';
import { rollItem, BALANCE, ITEMS } from '../config.js';
import { itemBoxTexture } from '../world/textures.js';
import { clamp, wrapAngle } from '../util.js';
import { KART_RADIUS } from './kart.js';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.2, ...o });

function missileMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.8, 12), std(0xe63946, { metalness: 0.5 }));
  body.rotation.x = Math.PI / 2; g.add(body);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 12), std(0xffffff));
  nose.rotation.x = Math.PI / 2; nose.position.z = 1.3; g.add(nose);
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.5), std(0xffd23f));
    fin.position.z = -0.7; fin.rotation.z = (i * Math.PI) / 2; fin.translateY(0.4); g.add(fin);
  }
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0x00ffff }));
  eye.position.set(0, 0.25, 0.9); g.add(eye);
  g.traverse((o) => { o.castShadow = true; });
  return g;
}
function coconutMesh() {
  const g = new THREE.Group();
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.85, 14, 10), std(0x7a4a24, { roughness: 0.9, metalness: 0 }));
  s.castShadow = true; g.add(s);
  for (let i = 0; i < 3; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 5), std(0x2a1a0a));
    const a = (i / 3) * Math.PI * 2;
    d.position.set(Math.cos(a) * 0.25, 0.78, Math.sin(a) * 0.25); g.add(d);
  }
  return g;
}
function mineMesh() {
  const g = new THREE.Group();
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.8, 14, 10), std(0x3a2a5a, { metalness: 0.6 }));
  s.castShadow = true; g.add(s);
  const spikeMat = std(0x9b5de5, { metalness: 0.5 });
  const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1], [0.7, 0.7, 0], [-0.7, 0.7, 0], [0, 0.7, 0.7], [0, 0.7, -0.7]];
  for (const d of dirs) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 6), spikeMat);
    const v = new THREE.Vector3(...d).normalize();
    c.position.copy(v).multiplyScalar(0.85);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
    g.add(c);
  }
  const light = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2a6d }));
  light.position.y = 0.85; g.add(light);
  g.userData.light = light;
  return g;
}

function freezeShotMesh() {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.7, 0), new THREE.MeshStandardMaterial({ color: 0xbff4ff, emissive: 0x5fd8ff, emissiveIntensity: 0.9, roughness: 0.05, metalness: 0.2, flatShading: true }));
  core.scale.set(0.7, 0.7, 1.8); g.add(core);
  for (let i = 0; i < 3; i++) {
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.9, 5), new THREE.MeshBasicMaterial({ color: 0xe8faff }));
    sp.rotation.z = (i / 3) * Math.PI * 2; sp.translateY(0.6); g.add(sp);
  }
  g.userData.core = core;
  return g;
}
function tornadoMesh() {
  const g = new THREE.Group();
  const cols = [0xcfe8ff, 0x9ad7ff, 0xffffff];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(3.6 - i * 0.6, 0.7 + i * 0.2, 9 - i, 14, 4, true), new THREE.MeshBasicMaterial({ color: cols[i], transparent: true, opacity: 0.32 - i * 0.06, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, wireframe: i === 1 }));
    m.position.y = (9 - i) / 2; g.add(m);
  }
  g.userData.layers = g.children.slice();
  return g;
}
function boltMesh(x0, y0, z0, x1, y1, z1) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0xfff6a0, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
  const glow = new THREE.MeshBasicMaterial({ color: 0x7ab8ff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
  const pts = [];
  const N = 9;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const j = i === 0 || i === N ? 0 : 2.2;
    pts.push(new THREE.Vector3(x0 + (x1 - x0) * u + (Math.random() - 0.5) * j, y0 + (y1 - y0) * u, z0 + (z1 - z0) * u + (Math.random() - 0.5) * j));
  }
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < N; i++) {
    const a = pts[i], b = pts[i + 1];
    const len = a.distanceTo(b);
    const dir = new THREE.Vector3().subVectors(b, a).normalize();
    for (const [m, r] of [[mat, 0.18], [glow, 0.6]]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 5, 1, true), m);
      c.position.copy(a).addScaledVector(dir, len / 2);
      c.quaternion.setFromUnitVectors(up, dir);
      g.add(c);
    }
  }
  g.userData.mats = [mat, glow];
  return g;
}

export class ItemSystem {
  constructor(scene, track, fx, race) {
    this.scene = scene; this.track = track; this.fx = fx; this.race = race;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.boxes = [];
    this.entities = [];
    this.enabled = true;
    const boxGeo = new THREE.BoxGeometry(1.7, 1.7, 1.7);
    const boxMat = new THREE.MeshStandardMaterial({ map: itemBoxTexture(), emissive: 0xffffff, emissiveMap: itemBoxTexture(), emissiveIntensity: 0.45, transparent: true, opacity: 0.88, roughness: 0.2 });
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 });
    // caixas desenhadas com instâncias (2 chamadas de desenho para todas)
    const rows = track.def.itemRows || [];
    const count = Math.max(1, rows.length * 4);
    this.boxInst = new THREE.InstancedMesh(boxGeo, boxMat, count);
    this.coreInst = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.45), coreMat, count);
    this.boxInst.castShadow = true;
    this.boxInst.frustumCulled = false; this.coreInst.frustumCulled = false;
    this.group.add(this.boxInst, this.coreInst);
    for (const t of rows) {
      const f = track.frameAt(t);
      for (const lat of [-0.6, -0.2, 0.2, 0.6]) {
        const g = new THREE.Object3D();
        const m = new THREE.Object3D(); g.add(m);
        const x = f.x + f.rx * lat * track.halfW, z = f.z + f.rz * lat * track.halfW;
        g.position.set(x, 1.4, z);
        this.boxes.push({ x, z, mesh: g, inner: m, respawn: 0, phase: Math.random() * 6 });
      }
    }
    this.boxInst.count = this.coreInst.count = this.boxes.length;
    this._syncBoxes();
  }

  _syncBoxes() {
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    this.boxes.forEach((b, i) => {
      if (!b.mesh.visible) { this.boxInst.setMatrixAt(i, zero); this.coreInst.setMatrixAt(i, zero); return; }
      b.mesh.updateMatrixWorld(true);
      this.boxInst.setMatrixAt(i, b.inner.matrixWorld);
      this.coreInst.setMatrixAt(i, b.mesh.matrixWorld);
    });
    this.boxInst.instanceMatrix.needsUpdate = true;
    this.coreInst.instanceMatrix.needsUpdate = true;
  }

  dispose() { this.scene.remove(this.group); }

  emit(type, data) { this.race.onItemEvent(type, data); }

  groundHazards() {
    return this.entities.filter((e) => e.type === 'coconut' && e.onGround || e.type === 'mine' || e.type === 'tornado');
  }
  isTargeted(k) { return this.entities.some((e) => (e.type === 'missile' || e.type === 'freezeShot') && e.target === k); }

  update(dt, karts, time) {
    // caixas
    for (const b of this.boxes) {
      if (b.respawn > 0) {
        b.respawn -= dt;
        if (b.respawn <= 0) { b.mesh.visible = true; b.mesh.scale.setScalar(0.1); }
        continue;
      }
      if (b.mesh.scale.x < 1) b.mesh.scale.setScalar(Math.min(1, b.mesh.scale.x + dt * 3));
      b.inner.rotation.x += dt * 1.1; b.inner.rotation.y += dt * 1.7;
      b.mesh.position.y = 1.4 + Math.sin(time * 2.5 + b.phase) * 0.25;
      for (const k of karts) {
        if (k.respawnT > 0) continue;
        const dx = k.x - b.x, dz = k.z - b.z;
        if (dx * dx + dz * dz < 2.6 * 2.6 && k.y < 3.5) {
          b.respawn = 3.5; b.mesh.visible = false;
          this.fx.ring(b.x, 1.4, b.z, 0xffd23f, 18, 9);
          this.fx.sparks(b.x, 1.4, b.z, 0xff5fd2, 10, 10);
          if (!k.item && k.rouletteT <= 0 && this.enabled) {
            k.rouletteT = 1.1;
            this.emit('boxPick', { kart: k });
          }
          break;
        }
      }
    }
    if (this.boxes.length) this._syncBoxes();
    // roleta e uso
    const n = karts.length;
    for (const k of karts) {
      if (k.rouletteT > 0) {
        k.rouletteT -= dt;
        if (k.rouletteT <= 0) {
          const frac = n > 1 ? (k.place - 1) / (n - 1) : 0;
          const lightningReady = this.race.time - (this.lastLightning ?? -99) > BALANCE.lightning.cooldown;
          k.item = rollItem(frac, this.race.mode, { lightningReady });
          if (k.item === 'lightning') this.lastLightning = this.race.time; // reserva: evita dois raios seguidos
          k.itemCount = ITEMS[k.item].charges || 1;
          this.emit('itemGet', { kart: k, item: k.item });
        }
      }
      if (k.input.useItem && k.item && k.rouletteT <= 0 && k.respawnT <= 0 && this.race.running) {
        this.use(k, k.input.throwForward);
      }
    }
    // entidades
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const e = this.entities[i];
      e.life -= dt;
      this['_update_' + e.type](e, dt, karts, time);
      if (e.dead || e.life <= 0) {
        if (!e.dead && (e.type === 'missile')) this._explode(e.x, e.y, e.z, 1);
        if (e.type === 'tornado' && !e.dead) this.fx.ring(e.x, 1, e.z, 0xcfe8ff, 20, 8);
        this.group.remove(e.mesh);
        e.mesh.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); });
        this.entities.splice(i, 1);
      }
    }
  }

  use(k, forward) {
    const it = k.item;
    k.itemCount = Math.max(0, (k.itemCount || 1) - 1);
    k.item = k.itemCount > 0 ? it : null;
    const fx = Math.sin(k.heading), fz = Math.cos(k.heading);
    switch (it) {
      case 'superTurbo':
        k.giveBoost(BALANCE.superTurbo.boost, 'super');
        this.emit('superTurbo', { kart: k });
        break;
      case 'speedMult':
        k.speedMultT = BALANCE.speedMult.time;
        this.emit('speedMult', { kart: k });
        break;
      case 'forcefield':
        k.forceT = BALANCE.forcefield.time;
        this.emit('forcefield', { kart: k });
        break;
      case 'lightning': this._lightning(k); break;
      case 'freeze': {
        const target = this._nearestAhead(k, BALANCE.freeze.range);
        const e = { type: 'freezeShot', owner: k, target, x: k.x + fx * 3, y: k.y + 1.2, z: k.z + fz * 3, heading: k.heading, speed: Math.max(75, k.speed + 30), life: 3, mesh: freezeShotMesh(), age: 0, q: { index: k.q.index } };
        this._add(e);
        this.emit('freezeShot', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'tornado': {
        const back = !forward;
        const e = { type: 'tornado', owner: k, x: k.x + fx * (back ? -6 : 6), y: 0, z: k.z + fz * (back ? -6 : 6), dir: back ? -1 : 1, launch: back ? 0 : 1.1, life: BALANCE.tornado.life, mesh: tornadoMesh(), age: 0, q: { index: k.q.index }, phase: Math.random() * 6, hitT: new Map() };
        this._add(e);
        this.emit('tornado', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'teleport': this._teleport(k); break;
      case 'missile': {
        const target = this._targetAhead(k);
        const m = missileMesh();
        const e = { type: 'missile', owner: k, target, x: k.x + fx * 3, y: k.y + 1.2, z: k.z + fz * 3, heading: k.heading, speed: Math.max(58, k.speed + 22), life: 12, mesh: m, age: 0, q: { index: k.q.index } };
        this._add(e);
        this.emit('missile', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'coconut': {
        const m = coconutMesh();
        let e;
        if (forward) {
          e = { type: 'coconut', owner: k, x: k.x + fx * 3, y: k.y + 1.5, z: k.z + fz * 3, vx: fx * (k.speed + 22), vy: 9, vz: fz * (k.speed + 22), onGround: false, life: 50, mesh: m, age: 0 };
        } else {
          e = { type: 'coconut', owner: k, x: k.x - fx * 3.2, y: k.y + 1, z: k.z - fz * 3.2, vx: -fx * 4, vy: 3, vz: -fz * 4, onGround: false, life: 50, mesh: m, age: 0 };
        }
        this._add(e);
        this.emit('throw', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'mine': {
        const m = mineMesh();
        const e = { type: 'mine', owner: k, x: k.x - fx * 3.5, y: k.y + 0.5, z: k.z - fz * 3.5, vy: 2, armT: 0.9, life: BALANCE.mine.life, mesh: m, r: BALANCE.mine.radius, age: 0 };
        this._add(e);
        this.emit('drop', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'nitro':
        k.giveBoost(BALANCE.nitro.boost, 'nitro');
        this.emit('nitro', { kart: k });
        break;
      case 'hyper':
        k.hyperT = BALANCE.hyper.time; k.speed = Math.max(k.speed, k.stats.maxSpeed * 1.2);
        if (k.spinT > 0) k.spinT = 0;
        this.emit('hyper', { kart: k });
        break;
      case 'shield':
        k.shieldT = BALANCE.shield.time;
        this.emit('shield', { kart: k });
        break;
      default: break;
    }
  }

  // karts à frente (por posição), mais próximos primeiro
  _aheadList(k, range) {
    const tr = this.track;
    return this.race.karts.filter((o) => o !== k && !o.finished && o.respawnT <= 0 && o.progress > k.progress && (o.progress - k.progress) * tr.length < range)
      .sort((a, b) => a.progress - b.progress);
  }
  _nearestAhead(k, range) {
    // primeiro quem está à frente na pista; senão, quem estiver mais perto na frente do kart
    const list = this._aheadList(k, range);
    if (list.length) return list[0];
    const fx = Math.sin(k.heading), fz = Math.cos(k.heading);
    let best = null, bd = range;
    for (const o of this.race.karts) {
      if (o === k || o.finished) continue;
      const dx = o.x - k.x, dz = o.z - k.z, along = dx * fx + dz * fz, d = Math.hypot(dx, dz);
      if (along > 0 && d < bd) { bd = d; best = o; }
    }
    return best;
  }

  _lightning(k) {
    const B = BALANCE.lightning;
    let targets = this._aheadList(k, B.range).slice(0, B.maxTargets);
    if (!targets.length) {
      // líder: o raio cai nos mais próximos (de qualquer lado)
      targets = this.race.karts.filter((o) => o !== k && !o.finished && o.respawnT <= 0).sort((a, b) => Math.hypot(a.x - k.x, a.z - k.z) - Math.hypot(b.x - k.x, b.z - k.z)).slice(0, 2);
    }
    this.lastLightning = this.race.time;
    for (const t of targets) {
      const bolt = boltMesh(t.x + (Math.random() - 0.5) * 8, t.y + 60, t.z + (Math.random() - 0.5) * 8, t.x, t.y + 1, t.z);
      this._add({ type: 'bolt', x: t.x, y: 0, z: t.z, life: 0.45, mesh: bolt, age: 0, dead: false, skipPos: true });
      this.fx.ring(t.x, 0.6, t.z, 0x9ad7ff, 24, 12);
      this.fx.sparks(t.x, t.y + 1, t.z, 0xfff6a0, 18, 12);
      this._hitKart(t, 'zap', { owner: k, type: 'lightning' });
    }
    this.emit('lightning', { kart: k, targets });
  }

  _teleport(k) {
    const tr = this.track;
    const B = BALANCE.teleport;
    const fromX = k.x, fromZ = k.z;
    let t = (k.t + B.dist / tr.length) % 1;
    // nunca reaparece dentro de um vão: passa direto para depois dele
    for (let i = 0; i < 20 && tr.isGap(t, 10); i++) t = (t + 6 / tr.length) % 1;
    const f = tr.frameAt(t);
    const lat = Math.max(-0.5, Math.min(0.5, (k.q.lateral || 0) / tr.halfW)) * tr.halfW;
    k.x = f.x + f.rx * lat; k.z = f.z + f.rz * lat;
    k.heading = f.heading; k.lateral = 0; k.yawRate = 0; k.extX = 0; k.extZ = 0;
    k.y = Math.max(k.y, 0.6); k.vy = 2; k.grounded = false;
    k.q.index = f.index;
    k.invulnT = Math.max(k.invulnT, B.invuln);
    k.speed = Math.max(k.speed, k.stats.maxSpeed * 0.8);
    for (const [x, z] of [[fromX, fromZ], [k.x, k.z]]) {
      this.fx.ring(x, 1, z, 0xd16bff, 30, 10);
      for (let i = 0; i < 24; i++) this.fx.glow.emit({ x: x + (Math.random() - 0.5) * 3, y: Math.random() * 4, z: z + (Math.random() - 0.5) * 3, vx: 0, vy: 4 + Math.random() * 6, vz: 0, life: 0.6, size: 1, size1: 0.1, color: 0xf0c8ff, color1: 0x8a2aff });
    }
    this.emit('teleport', { kart: k, fromX, fromZ });
  }

  _add(e) {
    if (!e.skipPos) e.mesh.position.set(e.x, e.y, e.z);
    this.group.add(e.mesh);
    this.entities.push(e);
  }

  _targetAhead(k) {
    const sorted = [...this.race.karts].sort((a, b) => a.place - b.place);
    const idx = sorted.indexOf(k);
    for (let i = idx - 1; i >= 0; i--) if (!sorted[i].finished) return sorted[i];
    return null; // primeiro lugar: segue a pista à frente
  }

  _explode(x, y, z, scale) {
    this.fx.explosion(x, y, z, scale);
    this.emit('explosion', { x, z });
  }

  _hitKart(k, kind, e) {
    const r = k.hit(kind);
    if (r === 'blocked') this.emit('blocked', { kart: k });
    else if (r === 'hit') this.emit('hitKart', { kart: k, kind, by: e.owner, item: e.type });
    return r;
  }

  _update_missile(e, dt, karts) {
    const tr = this.track;
    e.age += dt;
    tr.contact(e.x, e.z, e.q, e.q.index);
    let tx, tz;
    const tgt = e.target && !e.target.finished && e.target.respawnT <= 0 ? e.target : null;
    const dTarget = tgt ? Math.hypot(tgt.x - e.x, tgt.z - e.z) : Infinity;
    if (tgt && dTarget < 28) { tx = tgt.x; tz = tgt.z; }
    else {
      // segue a pista
      const i = (e.q.index + Math.round(14 / tr.segLen)) % tr.n;
      let lat = 0;
      if (tgt) lat = clamp(tgt.q.lateral || 0, -tr.halfW * 0.6, tr.halfW * 0.6);
      tx = tr.px[i] - tr.tz[i] * lat; tz = tr.pz[i] + tr.tx[i] * lat;
    }
    const desired = Math.atan2(tx - e.x, tz - e.z);
    const d = wrapAngle(desired - e.heading);
    e.heading += clamp(d, -7 * dt, 7 * dt);
    e.x += Math.sin(e.heading) * e.speed * dt;
    e.z += Math.cos(e.heading) * e.speed * dt;
    e.y = 1.2 + Math.max(0, e.q.ground || 0);
    e.mesh.position.set(e.x, e.y, e.z);
    e.mesh.rotation.set(0, e.heading, Math.sin(e.age * 10) * 0.3);
    // rastro
    this.fx.glow.emit({ x: e.x - Math.sin(e.heading) * 1.2, y: e.y, z: e.z - Math.cos(e.heading) * 1.2, vx: 0, vy: 0.5, vz: 0, life: 0.3, size: 1.3, size1: 0.2, color: 0xfff0a0, color1: 0xff3d00 });
    if (Math.random() < 0.5) this.fx.dust(e.x, e.y - 0.5, e.z, 0xaaaaaa, 1, 0.7);
    // colisão com karts
    for (const k of karts) {
      if (k === e.owner && e.age < 1) continue;
      if (k.respawnT > 0) continue;
      if (Math.hypot(k.x - e.x, k.z - e.z) < 2.6 && Math.abs(k.y + 1 - e.y) < 3) {
        this._hitKart(k, 'launch', e);
        this._explode(e.x, e.y, e.z, 1);
        e.dead = true; return;
      }
    }
    // colisão com itens no chão
    for (const o of this.entities) {
      if (o === e || o.dead || (o.type !== 'coconut' && o.type !== 'mine')) continue;
      if (Math.hypot(o.x - e.x, o.z - e.z) < 2.2) { o.dead = true; this._explode(e.x, e.y, e.z, 1); e.dead = true; return; }
    }
  }

  _update_coconut(e, dt, karts, time) {
    e.age += dt;
    if (!e.onGround) {
      e.vy -= 30 * dt;
      e.x += e.vx * dt; e.y += e.vy * dt; e.z += e.vz * dt;
      const c = this.track.contact(e.x, e.z, e.q || (e.q = {}), e.q.index ?? -1);
      if (c.wallExcess > 0) { e.x += c.wallNx * c.wallExcess; e.z += c.wallNz * c.wallExcess; e.vx *= -0.3; e.vz *= -0.3; }
      if (e.y <= c.ground + 0.85) {
        if (c.hazard) { this.fx.splash(e.x, -1, e.z, c.hazard === 'lava' ? 0xff6a00 : 0xbfefff, 15); e.dead = true; return; }
        if (Math.abs(e.vy) > 6 && Math.hypot(e.vx, e.vz) > 10) { e.vy = -e.vy * 0.45; e.vx *= 0.7; e.vz *= 0.7; e.y = c.ground + 0.85; this.emit('bounce', { x: e.x, z: e.z }); }
        else { e.onGround = true; e.y = c.ground + 0.85; }
      }
      e.mesh.rotation.x += dt * 10;
    } else {
      e.mesh.rotation.y += dt * 0.5;
    }
    e.mesh.position.set(e.x, e.y, e.z);
    for (const k of karts) {
      if (k === e.owner && e.age < 0.6) continue;
      if (k.respawnT > 0) continue;
      if (Math.hypot(k.x - e.x, k.z - e.z) < KART_RADIUS + 0.85 && Math.abs(k.y - e.y + 0.85) < 2.2) {
        this._hitKart(k, 'spin', e);
        this.fx.sparks(e.x, e.y, e.z, 0xc68642, 14, 10);
        e.dead = true; return;
      }
    }
  }

  _update_bolt(e, dt) {
    const a = Math.max(0, e.life / 0.45);
    for (const m of e.mesh.userData.mats) m.opacity = a * (Math.random() < 0.3 ? 0.4 : 1);
  }

  _update_freezeShot(e, dt, karts, time) {
    const tr = this.track;
    e.age += dt;
    tr.contact(e.x, e.z, e.q, e.q.index);
    const tgt = e.target && !e.target.finished && e.target.respawnT <= 0 ? e.target : null;
    let tx, tz;
    if (tgt && Math.hypot(tgt.x - e.x, tgt.z - e.z) < 40) { tx = tgt.x; tz = tgt.z; }
    else { const i = (e.q.index + Math.round(14 / tr.segLen)) % tr.n; tx = tr.px[i]; tz = tr.pz[i]; }
    const d = wrapAngle(Math.atan2(tx - e.x, tz - e.z) - e.heading);
    e.heading += clamp(d, -9 * dt, 9 * dt);
    e.x += Math.sin(e.heading) * e.speed * dt; e.z += Math.cos(e.heading) * e.speed * dt;
    e.y = 1.2 + Math.max(0, e.q.ground || 0) + Math.sin(e.age * 12) * 0.15;
    e.mesh.position.set(e.x, e.y, e.z);
    e.mesh.rotation.set(0, e.heading, e.age * 8);
    this.fx.glow.emit({ x: e.x, y: e.y, z: e.z, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, vz: (Math.random() - 0.5) * 2, life: 0.4, size: 1.1, size1: 0.1, color: 0xe8faff, color1: 0x5fd8ff });
    for (const k of karts) {
      if (k === e.owner && e.age < 0.6) continue;
      if (k.respawnT > 0) continue;
      if (Math.hypot(k.x - e.x, k.z - e.z) < 2.4 && Math.abs(k.y + 1 - e.y) < 3) {
        this._hitKart(k, 'freeze', e);
        this.fx.splash(e.x, e.y, e.z, 0xe8faff, 30);
        this.emit('freezeHit', { kart: k, x: e.x, z: e.z });
        e.dead = true; return;
      }
    }
  }

  _update_tornado(e, dt, karts, time) {
    const tr = this.track;
    e.age += dt;
    tr.contact(e.x, e.z, e.q, e.q.index);
    // anda pela pista (para frente se lançado, depois devagar), oscilando de um lado para o outro
    const sp = e.launch > 0 ? 42 : BALANCE.tornado.speed;
    if (e.launch > 0) e.launch -= dt;
    const i = (e.q.index + e.dir * Math.round(6 / tr.segLen) + tr.n) % tr.n;
    const wob = Math.sin(time * 0.9 + e.phase) * 0.55 * tr.halfW;
    const tx = tr.px[i] - tr.tz[i] * wob, tz = tr.pz[i] + tr.tx[i] * wob;
    const dx = tx - e.x, dz = tz - e.z, l = Math.hypot(dx, dz) || 1;
    e.x += (dx / l) * sp * dt; e.z += (dz / l) * sp * dt;
    if (e.q.wallExcess > 0) { e.x += e.q.wallNx * e.q.wallExcess; e.z += e.q.wallNz * e.q.wallExcess; }
    const grow = Math.min(1, e.age * 3) * Math.min(1, e.life * 2);
    e.mesh.position.set(e.x, Math.max(0, e.q.ground || 0), e.z);
    e.mesh.scale.set(grow, grow, grow);
    e.mesh.userData.layers.forEach((m, j) => { m.rotation.y += dt * (6 + j * 3) * (j % 2 ? -1 : 1); });
    // detritos girando
    if (Math.random() < 0.7) {
      const a = Math.random() * Math.PI * 2, r = 1 + Math.random() * 3, h = Math.random() * 8;
      this.fx.smoke.emit({ x: e.x + Math.cos(a) * r, y: h, z: e.z + Math.sin(a) * r, vx: -Math.sin(a) * 9, vy: 3 + Math.random() * 3, vz: Math.cos(a) * 9, life: 0.6, size: 1 + Math.random(), size1: 2.5, color: this.race.karts[0] && this.race.karts[0]._dustColor || 0xc8b28a, alpha: 0.5, alpha1: 0, drag: 1 });
    }
    const R = BALANCE.tornado.radius;
    for (const k of karts) {
      if (k.respawnT > 0 || k.y > 6) continue;
      if (k === e.owner && e.age < 1.5) continue;
      const d = Math.hypot(k.x - e.x, k.z - e.z);
      if (d < R + KART_RADIUS * 0.6) {
        const last = e.hitT.get(k) || -9;
        if (time - last > 2.5) { e.hitT.set(k, time); this._hitKart(k, 'tornado', e); }
      } else if (d < R * 2.6) {
        // turbulência: puxa e empurra de lado quem passa perto
        const nx = (e.x - k.x) / d, nz = (e.z - k.z) / d;
        const pull = (1 - d / (R * 2.6)) * 14 * dt;
        k.extX += (nx * 0.4 - nz) * pull * 3; k.extZ += (nz * 0.4 + nx) * pull * 3;
      }
    }
  }

  _update_mine(e, dt, karts, time) {
    e.age += dt;
    if (e.y > 0.75) { e.vy -= 30 * dt; e.y = Math.max(0.75, e.y + e.vy * dt); }
    e.mesh.position.set(e.x, e.y, e.z);
    e.mesh.rotation.y += dt;
    if (e.armT > 0) {
      e.armT -= dt;
      if (e.armT <= 0) this.emit('mineArm', { x: e.x, z: e.z });
      e.mesh.userData.light.visible = true;
      return;
    }
    e.mesh.userData.light.visible = Math.floor(time * 4) % 2 === 0;
    for (const k of karts) {
      if (k.respawnT > 0) continue;
      if (Math.hypot(k.x - e.x, k.z - e.z) < e.r && k.y < 3) {
        this._explode(e.x, e.y, e.z, 1.3);
        this.fx.ring(e.x, 0.5, e.z, 0xb388ff, 40, 18);
        for (const k2 of karts) if (Math.hypot(k2.x - e.x, k2.z - e.z) < e.r + 1.5) this._hitKart(k2, 'launch', e);
        e.dead = true; return;
      }
    }
  }
}
