// Marcas de pneu no asfalto (drift, freada forte, derrapagem): segmentos escuros que ficam na pista.
// Um único InstancedMesh com buffer circular: custo fixo, independente da duração da corrida.
import * as THREE from 'three';

export class SkidMarks {
  constructor(scene, quality) {
    this.max = quality === 'low' ? 0 : quality === 'medium' ? 500 : 1100;
    this.enabled = this.max > 0;
    if (!this.enabled) return;
    const geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: 0x111114, transparent: true, opacity: 0.38, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    this.mesh = new THREE.InstancedMesh(geo, mat, this.max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.renderOrder = 1;
    scene.add(this.mesh);
    this.i = 0;
    this.last = new Map();
    this.d = new THREE.Object3D();
    this.tmp = new THREE.Vector3();
  }

  // chama por quadro; marca se o kart está deslizando no asfalto
  update(k) {
    if (!this.enabled) return;
    const marking = k.grounded && k.respawnT <= 0 && (k.surface === 'road' || k.surface === 'puddle' || k.surface === 'ice') && Math.abs(k.speed) > 8 &&
      (k.drifting || k.slip > 0.22 || (k.input.brake > 0.6 && k.speed > 14) || k.wheelslip > 0.3);
    const m = k.model;
    let prev = this.last.get(k);
    if (!marking) { if (prev) this.last.delete(k); return; }
    const pts = m.rearWheels.map((rw) => this.tmp.copy(rw).applyMatrix4(k.object.matrixWorld).clone());
    if (!prev) { this.last.set(k, pts); return; }
    for (let w = 0; w < 2; w++) {
      const a = prev[w], b = pts[w];
      const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz);
      if (len < 0.6) continue;
      if (len > 6) { prev[w] = b; continue; }
      this.d.position.set((a.x + b.x) / 2, (k.groundY || 0) + 0.065, (a.z + b.z) / 2);
      this.d.rotation.set(0, Math.atan2(dx, dz), 0);
      this.d.scale.set(0.42, 1, len + 0.05);
      this.d.updateMatrix();
      this.mesh.setMatrixAt(this.i, this.d.matrix);
      this.i = (this.i + 1) % this.max;
      this.mesh.count = Math.min(this.max, this.mesh.count + 1);
      prev[w] = b;
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
