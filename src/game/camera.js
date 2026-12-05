// Câmera de corrida
import * as THREE from 'three';
import { damp, clamp } from '../util.js';

export class CameraRig {
  constructor(camera, settings) {
    this.camera = camera;
    this.settings = settings;
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.shakeT = 0; this.shakeMag = 0;
    this.fov = 70;
    this.mode = 'chase';
    this.orbitA = 0;
    this.initialized = false;
    this.camHeading = 0;
  }

  shake(mag = 0.5, t = 0.3) { this.shakeMag = Math.max(this.shakeMag, mag); this.shakeT = Math.max(this.shakeT, t); }

  snap(kart) { this.initialized = false; this.update(0.016, kart, {}); }

  update(dt, kart, { lookBack = false, intro = 0, introCenter = null, finished = false } = {}) {
    const cam = this.camera;
    if (intro > 0 && introCenter) {
      // sobrevoo da largada
      const a = intro * 0.9 + 0.6;
      const r = 26 + intro * 10;
      cam.position.set(introCenter.x + Math.sin(a + introCenter.h) * r, 8 + intro * 4, introCenter.z + Math.cos(a + introCenter.h) * r);
      cam.lookAt(introCenter.x, 2, introCenter.z);
      cam.fov = 60 * (this.fovScale || 1); cam.updateProjectionMatrix();
      this.initialized = false;
      return;
    }
    const dist = 7.2 * this.settings.cameraDistance;
    const sp = kart.speed;
    if (!this.initialized) this.camHeading = kart.heading;
    // a câmera acompanha a direção com leve atraso (sensação de inércia nas curvas)
    const target = kart.heading - kart.driftVisual * 0.5;
    let dh = target - this.camHeading;
    while (dh > Math.PI) dh -= Math.PI * 2;
    while (dh < -Math.PI) dh += Math.PI * 2;
    this.camHeading += dh * (1 - Math.exp(-(kart.spinT > 0 ? 2 : 7) * dt));
    const fx = Math.sin(this.camHeading), fz = Math.cos(this.camHeading);
    let px, py, pz, lx, ly, lz;
    if (finished) {
      this.orbitA += dt * 0.35;
      px = kart.x + Math.sin(this.orbitA + kart.heading) * 9; py = kart.y + 3.2; pz = kart.z + Math.cos(this.orbitA + kart.heading) * 9;
      lx = kart.x; ly = kart.y + 1.2; lz = kart.z;
    } else if (lookBack) {
      px = kart.x + fx * (dist * 0.9); py = kart.y + 3.0; pz = kart.z + fz * (dist * 0.9);
      lx = kart.x - fx * 12; ly = kart.y + 1.2; lz = kart.z - fz * 12;
    } else {
      const back = dist + clamp(sp, 0, 50) * 0.04;
      px = kart.x - fx * back; py = kart.y * 0.85 + 3.1 * this.settings.cameraDistance; pz = kart.z - fz * back;
      lx = kart.x + fx * 5; ly = kart.y + 1.4; lz = kart.z + fz * 5;
    }
    if (!this.initialized || lookBack !== this._lastLookBack) {
      this.pos.set(px, py, pz); this.look.set(lx, ly, lz); this.initialized = true;
    } else {
      this.pos.x = damp(this.pos.x, px, 14, dt); this.pos.z = damp(this.pos.z, pz, 14, dt);
      this.pos.y = damp(this.pos.y, py, 6, dt);
      this.look.x = damp(this.look.x, lx, 18, dt); this.look.z = damp(this.look.z, lz, 18, dt);
      this.look.y = damp(this.look.y, ly, 8, dt);
    }
    this._lastLookBack = lookBack;
    cam.position.copy(this.pos);
    if (this.shakeT > 0) {
      this.shakeT -= dt;
      const m = this.shakeMag * Math.max(0, this.shakeT) * 3;
      cam.position.x += (Math.random() - 0.5) * m; cam.position.y += (Math.random() - 0.5) * m; cam.position.z += (Math.random() - 0.5) * m;
      if (this.shakeT <= 0) this.shakeMag = 0;
    }
    cam.lookAt(this.look);
    const sn = clamp(Math.abs(sp) / kart.stats.maxSpeed, 0, 1.5);
    const targetFov = 66 + sn * 10 + (kart.boosting ? 8 : 0);
    this.fov = damp(this.fov, targetFov, 4, dt);
    const f = this.fov * (this.fovScale || 1);
    if (Math.abs(cam.fov - f) > 0.01) { cam.fov = f; cam.updateProjectionMatrix(); }
  }
}
