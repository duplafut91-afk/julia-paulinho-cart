// Caixas de item, roleta e itens em jogo (projéteis e armadilhas)
import * as THREE from 'three';
import { rollItem } from '../config.js';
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
    return this.entities.filter((e) => e.type === 'coconut' && e.onGround || e.type === 'mine');
  }
  isTargeted(k) { return this.entities.some((e) => e.type === 'missile' && e.target === k); }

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
          k.item = rollItem(frac, this.race.mode);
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
        this.group.remove(e.mesh);
        this.entities.splice(i, 1);
      }
    }
  }

  use(k, forward) {
    const it = k.item;
    k.item = null;
    const fx = Math.sin(k.heading), fz = Math.cos(k.heading);
    switch (it) {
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
        const e = { type: 'mine', owner: k, x: k.x - fx * 3.5, y: k.y + 0.5, z: k.z - fz * 3.5, vy: 2, armT: 0.9, life: 45, mesh: m, r: 3.6, age: 0 };
        this._add(e);
        this.emit('drop', { kart: k, x: e.x, z: e.z });
        break;
      }
      case 'nitro':
        k.giveBoost(1.6, 'nitro');
        this.emit('nitro', { kart: k });
        break;
      case 'hyper':
        k.hyperT = 3.4; k.speed = Math.max(k.speed, k.stats.maxSpeed * 1.2);
        if (k.spinT > 0) k.spinT = 0;
        this.emit('hyper', { kart: k });
        break;
      case 'shield':
        k.shieldT = 10;
        this.emit('shield', { kart: k });
        break;
      default: break;
    }
  }

  _add(e) {
    e.mesh.position.set(e.x, e.y, e.z);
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
