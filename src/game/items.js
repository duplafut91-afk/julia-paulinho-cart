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

function fireballMesh() {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffd36a })));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 10), new THREE.MeshBasicMaterial({ color: 0xff5a00, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false })));
  return g;
}
function bombMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12), std(0x1c1c24, { metalness: 0.5, roughness: 0.35 }));
  body.castShadow = true; g.add(body);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.35, 10), std(0x555566, { metalness: 0.7 }));
  cap.position.y = 0.95; g.add(cap);
  const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 5), std(0xc8a46a));
  fuse.position.set(0.1, 1.3, 0); fuse.rotation.z = -0.4; g.add(fuse);
  const spark = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe14d }));
  spark.position.set(0.22, 1.55, 0); g.add(spark);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.06, 6, 20), std(0xff2a6d, { emissive: 0xff2a6d, emissiveIntensity: 0.4 }));
  band.rotation.x = Math.PI / 2; g.add(band);
  g.userData.spark = spark; g.userData.band = band;
  return g;
}
function boomerangMesh() {
  const g = new THREE.Group();
  const m = std(0xc97a2a, { roughness: 0.5 });
  const stripe = std(0x2a9d8f);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.14, 0.42), m);
    arm.position.set(s * 0.6, 0, -0.45); arm.rotation.y = s * 0.75; arm.castShadow = true; g.add(arm);
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.44), stripe);
    st.position.set(s * 1.05, 0, -0.85); st.rotation.y = s * 0.75; g.add(st);
  }
  return g;
}
function energyMesh() {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 2.2, 4, 10).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe8ffff }));
  g.add(core);
  const halo = new THREE.Mesh(new THREE.CapsuleGeometry(1.0, 3.2, 4, 10).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x3ee0ff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(halo);
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 5, 20), new THREE.MeshBasicMaterial({ color: 0x9af6ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    r.position.z = -0.8 - i * 1.1; g.add(r);
  }
  return g;
}
function portalMesh() {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(6, 0.45, 10, 48), new THREE.MeshBasicMaterial({ color: 0x06d6a0 }));
  g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(6.3, 0.9, 8, 48), new THREE.MeshBasicMaterial({ color: 0x3effc8, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(ring2);
  const film = new THREE.Mesh(new THREE.CircleGeometry(5.8, 40), new THREE.MeshBasicMaterial({ color: 0x8affe0, transparent: true, opacity: 0.18, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(film);
  g.userData = { ring, ring2, film };
  return g;
}
function meteorMesh() {
  const g = new THREE.Group();
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 0), std(0x3a2a22, { emissive: 0xff4a00, emissiveIntensity: 0.8, roughness: 0.9, flatShading: true }));
  rock.castShadow = true; g.add(rock);
  g.add(new THREE.Mesh(new THREE.SphereGeometry(2.4, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff6a00, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })));
  g.userData.rock = rock;
  return g;
}

// projéteis (podem ser devolvidos pelo escudo refletor e evitados com o pulo, conforme o tipo)
const PROJECTILES = new Set(['missile', 'freezeShot', 'fireball', 'energyCannon', 'boomerang', 'coconut', 'bomb']);
// pulando a ~1,2 m do chão dá para passar por cima destes
const JUMPABLE = new Set(['fireball', 'coconut', 'bomb', 'mine', 'boomerang', 'energyCannon']);

export class ItemSystem {
  constructor(scene, track, fx, race) {
    this.scene = scene; this.track = track; this.fx = fx; this.race = race;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.boxes = [];
    this.entities = [];
    this.lastUse = {}; // recarga global por item (raio global, meteoros…)
    this.portals = [];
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
    return this.entities.filter((e) => e.type === 'coconut' && e.onGround || e.type === 'mine' || e.type === 'tornado' || e.type === 'bomb' || e.type === 'meteorRock');
  }
  // projéteis vindo na direção do kart (para a IA pular/defender)
  incoming(k, range = 26) {
    return this.entities.filter((e) => !e.dead && e.owner !== k && (e.type === 'fireball' || e.type === 'energyCannon' || e.type === 'boomerang' || e.type === 'bomb' || e.type === 'coconut') && Math.hypot(e.x - k.x, e.z - k.z) < range);
  }
  isTargeted(k) { return this.entities.some((e) => (e.type === 'missile' || e.type === 'freezeShot') && e.target === k); }
  cooldownReady(id) {
    const cd = (BALANCE[id] && BALANCE[id].cooldown) || 0;
    return this.race.time - (this.lastUse[id] ?? -999) > cd;
  }

  // Um projétil encostou num kart: pulo, fantasma e escudo refletor podem evitar.
  // Retorna 'dodged', 'reflected' ou o resultado de kart.hit().
  _projectileHit(k, e, kind) {
    if (k.ghostT > 0) return 'dodged';
    if (JUMPABLE.has(e.type) && k.y - (k.groundY || 0) > 1.15) return 'dodged';
    if (k.reflectT > 0 && PROJECTILES.has(e.type) && e.owner && e.owner !== k && !e.reflected) {
      // devolve para quem lançou
      e.reflected = true;
      const prev = e.owner;
      e.owner = k; e.target = prev; e.age = 0;
      if (e.heading !== undefined) e.heading = Math.atan2(prev.x - e.x, prev.z - e.z);
      if (e.vx !== undefined) { const sp = Math.hypot(e.vx, e.vz) || 30; const a = Math.atan2(prev.x - e.x, prev.z - e.z); e.vx = Math.sin(a) * sp; e.vz = Math.cos(a) * sp; }
      if (e.type === 'boomerang') { e.phase = 'out'; e.dirX = Math.sin(e.heading); e.dirZ = Math.cos(e.heading); e.dist = 0; e.hit = new Set([k]); }
      this.fx.ring(k.x, 1.2, k.z, 0xffe9a8, 22, 9);
      this.emit('reflect', { kart: k, x: k.x, z: k.z });
      return 'reflected';
    }
    return this._hitKart(k, kind, e);
  }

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
        // ímã: puxa caixas de longe
        const magnet = k.magnetT > 0 && dx * dx + dz * dz < BALANCE.magnet.boxRange ** 2 && (!k.item || !k.reserve);
        if ((dx * dx + dz * dz < 2.6 * 2.6 && k.y < 3.5) || magnet) {
          b.respawn = 3.5; b.mesh.visible = false;
          this.fx.ring(b.x, 1.4, b.z, 0xffd23f, 18, 9);
          this.fx.sparks(b.x, 1.4, b.z, 0xff5fd2, 10, 10);
          if (magnet) for (let i = 0; i < 10; i++) { const u = i / 10; this.fx.glow.emit({ x: b.x + (k.x - b.x) * u, y: 1.4, z: b.z + (k.z - b.z) * u, vx: 0, vy: 0, vz: 0, life: 0.3, size: 0.9, size1: 0.2, color: 0xff4d6d }); }
          if (k.rouletteT <= 0 && this.enabled && (!k.item || !k.reserve)) {
            // com item na mão, o novo vai para a reserva ("guardar")
            k.rollToReserve = !!k.item;
            k.rouletteT = 1.1;
            this.emit('boxPick', { kart: k });
          }
          if (!magnet) break;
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
          const it = rollItem(frac, this.race.mode, { lightningReady, cooldown: (id) => this.cooldownReady(id) });
          if (it === 'lightning') this.lastLightning = this.race.time; // reserva: evita dois raios seguidos
          if (BALANCE[it] && BALANCE[it].cooldown) this.lastUse[it] = this.race.time;
          if (k.rollToReserve && k.item) { k.reserve = it; k.reserveCount = ITEMS[it].charges || 1; }
          else { k.item = it; k.itemCount = ITEMS[it].charges || 1; }
          k.rollToReserve = false;
          this.emit('itemGet', { kart: k, item: it });
        }
      }
      if (k.input.useItem && k.item && k.respawnT <= 0 && k.itemCool <= 0 && this.race.running && !(k.rouletteT > 0 && !k.rollToReserve)) {
        k.itemCool = BALANCE.useCooldown;
        this.use(k, k.input.throwForward);
        // item acabou: o da reserva sobe
        if (!k.item && k.reserve) { k.item = k.reserve; k.itemCount = k.reserveCount; k.reserve = null; k.reserveCount = 0; }
      }
    }
    // entidades
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const e = this.entities[i];
      e.life -= dt;
      this['_update_' + e.type](e, dt, karts, time);
      if (e.dead || e.life <= 0) {
        if (!e.dead && (e.type === 'missile' || e.type === 'energyCannon')) this._explode(e.x, e.y, e.z, 1);
        if (!e.dead && e.type === 'bomb') this._bombBlast(e);
        if (e.type === 'meteorRock') this._removeObstacle(e);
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
      case 'tripleMissile': {
        // cada um com uma pequena variação de trajetória e de alvo
        const n = k.itemCount; // 2, 1, 0 após o uso
        const ahead = this._aheadList(k, 400);
        const target = ahead[Math.min(ahead.length - 1, 2 - n)] || this._targetAhead(k);
        const side = (n - 1) * 0.35;
        const m = missileMesh();
        const e = { type: 'missile', owner: k, target, x: k.x + fx * 3 - fz * side * 3, y: k.y + 1.2, z: k.z + fz * 3 + fx * side * 3, heading: k.heading + side * 0.25, speed: Math.max(56, k.speed + 20), life: 12, mesh: m, age: 0, q: { index: k.q.index }, wobble: side, turn: 6 + Math.random() };
        this._add(e);
        this.emit('missile', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'fireball': {
        const B = BALANCE.fireball;
        const dir = forward === false ? 1 : 1;
        const e = { type: 'fireball', owner: k, x: k.x + fx * 3, y: k.y + 0.9, z: k.z + fz * 3, vx: fx * B.speed * dir, vz: fz * B.speed * dir, bounces: 0, life: B.life, mesh: fireballMesh(), age: 0, q: { index: k.q.index } };
        this._add(e);
        this.emit('fireball', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'bomb': {
        const m = bombMesh();
        const e = forward
          ? { type: 'bomb', owner: k, x: k.x + fx * 3, y: k.y + 1.6, z: k.z + fz * 3, vx: fx * (k.speed + 24), vy: 10, vz: fz * (k.speed + 24), fuse: BALANCE.bomb.fuse, life: 10, mesh: m, age: 0, onGround: false }
          : { type: 'bomb', owner: k, x: k.x - fx * 3.5, y: k.y + 1, z: k.z - fz * 3.5, vx: -fx * 5, vy: 4, vz: -fz * 5, fuse: BALANCE.bomb.fuse, life: 10, mesh: m, age: 0, onGround: false };
        this._add(e);
        this.emit('throw', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'boomerang': {
        const e = { type: 'boomerang', owner: k, x: k.x + fx * 2.5, y: k.y + 1.1, z: k.z + fz * 2.5, heading: k.heading, dirX: fx, dirZ: fz, dist: 0, phase: 'out', hit: new Set(), life: 4.5, mesh: boomerangMesh(), age: 0 };
        this._add(e);
        this.emit('boomerang', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'energyCannon': {
        const target = this._nearestAhead(k, 160);
        const e = { type: 'energyCannon', owner: k, target, x: k.x + fx * 3, y: k.y + 1.1, z: k.z + fz * 3, heading: k.heading, speed: BALANCE.energyCannon.speed, life: BALANCE.energyCannon.life, mesh: energyMesh(), age: 0, q: { index: k.q.index } };
        this._add(e);
        k.extX -= fx * 6; k.extZ -= fz * 6; // coice do canhão
        this.fx.ring(e.x, e.y, e.z, 0x3ee0ff, 20, 10);
        this.emit('energyCannon', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'globalLightning': this._globalLightning(k); break;
      case 'shockwave': this._shockwave(k); break;
      case 'speedPortal': {
        const tr = this.track;
        const t = (k.t + BALANCE.speedPortal.ahead / tr.length) % 1;
        const f = tr.frameAt(t);
        const mesh = portalMesh();
        const e = { type: 'portal', owner: k, x: f.x, y: 0, z: f.z, tx: f.tx, tz: f.tz, life: BALANCE.speedPortal.life, mesh, age: 0, used: new Set(), skipPos: true };
        mesh.position.set(f.x, 6.2, f.z); mesh.rotation.y = f.heading;
        this._add(e);
        this.emit('portal', { kart: k, x: f.x, z: f.z });
        break;
      }
      case 'magnet': k.clearGuards(); k.magnetT = BALANCE.magnet.time; this.emit('magnet', { kart: k }); break;
      case 'ghost': k.clearGuards(); k.ghostT = BALANCE.ghost.time; this.emit('ghost', { kart: k }); break;
      case 'reflector': k.clearGuards(); k.reflectT = BALANCE.reflector.time; this.emit('reflector', { kart: k }); break;
      case 'meteors': {
        this.lastUse.meteors = this.race.time;
        this._add({ type: 'meteorStorm', owner: k, x: k.x, y: 0, z: k.z, life: BALANCE.meteors.time, next: 0, mesh: new THREE.Group(), age: 0 });
        this.emit('meteors', { kart: k });
        break;
      }
      case 'superTurbo':
        k.giveBoost(BALANCE.superTurbo.boost, 'super');
        this.emit('superTurbo', { kart: k });
        break;
      case 'speedMult':
        k.speedMultT = BALANCE.speedMult.time;
        this.emit('speedMult', { kart: k });
        break;
      case 'forcefield':
        k.clearGuards();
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
    const desired = Math.atan2(tx - e.x, tz - e.z) + (e.wobble ? Math.sin(e.age * 3 + e.wobble * 4) * 0.15 * Math.min(1, dTarget / 30) : 0);
    const d = wrapAngle(desired - e.heading);
    // perto do alvo vira menos: uma manobra brusca (drift) pode despistar
    const turn = (e.turn || 7) * (dTarget < 10 ? 0.7 : 1);
    e.heading += clamp(d, -turn * dt, turn * dt);
    e.x += Math.sin(e.heading) * e.speed * dt;
    e.z += Math.cos(e.heading) * e.speed * dt;
    e.y = 1.2 + Math.max(0, e.q.ground || 0);
    e.mesh.position.set(e.x, e.y, e.z);
    e.mesh.rotation.set(0, e.heading, Math.sin(e.age * 10) * 0.3);
    // rastro
    this.fx.glow.emit({ x: e.x - Math.sin(e.heading) * 1.2, y: e.y, z: e.z - Math.cos(e.heading) * 1.2, vx: 0, vy: 0.5, vz: 0, life: 0.3, size: 1.3, size1: 0.2, color: 0xfff0a0, color1: 0xff3d00 });
    // rastro de fumaça (dura mais que o fogo)
    this.fx.smoke.emit({ x: e.x - Math.sin(e.heading) * 1.4, y: e.y, z: e.z - Math.cos(e.heading) * 1.4, vx: (Math.random() - 0.5), vy: 0.6, vz: (Math.random() - 0.5), life: 1.1, size: 0.9, size1: 3.2, color: 0xcfcfcf, color1: 0x8a8a8a, alpha: 0.55, alpha1: 0, drag: 1 });
    // colisão com karts
    for (const k of karts) {
      if (k === e.owner && e.age < 1) continue;
      if (k.respawnT > 0) continue;
      if (Math.hypot(k.x - e.x, k.z - e.z) < 2.6 && Math.abs(k.y + 1 - e.y) < 3) {
        const r = this._projectileHit(k, e, 'launch');
        if (r === 'dodged' || r === 'reflected') continue;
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
        const r = this._projectileHit(k, e, 'spin');
        if (r === 'dodged' || r === 'reflected') continue;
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
        if (this._projectileHit(k, e, 'freeze') === 'reflected') continue;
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
        if (k.ghostT > 0 || k.y - (k.groundY || 0) > 1.15) continue; // passou por cima pulando / fantasma
        this._explode(e.x, e.y, e.z, 1.3);
        this.fx.ring(e.x, 0.5, e.z, 0xb388ff, 40, 18);
        for (const k2 of karts) if (Math.hypot(k2.x - e.x, k2.z - e.z) < e.r + 1.5) this._hitKart(k2, 'launch', e);
        e.dead = true; return;
      }
    }
  }

  // ---------- poderes especiais ----------
  _globalLightning(k) {
    this.lastUse.globalLightning = this.race.time;
    const targets = this.race.karts.filter((o) => o !== k && o.respawnT <= 0 && !o.finished);
    const hit = [], blocked = [];
    for (const t of targets) {
      const bolt = boltMesh(t.x + (Math.random() - 0.5) * 10, t.y + 80, t.z + (Math.random() - 0.5) * 10, t.x, t.y + 1, t.z);
      this._add({ type: 'bolt', x: t.x, y: 0, z: t.z, life: 0.6, mesh: bolt, age: 0, skipPos: true });
      this.fx.ring(t.x, 0.6, t.z, 0xfff36a, 26, 12);
      this.fx.sparks(t.x, t.y + 1, t.z, 0xffffff, 16, 12);
      this.fx.groundRing(t.x, (t.groundY || 0) + 0.1, t.z, 0xfff36a, 6, 0.5);
      const r = t.hit('global');
      if (r === 'hit') { hit.push(t); this.emit('hitKart', { kart: t, kind: 'global', by: k, item: 'globalLightning' }); }
      else if (r === 'blocked') { blocked.push(t); this.emit('blocked', { kart: t }); }
    }
    this.emit('globalLightning', { kart: k, hit, blocked });
  }

  _shockwave(k) {
    const B = BALANCE.shockwave;
    this.fx.groundRing(k.x, (k.groundY || 0) + 0.12, k.z, 0xb388ff, B.radius, 0.45);
    this.fx.ring(k.x, 1, k.z, 0xd6b8ff, 40, 26);
    for (const o of this.race.karts) {
      if (o === k || o.respawnT > 0 || o.ghostT > 0) continue;
      const dx = o.x - k.x, dz = o.z - k.z, d = Math.hypot(dx, dz);
      if (d > B.radius || Math.abs(o.y - k.y) > 4) continue;
      const nx = dx / (d || 1), nz = dz / (d || 1);
      const f = 1 - d / B.radius;
      o.extX += nx * B.push * (0.4 + f); o.extZ += nz * B.push * (0.4 + f);
      if (d < B.hitRadius) this._hitKart(o, 'shock', { owner: k, type: 'shockwave' });
    }
    this.emit('shockwave', { kart: k, x: k.x, z: k.z });
  }

  _bombBlast(e) {
    const B = BALANCE.bomb;
    this.fx.explosion(e.x, e.y, e.z, 1.6);
    this.fx.groundRing(e.x, 0.12, e.z, 0xffa040, B.radius * 1.3, 0.45);
    this.emit('explosion', { x: e.x, z: e.z, big: true });
    for (const k of this.race.karts) {
      if (k.respawnT > 0) continue;
      const d = Math.hypot(k.x - e.x, k.z - e.z);
      if (d > B.radius || k.y > e.y + 5) continue;
      if (k.ghostT > 0) continue;
      this._hitKart(k, d < B.launchRadius ? 'launch' : 'spin', e);
    }
  }

  _removeObstacle(e) {
    const list = this.race.obstacles;
    const i = list.indexOf(e.obstacle);
    if (i >= 0) list.splice(i, 1);
  }

  _update_fireball(e, dt, karts) {
    const tr = this.track;
    e.age += dt;
    e.x += e.vx * dt; e.z += e.vz * dt;
    const c = tr.contact(e.x, e.z, e.q, e.q.index ?? -1);
    // ricocheteia uma vez no muro/obstáculo; na segunda batida, apaga
    let bounced = false, nx = 0, nz = 0;
    if (c.wallExcess > 0) { nx = c.wallNx; nz = c.wallNz; e.x += nx * c.wallExcess; e.z += nz * c.wallExcess; bounced = true; }
    for (const o of this.race.obstacles) { const dx = e.x - o.x, dz = e.z - o.z, d = Math.hypot(dx, dz); if (d < o.r + 0.8) { nx = dx / d; nz = dz / d; bounced = true; break; } }
    if (bounced) {
      if (e.bounces >= BALANCE.fireball.bounces) { this.fx.explosion(e.x, e.y, e.z, 0.5); this.emit('fireHit', { x: e.x, z: e.z }); e.dead = true; return; }
      const vn = e.vx * nx + e.vz * nz; e.vx -= 2 * vn * nx; e.vz -= 2 * vn * nz; e.bounces++;
      this.fx.sparks(e.x, e.y, e.z, 0xffa040, 12, 10);
      this.emit('bounce', { x: e.x, z: e.z });
    }
    if (c.hazard && e.y < 1) { e.dead = true; return; }
    e.y = 0.9 + Math.max(0, c.ground) + Math.abs(Math.sin(e.age * 9)) * 0.5;
    e.mesh.position.set(e.x, e.y, e.z);
    e.mesh.children[1].scale.setScalar(1 + Math.sin(e.age * 30) * 0.15);
    for (let i = 0; i < 2; i++) this.fx.glow.emit({ x: e.x, y: e.y, z: e.z, vx: (Math.random() - 0.5) * 3, vy: 1 + Math.random() * 2, vz: (Math.random() - 0.5) * 3, life: 0.35, size: 1.6, size1: 0.3, color: 0xffd080, color1: 0xff2a00 });
    if (Math.random() < 0.4) this.fx.dust(e.x, e.y, e.z, 0x3a3030, 1, 0.8);
    for (const k of karts) {
      if (k === e.owner && e.age < 0.5) continue;
      if (k.respawnT > 0) continue;
      if (Math.hypot(k.x - e.x, k.z - e.z) < KART_RADIUS + 0.9 && Math.abs(k.y + 0.5 - e.y) < 2.5) {
        const r = this._projectileHit(k, e, 'burn');
        if (r === 'dodged' || r === 'reflected') continue;
        this.fx.explosion(e.x, e.y, e.z, 0.6);
        this.emit('fireHit', { x: e.x, z: e.z });
        e.dead = true; return;
      }
    }
  }

  _update_bomb(e, dt, karts, time) {
    e.age += dt; e.fuse -= dt;
    if (!e.onGround) {
      e.vy -= 30 * dt;
      e.x += e.vx * dt; e.y += e.vy * dt; e.z += e.vz * dt;
      const c = this.track.contact(e.x, e.z, e.q || (e.q = {}), e.q.index ?? -1);
      if (c.wallExcess > 0) { e.x += c.wallNx * c.wallExcess; e.z += c.wallNz * c.wallExcess; e.vx *= -0.3; e.vz *= -0.3; }
      if (e.y <= c.ground + 0.95) {
        if (c.hazard) { this.fx.splash(e.x, -1, e.z, c.hazard === 'lava' ? 0xff6a00 : 0xbfefff, 15); e.dead = true; return; }
        if (Math.abs(e.vy) > 6) { e.vy = -e.vy * 0.35; e.vx *= 0.6; e.vz *= 0.6; e.y = c.ground + 0.95; this.emit('bounce', { x: e.x, z: e.z }); }
        else { e.onGround = true; e.y = c.ground + 0.95; }
      }
      e.mesh.rotation.x += dt * 6;
    }
    e.mesh.position.set(e.x, e.y, e.z);
    // pavio: pisca cada vez mais rápido
    const rate = e.fuse < 0.8 ? 14 : e.fuse < 1.6 ? 7 : 3;
    const on = Math.floor(time * rate) % 2 === 0;
    e.mesh.userData.band.material.emissiveIntensity = on ? 1.6 : 0.2;
    e.mesh.scale.setScalar(1 + (e.fuse < 0.8 && on ? 0.12 : 0));
    if (Math.random() < 0.7) { const sp = e.mesh.userData.spark; this.fx.sparks(e.x + 0.22, e.y + 0.6, e.z, 0xffe14d, 1, 3); sp.visible = on; }
    if (on && !e.beeped) { e.beeped = true; this.emit('bombTick', { x: e.x, z: e.z }); } else if (!on) e.beeped = false;
    if (e.fuse <= 0) { this._bombBlast(e); e.dead = true; return; }
    for (const k of karts) {
      if (k === e.owner && e.age < 0.8) continue;
      if (k.respawnT > 0) continue;
      if (Math.hypot(k.x - e.x, k.z - e.z) < KART_RADIUS + 1 && Math.abs(k.y - e.y + 0.9) < 2.2) {
        if (k.ghostT > 0 || k.y - (k.groundY || 0) > 1.15) continue;
        this._bombBlast(e); e.dead = true; return;
      }
    }
  }

  _update_boomerang(e, dt, karts) {
    const B = BALANCE.boomerang;
    e.age += dt;
    const owner = e.owner;
    if (e.phase === 'out') {
      e.x += e.dirX * B.speed * dt; e.z += e.dirZ * B.speed * dt; e.dist += B.speed * dt;
      const c = this.track.contact(e.x, e.z, e.q || (e.q = {}), e.q.index ?? -1);
      if (e.dist > B.range || c.wallExcess > 1) e.phase = 'back';
    } else {
      // volta para o dono (persegue a posição atual dele)
      const dx = owner.x - e.x, dz = owner.z - e.z, d = Math.hypot(dx, dz);
      const sp = B.speed * 1.1 + Math.max(0, owner.speed);
      e.x += (dx / (d || 1)) * sp * dt; e.z += (dz / (d || 1)) * sp * dt;
      if (d < 2.5 || e.age > 4) { this.fx.ring(e.x, 1.1, e.z, 0xc97a2a, 12, 5); this.emit('boomerangBack', { kart: owner, x: e.x, z: e.z }); e.dead = true; return; }
    }
    e.y = 1.1 + Math.max(0, (e.q && e.q.ground) || 0);
    e.mesh.position.set(e.x, e.y, e.z);
    e.mesh.rotation.y += dt * 22;
    if (Math.random() < 0.5) this.fx.glow.emit({ x: e.x, y: e.y, z: e.z, vx: 0, vy: 0, vz: 0, life: 0.25, size: 0.9, size1: 0.1, color: 0xffd28a });
    for (const k of karts) {
      if (k === owner || e.hit.has(k) || k.respawnT > 0) continue;
      if (e.hit.size >= B.maxHits) break;
      if (Math.hypot(k.x - e.x, k.z - e.z) < KART_RADIUS + 1.2 && Math.abs(k.y + 1 - e.y) < 2.2) {
        e.hit.add(k);
        const r = this._projectileHit(k, e, 'spin');
        if (r === 'reflected') return;
        if (r === 'hit') this.fx.sparks(k.x, k.y + 1, k.z, 0xffd28a, 12, 8);
      }
    }
  }

  _update_energyCannon(e, dt, karts) {
    e.age += dt;
    const tgt = e.target && e.target.respawnT <= 0 ? e.target : null;
    if (tgt) {
      // correção leve de mira (no máximo ~15°)
      const desired = Math.atan2(tgt.x - e.x, tgt.z - e.z);
      const d = wrapAngle(desired - e.heading);
      if (Math.abs(d) < 0.5) e.heading += clamp(d, -1.6 * dt, 1.6 * dt);
    }
    e.x += Math.sin(e.heading) * e.speed * dt; e.z += Math.cos(e.heading) * e.speed * dt;
    const c = this.track.contact(e.x, e.z, e.q, e.q.index);
    e.y = 1.1 + Math.max(0, c.ground);
    e.mesh.position.set(e.x, e.y, e.z);
    e.mesh.rotation.set(0, e.heading, e.age * 20);
    for (let i = 0; i < 3; i++) this.fx.glow.emit({ x: e.x - Math.sin(e.heading) * i * 1.5, y: e.y, z: e.z - Math.cos(e.heading) * i * 1.5, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, vz: (Math.random() - 0.5) * 2, life: 0.3, size: 1.5, size1: 0.2, color: 0xe8ffff, color1: 0x2a8aff });
    if (c.wallExcess > 0.5) { this._energyBlast(e); return; }
    for (const k of karts) {
      if (k === e.owner && e.age < 0.4) continue;
      if (k.respawnT > 0) continue;
      if (Math.hypot(k.x - e.x, k.z - e.z) < 2.8 && Math.abs(k.y + 1 - e.y) < 2.6) {
        const r = this._projectileHit(k, e, 'launch');
        if (r === 'dodged' || r === 'reflected') continue;
        this._energyBlast(e); return;
      }
    }
  }
  _energyBlast(e) {
    this.fx.explosion(e.x, e.y, e.z, 1.2, 0x3ee0ff);
    this.fx.groundRing(e.x, 0.12, e.z, 0x3ee0ff, 9, 0.4);
    this.emit('energyBlast', { x: e.x, z: e.z });
    e.dead = true;
  }

  _update_portal(e, dt, karts, time) {
    e.age += dt;
    const u = e.mesh.userData;
    const grow = Math.min(1, e.age * 3) * Math.min(1, e.life * 2);
    e.mesh.scale.setScalar(Math.max(0.01, grow));
    u.film.material.opacity = 0.12 + Math.sin(time * 6) * 0.06;
    u.ring2.rotation.z += dt * 2;
    if (Math.random() < 0.6) { const a = Math.random() * Math.PI * 2; this.fx.glow.emit({ x: e.x + Math.cos(a) * 6 * -e.tz, y: 6.2 + Math.sin(a) * 6, z: e.z + Math.cos(a) * 6 * e.tx, vx: e.tx * 6, vy: 0, vz: e.tz * 6, life: 0.5, size: 1, size1: 0.2, color: 0x8affe0 }); }
    for (const k of karts) {
      if (e.used.has(k) || k.respawnT > 0) continue;
      const dx = k.x - e.x, dz = k.z - e.z;
      const along = dx * e.tx + dz * e.tz, lat = dx * -e.tz + dz * e.tx;
      if (Math.abs(along) < 2.2 && Math.abs(lat) < 6.2 && k.y < 8) {
        e.used.add(k);
        k.giveBoost(BALANCE.speedPortal.boost, 'portal');
        this.fx.ring(k.x, 1, k.z, 0x06d6a0, 24, 10);
        this.emit('portalPass', { kart: k, x: k.x, z: k.z });
      }
    }
  }

  // chuva de meteoros: caem à frente de quem usou, com alvo marcado; viram rochas em brasa (obstáculos)
  _update_meteorStorm(e, dt, karts) {
    const B = BALANCE.meteors;
    const tr = this.track;
    e.next -= dt;
    if (e.next > 0) return;
    e.next = B.every * (0.6 + Math.random() * 0.8);
    const owner = e.owner;
    // prefere cair perto de adversários à frente; senão em algum ponto da pista à frente
    const ahead = this._aheadList(owner, 260);
    let t;
    if (ahead.length && Math.random() < 0.55) { const o = ahead[Math.floor(Math.random() * ahead.length)]; t = o.t + (o.speed * 1.4) / tr.length; }
    else t = owner.t + (30 + Math.random() * 220) / tr.length;
    t = ((t % 1) + 1) % 1;
    if (tr.isGap(t, 6)) return;
    const f = tr.frameAt(t);
    const lat = (Math.random() - 0.5) * 1.5 * tr.halfW;
    const x = f.x + f.rx * lat, z = f.z + f.rz * lat;
    const ring = new THREE.Mesh(new THREE.RingGeometry(3.4, 4.4, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff3d00, transparent: true, opacity: 0.6, depthWrite: false }));
    ring.position.set(x, 0.13, z);
    const m = meteorMesh(); m.add(ring);
    ring.position.set(0, 0, 0);
    const meteor = { type: 'meteor', owner, x, y: 0, z, tx: x, tz: z, t: 0, dur: 1.4, life: 3, mesh: m, ring, age: 0, skipPos: true, sx: x + 40 + Math.random() * 20, sz: z - 30 };
    m.position.set(meteor.sx, 90, meteor.sz);
    this.group.add(ring); ring.position.set(x, 0.13, z);
    meteor.ringMesh = ring;
    this._add(meteor);
    this.emit('meteorFall', { x, z });
  }

  _update_meteor(e, dt, karts, time) {
    e.t += dt;
    const u = Math.min(1, e.t / e.dur);
    const rock = e.mesh;
    rock.position.set(e.sx + (e.tx - e.sx) * u, 90 * (1 - u) + 1.4, e.sz + (e.tz - e.sz) * u);
    rock.userData.rock.rotation.x += dt * 6;
    e.ringMesh.material.opacity = 0.3 + 0.5 * Math.abs(Math.sin(time * 12));
    e.ringMesh.scale.setScalar(1.3 - u * 0.3);
    for (let i = 0; i < 2; i++) this.fx.glow.emit({ x: rock.position.x, y: rock.position.y, z: rock.position.z, vx: (Math.random() - 0.5) * 2, vy: 2, vz: (Math.random() - 0.5) * 2, life: 0.5, size: 2.4, size1: 0.4, color: 0xffc060, color1: 0xff2000 });
    if (Math.random() < 0.25) this.fx.smoke.emit({ x: rock.position.x, y: rock.position.y, z: rock.position.z, vx: 0, vy: 1, vz: 0, life: 0.9, size: 1.2, size1: 3, color: 0x7a6a60, alpha: 0.3, alpha1: 0 });
    if (u < 1) return;
    this.group.remove(e.ringMesh); e.ringMesh.geometry.dispose(); e.ringMesh.material.dispose();
    this.fx.explosion(e.tx, 0.5, e.tz, 1.1);
    this.fx.groundRing(e.tx, 0.12, e.tz, 0xff6a00, 8, 0.4);
    this.emit('explosion', { x: e.tx, z: e.tz });
    for (const k of karts) if (k.respawnT <= 0 && k.y < 3 && Math.hypot(k.x - e.tx, k.z - e.tz) < 4.5) this._hitKart(k, 'launch', e);
    // rocha em brasa fica na pista por alguns segundos (obstáculo físico temporário)
    const rockLeft = meteorMesh();
    rockLeft.children[1].visible = false;
    rockLeft.scale.set(1.3, 0.8, 1.3);
    const obstacle = { x: e.tx, z: e.tz, r: 2.1, type: 'meteor' };
    this.race.obstacles.push(obstacle);
    this._add({ type: 'meteorRock', x: e.tx, y: 0.6, z: e.tz, r: 2.1, life: BALANCE.meteors.obstacleLife, mesh: rockLeft, age: 0, obstacle });
    e.dead = true;
  }

  _update_meteorRock(e, dt) {
    e.age += dt;
    if (Math.random() < 0.3) this.fx.smoke.emit({ x: e.x + (Math.random() - 0.5), y: 1.2, z: e.z + (Math.random() - 0.5), vx: 0, vy: 1.5, vz: 0, life: 1.5, size: 1, size1: 3, color: 0x555555, alpha: 0.4, alpha1: 0 });
    if (e.life < 1) e.mesh.scale.y = 0.8 * e.life;
  }

  _update_meteorStormDummy() {}
}
