// Rastro luminoso do turbo: uma fita que segue o kart (mistura aditiva), por roda traseira.
import * as THREE from 'three';

const N = 22;

export class Trails {
  constructor(scene, quality) {
    this.scene = scene;
    this.enabled = quality !== 'low';
    this.list = new Map();
  }

  _make(color) {
    const pos = new Float32Array(N * 2 * 3);
    const alpha = new Float32Array(N * 2);
    const idx = [];
    for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('alpha', new THREE.BufferAttribute(alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { color: { value: new THREE.Color(color) } },
      vertexShader: 'attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 color; varying float vA; void main(){ gl_FragColor = vec4(color * vA, vA); }',
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false;
    mesh.renderOrder = 6;
    this.scene.add(mesh);
    return { mesh, pts: [], color: m.uniforms.color.value, active: false };
  }

  // chamado por quadro para cada kart próximo de alguma câmera
  update(k, dt, tmp) {
    if (!this.enabled) return;
    let tr = this.list.get(k);
    const on = k.boosting && !k.falling && k.respawnT <= 0;
    if (!tr) { if (!on) return; tr = this._make(0xffa040); this.list.set(k, tr); }
    const col = k.hyperT > 0 ? 0x7fffd4 : k.boostKind === 'super' ? 0xff5a1a : k.boostKind === 'mini' ? 0x6ac8ff : 0xffb040;
    tr.color.setHex(col);
    if (on) {
      // centro traseiro do kart, um pouco acima do chão
      tmp.set(0, 0.45, -1.6).applyMatrix4(k.object.matrixWorld);
      const fx = Math.sin(k.heading), fz = Math.cos(k.heading);
      tr.pts.unshift({ x: tmp.x, y: tmp.y, z: tmp.z, rx: -fz, rz: fx, life: 1 });
      if (tr.pts.length > N) tr.pts.length = N;
    }
    for (const p of tr.pts) p.life -= dt * 3.2;
    while (tr.pts.length && tr.pts[tr.pts.length - 1].life <= 0) tr.pts.pop();
    tr.mesh.visible = tr.pts.length > 1;
    if (!tr.mesh.visible) return;
    const pos = tr.mesh.geometry.attributes.position, al = tr.mesh.geometry.attributes.alpha;
    for (let i = 0; i < N; i++) {
      const p = tr.pts[Math.min(i, tr.pts.length - 1)];
      const w = 0.55 * Math.max(0, p.life) * (1 - i / N);
      pos.setXYZ(i * 2, p.x + p.rx * w, p.y, p.z + p.rz * w);
      pos.setXYZ(i * 2 + 1, p.x - p.rx * w, p.y, p.z - p.rz * w);
      const a = i < tr.pts.length ? Math.max(0, p.life) * (1 - i / N) * 0.85 : 0;
      al.setX(i * 2, a); al.setX(i * 2 + 1, a);
    }
    pos.needsUpdate = true; al.needsUpdate = true;
  }

  dispose() { for (const t of this.list.values()) { this.scene.remove(t.mesh); t.mesh.geometry.dispose(); t.mesh.material.dispose(); } this.list.clear(); }
}
