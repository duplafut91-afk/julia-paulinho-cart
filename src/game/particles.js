// Sistema de partículas em GPU (THREE.Points) com pool fixo
import * as THREE from 'three';

const VS = `
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const FS = `
varying vec4 vColor;
uniform float uSoft;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.5 - uSoft, d);
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
}`;

export class ParticleSystem {
  constructor(max = 2000, additive = true) {
    this.max = max;
    this.pos = new Float32Array(max * 3);
    this.size = new Float32Array(max);
    this.color = new Float32Array(max * 4);
    this.p = [];
    for (let i = 0; i < max; i++) this.p.push({ alive: false });
    this.free = [];
    for (let i = max - 1; i >= 0; i--) this.free.push(i);
    const g = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.sizeAttr = new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage);
    this.colAttr = new THREE.BufferAttribute(this.color, 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.posAttr);
    g.setAttribute('aSize', this.sizeAttr);
    g.setAttribute('aColor', this.colAttr);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    this.material = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS,
      uniforms: { uScale: { value: 500 }, uSoft: { value: additive ? 0.5 : 0.25 } },
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this._c0 = new THREE.Color(); this._c1 = new THREE.Color();
  }

  emit(o) {
    if (!this.free.length) return;
    const i = this.free.pop();
    const p = this.p[i];
    p.alive = true;
    p.x = o.x; p.y = o.y; p.z = o.z;
    p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0;
    p.life = p.maxLife = o.life || 0.6;
    p.s0 = o.size ?? 1; p.s1 = o.size1 ?? p.s0;
    this._c0.set(o.color ?? 0xffffff);
    this._c1.set(o.color1 ?? o.color ?? 0xffffff);
    p.r0 = this._c0.r; p.g0 = this._c0.g; p.b0 = this._c0.b;
    p.r1 = this._c1.r; p.g1 = this._c1.g; p.b1 = this._c1.b;
    p.a0 = o.alpha ?? 1; p.a1 = o.alpha1 ?? 0;
    p.grav = o.gravity || 0; p.drag = o.drag || 0;
  }

  burst(n, fn) { for (let k = 0; k < n; k++) this.emit(fn(k)); }

  update(dt, camera, viewportH) {
    this.material.uniforms.uScale.value = viewportH / (2 * Math.tan((camera.fov * Math.PI) / 360));
    for (let i = 0; i < this.max; i++) {
      const p = this.p[i];
      if (!p.alive) { this.size[i] = 0; this.color[i * 4 + 3] = 0; continue; }
      p.life -= dt;
      if (p.life <= 0) { p.alive = false; this.free.push(i); this.size[i] = 0; this.color[i * 4 + 3] = 0; continue; }
      p.vy -= p.grav * dt;
      if (p.drag) { const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy *= k; p.vz *= k; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const t = 1 - p.life / p.maxLife;
      this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
      this.size[i] = p.s0 + (p.s1 - p.s0) * t;
      this.color[i * 4] = p.r0 + (p.r1 - p.r0) * t;
      this.color[i * 4 + 1] = p.g0 + (p.g1 - p.g0) * t;
      this.color[i * 4 + 2] = p.b0 + (p.b1 - p.b0) * t;
      this.color[i * 4 + 3] = p.a0 + (p.a1 - p.a0) * t;
    }
    this.posAttr.needsUpdate = true; this.sizeAttr.needsUpdate = true; this.colAttr.needsUpdate = true;
  }

  clear() {
    for (let i = 0; i < this.max; i++) if (this.p[i].alive) { this.p[i].alive = false; this.free.push(i); }
  }
}

// Conjunto padrão: aditivo (brilho/fogo/faíscas) + normal (fumaça/poeira)
export class Effects {
  constructor(scene, quality) {
    const mul = quality === 'low' ? 0.4 : quality === 'medium' ? 0.65 : 1;
    this.glow = new ParticleSystem(Math.floor(2500 * mul), true);
    this.smoke = new ParticleSystem(Math.floor(1800 * mul), false);
    scene.add(this.glow.points); scene.add(this.smoke.points);
    this.quality = quality;
    this.scene = scene;
    // ondas circulares no chão (explosões, choque, pulo)
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.82, 1, 48).rotateX(-Math.PI / 2);
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.visible = false; m.renderOrder = 6; m.frustumCulled = false;
      scene.add(m);
      this.rings.push({ m, t: 0, dur: 1, r: 1 });
    }
    // uma luz dinâmica reaproveitada (clarões de explosão/raio). Fica sempre na cena com
    // intensidade 0 para não recompilar shaders quando acende.
    this.light = null;
    if (quality !== 'low') {
      this.light = new THREE.PointLight(0xffaa55, 0, 45, 1.6);
      this.light.position.set(0, -100, 0);
      scene.add(this.light);
      this.lightT = 0; this.lightMax = 0;
    }
  }
  update(dt, camera, h) {
    this.glow.update(dt, camera, h); this.smoke.update(dt, camera, h);
    for (const r of this.rings) {
      if (!r.m.visible) continue;
      r.t += dt;
      const u = r.t / r.dur;
      if (u >= 1) { r.m.visible = false; continue; }
      const e = 1 - Math.pow(1 - u, 3);
      r.m.scale.setScalar(0.3 + e * r.r);
      r.m.material.opacity = (1 - u) * r.a;
    }
    if (this.light && this.lightT > 0) {
      this.lightT -= dt;
      this.light.intensity = Math.max(0, this.lightT / this.lightDur) ** 2 * this.lightMax;
      if (this.lightT <= 0) this.light.intensity = 0;
    }
  }
  // ajusta o tamanho dos pontos para a câmera da vista atual (tela dividida)
  setView(camera, h) {
    const sc = h / (2 * Math.tan((camera.fov * Math.PI) / 360));
    this.glow.material.uniforms.uScale.value = sc; this.smoke.material.uniforms.uScale.value = sc;
  }
  clear() { this.glow.clear(); this.smoke.clear(); }

  groundRing(x, y, z, color, radius = 6, dur = 0.5, alpha = 0.9) {
    let r = this.rings.find((q) => !q.m.visible);
    if (!r) r = this.rings.reduce((a, b) => (a.t / a.dur > b.t / b.dur ? a : b));
    r.m.visible = true; r.t = 0; r.dur = dur; r.r = radius; r.a = alpha;
    r.m.position.set(x, y, z); r.m.material.color.set(color);
  }

  flash(x, y, z, color = 0xffaa55, intensity = 60, dur = 0.35) {
    if (!this.light) return;
    if (this.lightT > 0 && this.lightMax > intensity) return;
    this.light.position.set(x, y + 2, z); this.light.color.set(color);
    this.lightMax = intensity; this.lightT = dur; this.lightDur = dur;
  }

  explosion(x, y, z, scale = 1, tint = null) {
    const hot = tint ?? 0xffe08a, cold = tint ? tint : 0xff3d00;
    // clarão central
    this.glow.emit({ x, y: y + 1, z, life: 0.22, size: 9 * scale, size1: 3 * scale, color: 0xffffff, color1: hot, alpha: 1, alpha1: 0 });
    // bola de fogo
    this.glow.burst(Math.floor(50 * scale), () => {
      const a = Math.random() * Math.PI * 2, e = Math.random() * Math.PI - Math.PI / 2;
      const s = (8 + Math.random() * 16) * scale;
      return { x, y: y + 1, z, vx: Math.cos(a) * Math.cos(e) * s, vy: Math.abs(Math.sin(e)) * s + 3, vz: Math.sin(a) * Math.cos(e) * s, life: 0.5 + Math.random() * 0.5, size: 2.5 * scale, size1: 0.5, color: hot, color1: cold, alpha: 1, alpha1: 0, gravity: 12, drag: 2 };
    });
    // destroços incandescentes
    this.glow.burst(Math.floor(14 * scale), () => ({ x, y: y + 1, z, vx: (Math.random() - 0.5) * 26 * scale, vy: 8 + Math.random() * 12, vz: (Math.random() - 0.5) * 26 * scale, life: 0.9, size: 0.5, size1: 0.3, color: 0xffd080, color1: 0xff4000, gravity: 30 }));
    // fumaça "volumétrica": camadas que sobem, crescem e escurecem
    this.smoke.burst(Math.floor(18 * scale), (i) => ({
      x: x + (Math.random() - 0.5) * 3 * scale, y: y + 1 + (i % 3), z: z + (Math.random() - 0.5) * 3 * scale,
      vx: (Math.random() - 0.5) * 6, vy: 3 + Math.random() * 6, vz: (Math.random() - 0.5) * 6,
      life: 0.9 + Math.random() * 0.9, size: 2.4 * scale, size1: 6.5 * scale, color: i % 4 === 0 ? 0x7a6050 : 0x5a5a5a, color1: 0x3a3a3a, alpha: 0.5, alpha1: 0, drag: 1.4,
    }));
    this.groundRing(x, Math.max(0.1, y - 0.8), z, tint ?? 0xffa040, 7 * scale, 0.45);
    this.flash(x, y, z, tint ?? 0xffa040, 70 * scale, 0.4);
  }

  sparks(x, y, z, color, n = 3, spread = 4) {
    for (let k = 0; k < n; k++) this.glow.emit({ x, y, z, vx: (Math.random() - 0.5) * spread, vy: 2 + Math.random() * 4, vz: (Math.random() - 0.5) * spread, life: 0.25 + Math.random() * 0.2, size: 0.7, size1: 0.1, color, color1: color, alpha: 1, alpha1: 0, gravity: 18 });
  }

  dust(x, y, z, color = 0xc8b28a, n = 1, s = 1) {
    for (let k = 0; k < n; k++) this.smoke.emit({ x: x + (Math.random() - 0.5), y: y + 0.3, z: z + (Math.random() - 0.5), vx: (Math.random() - 0.5) * 2, vy: 1 + Math.random() * 1.5, vz: (Math.random() - 0.5) * 2, life: 0.6 + Math.random() * 0.4, size: 1.2 * s, size1: 3.2 * s, color, alpha: 0.45, alpha1: 0, drag: 2 });
  }

  ring(x, y, z, color, n = 30, speed = 14) {
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      this.glow.emit({ x, y, z, vx: Math.cos(a) * speed, vy: 0.5, vz: Math.sin(a) * speed, life: 0.45, size: 1.6, size1: 0.3, color, alpha: 1, alpha1: 0, drag: 3 });
    }
  }

  // fumaça branca do pneu (drift, freada, patinada)
  tireSmoke(x, y, z, s = 1) {
    this.smoke.emit({ x: x + (Math.random() - 0.5) * 0.6, y: y + 0.25, z: z + (Math.random() - 0.5) * 0.6, vx: (Math.random() - 0.5) * 1.5, vy: 0.8 + Math.random() * 1.2, vz: (Math.random() - 0.5) * 1.5, life: 0.6 + Math.random() * 0.4, size: 0.9 * s, size1: 2.6 * s, color: 0xe8e8ec, color1: 0xcfcfd6, alpha: 0.26, alpha1: 0, drag: 1.8 });
  }

  // partículas do terreno levantadas pelas rodas
  surface(kind, x, y, z, vx, vz, dustColor) {
    switch (kind) {
      case 'dust':
        this.smoke.emit({ x, y: y + 0.3, z, vx: vx + (Math.random() - 0.5) * 2, vy: 1 + Math.random() * 1.5, vz: vz + (Math.random() - 0.5) * 2, life: 0.7 + Math.random() * 0.5, size: 1.3, size1: 4, color: dustColor || 0xb08a5a, alpha: 0.45, alpha1: 0, drag: 2 });
        break;
      case 'sand':
        this.smoke.emit({ x, y: y + 0.3, z, vx: vx + (Math.random() - 0.5) * 3, vy: 1.5 + Math.random() * 2, vz: vz + (Math.random() - 0.5) * 3, life: 0.8, size: 1.4, size1: 4.6, color: 0xe6cf98, alpha: 0.5, alpha1: 0, drag: 1.8 });
        if (Math.random() < 0.5) this.smoke.emit({ x, y: y + 0.2, z, vx: vx * 1.5, vy: 3 + Math.random() * 2, vz: vz * 1.5, life: 0.5, size: 0.4, size1: 0.3, color: 0xd8b878, alpha: 0.9, alpha1: 0, gravity: 18 });
        break;
      case 'grass':
        this.smoke.emit({ x, y: y + 0.2, z, vx: vx + (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 3, vz: vz + (Math.random() - 0.5) * 3, life: 0.6, size: 0.45, size1: 0.35, color: Math.random() < 0.5 ? 0x4c9a2a : 0x7a5a30, alpha: 1, alpha1: 0, gravity: 16 });
        break;
      case 'snow':
        this.smoke.emit({ x, y: y + 0.3, z, vx: vx + (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 2.5, vz: vz + (Math.random() - 0.5) * 3, life: 0.9, size: 1.1, size1: 3.4, color: 0xffffff, alpha: 0.75, alpha1: 0, drag: 1.4, gravity: 3 });
        break;
      case 'ice':
        if (Math.random() < 0.3) this.glow.emit({ x, y: y + 0.15, z, vx: vx * 0.5 + (Math.random() - 0.5) * 2, vy: 1 + Math.random() * 2, vz: vz * 0.5 + (Math.random() - 0.5) * 2, life: 0.35, size: 0.35, size1: 0.1, color: 0xe8faff, gravity: 10 });
        break;
      case 'splash':
        for (let i = 0; i < 2; i++) this.smoke.emit({ x, y: y + 0.2, z, vx: vx * 0.6 + (Math.random() - 0.5) * 5, vy: 3 + Math.random() * 4, vz: vz * 0.6 + (Math.random() - 0.5) * 5, life: 0.55, size: 0.7, size1: 1.4, color: 0xd8f4ff, alpha: 0.8, alpha1: 0, gravity: 22 });
        break;
      default: break;
    }
  }

  splash(x, y, z, color = 0xbfefff, n = 40) {
    this.smoke.burst(n, () => ({ x, y, z, vx: (Math.random() - 0.5) * 10, vy: 6 + Math.random() * 10, vz: (Math.random() - 0.5) * 10, life: 0.8 + Math.random() * 0.5, size: 1.2, size1: 0.4, color, alpha: 0.9, alpha1: 0, gravity: 22 }));
  }
}
