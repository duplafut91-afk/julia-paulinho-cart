// Cenário decorativo por tema + obstáculos físicos + céu.
// Objetos repetidos usam instâncias agrupadas em "células" do mapa: cada célula é descartada
// quando está fora da câmera e troca para uma versão simplificada (LOD) quando está longe.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as T from './textures.js';
import { mulberry32 } from '../util.js';
import { wallStrip, waterMaterial } from './trackMesh.js';

// ---------- helpers de geometria com cor por vértice ----------
function colored(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  if (!g.attributes.normal) g.computeVertexNormals();
  return g;
}
function place(geo, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  geo.applyMatrix4(m);
  return geo;
}
// Junta peças e aplica "oclusão de ambiente" falsa: escurece os vértices perto do chão
function merge(parts, aoH = 1.4) {
  const g = mergeGeometries(parts.map((p) => { const q = p.clone(); for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) q.deleteAttribute(k); return q; }), false);
  if (aoH > 0) {
    const pos = g.attributes.position, col = g.attributes.color;
    for (let i = 0; i < pos.count; i++) {
      const t = Math.min(1, Math.max(0, pos.getY(i) / aoH));
      const ao = 0.5 + 0.5 * t * t * (3 - 2 * t);
      col.setXYZ(i, col.getX(i) * ao, col.getY(i) * ao, col.getZ(i) * ao);
    }
  }
  g.computeBoundingSphere();
  return g;
}
const vcMat = (opts = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, flatShading: true, ...opts });

// ---------- props (existentes) ----------
export function palmGeometry() {
  const parts = [];
  let x = 0, y = 0;
  for (let i = 0; i < 6; i++) {
    const seg = colored(new THREE.CylinderGeometry(0.42 - i * 0.04, 0.5 - i * 0.04, 1.7, 7), i % 2 ? 0x8b5a2b : 0x9c6b3a);
    const bend = i * 0.07;
    place(seg, x, y + 0.85, 0, 0, 0, -bend);
    parts.push(seg);
    x += Math.sin(bend) * 1.7; y += Math.cos(bend) * 1.7;
  }
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    const leaf = colored(new THREE.ConeGeometry(0.9, 5.2, 4), k % 2 ? 0x2e9e3a : 0x3fbf4a);
    place(leaf, 0, 2.4, 0, Math.PI / 2, 0, 0, 1, 1, 0.25);
    leaf.applyMatrix4(new THREE.Matrix4().makeRotationX(0.45));
    leaf.applyMatrix4(new THREE.Matrix4().makeRotationY(a));
    leaf.applyMatrix4(new THREE.Matrix4().makeTranslation(x, y, 0));
    parts.push(leaf);
  }
  for (let k = 0; k < 3; k++) parts.push(place(colored(new THREE.SphereGeometry(0.35, 6, 5), 0x5a3a1a), x + Math.cos(k * 2) * 0.4, y - 0.3, Math.sin(k * 2) * 0.4));
  return merge(parts);
}
function palmLow() {
  return merge([place(colored(new THREE.CylinderGeometry(0.3, 0.5, 9.5, 5), 0x8b5a2b), 0.6, 4.7, 0, 0, 0, -0.12), place(colored(new THREE.ConeGeometry(4, 1.8, 6), 0x2e9e3a), 1.3, 9.6, 0)]);
}
function rockGeometry(color = 0x8a8f99) {
  return merge([place(colored(new THREE.DodecahedronGeometry(1.4, 0), color), 0, 0.6, 0, 0.3, 0.5, 0.2, 1, 0.7, 1.1)], 1);
}
function hutGeometry() {
  return merge([
    place(colored(new THREE.BoxGeometry(5, 3, 5), 0xc89b6d), 0, 1.5, 0),
    place(colored(new THREE.ConeGeometry(4.6, 3, 4), 0xe0c068), 0, 4.5, 0, 0, Math.PI / 4, 0),
    place(colored(new THREE.BoxGeometry(1.4, 2, 0.2), 0x5a3a1a), 0, 1, 2.55),
    ...[-1, 1].flatMap((s) => [place(colored(new THREE.CylinderGeometry(0.2, 0.2, 3.2, 5), 0x6b4423), s * 2.6, 1.6, 2.6)]),
  ]);
}
function umbrellaGeometry(color) {
  return merge([
    place(colored(new THREE.CylinderGeometry(0.1, 0.1, 3.2, 5), 0xeeeeee), 0, 1.6, 0),
    place(colored(new THREE.ConeGeometry(2.2, 0.9, 8), color), 0, 3.3, 0),
    place(colored(new THREE.BoxGeometry(1.6, 0.15, 3), 0xffffff), 1.8, 0.3, 0),
  ], 0.5);
}
function tikiGeometry() {
  return merge([
    place(colored(new THREE.CylinderGeometry(1.4, 1.6, 5, 8), 0x7a4a24), 0, 2.5, 0),
    place(colored(new THREE.BoxGeometry(1.8, 0.5, 0.6), 0xffd23f), 0, 3.5, 1.2),
    place(colored(new THREE.BoxGeometry(0.5, 0.5, 0.4), 0x111111), -0.5, 3.6, 1.45),
    place(colored(new THREE.BoxGeometry(0.5, 0.5, 0.4), 0x111111), 0.5, 3.6, 1.45),
    place(colored(new THREE.BoxGeometry(1.4, 0.4, 0.4), 0xe63946), 0, 2.2, 1.45),
    place(colored(new THREE.ConeGeometry(1.8, 1.2, 8), 0x3fbf4a), 0, 5.6, 0),
  ]);
}
function lampGeometry() {
  return merge([
    place(colored(new THREE.CylinderGeometry(0.15, 0.22, 7, 6), 0x30323a), 0, 3.5, 0),
    place(colored(new THREE.BoxGeometry(0.2, 0.2, 2.4), 0x30323a), 0, 7, 1.1),
  ]);
}
function treeGeometry(color = 0x2a9d4a) {
  return merge([
    place(colored(new THREE.CylinderGeometry(0.25, 0.35, 3, 6), 0x6b4423), 0, 1.5, 0),
    place(colored(new THREE.IcosahedronGeometry(1.8, 0), color), 0, 4, 0),
  ]);
}
function spireGeometry() {
  return merge([
    place(colored(new THREE.ConeGeometry(2.6, 9, 6), 0x2b2120), 0, 4.5, 0),
    place(colored(new THREE.ConeGeometry(1.6, 6, 5), 0x3a2b28), 1.2, 3, 0.6, 0.1, 0, -0.2),
    place(colored(new THREE.TorusGeometry(2.2, 0.15, 4, 12), 0xff6a00), 0, 1.5, 0, Math.PI / 2, 0, 0),
  ], 2);
}
function deadTreeGeometry() {
  return merge([
    place(colored(new THREE.CylinderGeometry(0.2, 0.35, 5, 5), 0x1b1412), 0, 2.5, 0),
    place(colored(new THREE.CylinderGeometry(0.1, 0.18, 2.6, 4), 0x1b1412), 0.7, 4, 0, 0, 0, -0.8),
    place(colored(new THREE.CylinderGeometry(0.1, 0.18, 2.2, 4), 0x1b1412), -0.6, 3.4, 0, 0, 0, 0.9),
  ], 0);
}
function pillarGeometry() {
  return merge([
    place(colored(new THREE.CylinderGeometry(2.1, 2.3, 14, 10), 0x8b8b96), 0, 7, 0),
    place(colored(new THREE.BoxGeometry(30, 2, 6), 0x6b6b76), 0, 14.5, 0),
  ], 2);
}
function planterGeometry() {
  return merge([
    place(colored(new THREE.CylinderGeometry(1.9, 2.0, 1.2, 8), 0xb0b0b8), 0, 0.6, 0),
    place(colored(new THREE.IcosahedronGeometry(1.7, 0), 0x2a9d4a), 0, 2.2, 0),
  ]);
}

// ---------- props novos ----------
// Floresta
function giantTreeGeometry() {
  const parts = [place(colored(new THREE.CylinderGeometry(2.2, 3.4, 24, 9), 0x6b4423), 0, 12, 0)];
  for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; parts.push(place(colored(new THREE.ConeGeometry(1.4, 5, 5), 0x5a3a1c), Math.cos(a) * 3, 1.6, Math.sin(a) * 3, Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6)); }
  const greens = [0x2f7d32, 0x3a9a3c, 0x256b2a, 0x4caf50];
  [[0, 25, 0, 9], [5, 22, 3, 6.5], [-5, 23, -2, 7], [2, 29, -3, 6], [-3, 28, 4, 5.5]].forEach(([x, y, z, r], i) => parts.push(place(colored(new THREE.IcosahedronGeometry(r, 1), greens[i % 4]), x, y, z)));
  return merge(parts, 3);
}
function giantTreeLow() {
  return merge([place(colored(new THREE.CylinderGeometry(2.2, 3.2, 24, 5), 0x6b4423), 0, 12, 0), place(colored(new THREE.IcosahedronGeometry(10, 0), 0x2f7d32), 0, 26, 0)], 0);
}
function pineGeometry(snow = false) {
  const parts = [place(colored(new THREE.CylinderGeometry(0.35, 0.5, 3, 6), 0x5a3a1c), 0, 1.5, 0)];
  [[4.2, 5, 3.2], [3.3, 4.5, 6], [2.3, 4, 8.6]].forEach(([r, h, y], i) => {
    parts.push(place(colored(new THREE.ConeGeometry(r, h, 8), i % 2 ? 0x1f6b3a : 0x2a7d44), 0, y, 0));
    if (snow) parts.push(place(colored(new THREE.ConeGeometry(r * 0.75, h * 0.45, 8), 0xf4f8ff), 0, y + h * 0.3, 0));
  });
  return merge(parts, 1.5);
}
function pineLow(snow = false) {
  return merge([place(colored(new THREE.CylinderGeometry(0.4, 0.5, 3, 4), 0x5a3a1c), 0, 1.5, 0), place(colored(new THREE.ConeGeometry(4, 9, 5), snow ? 0xcfe0e8 : 0x226b3a), 0, 7, 0)], 0);
}
function bushGeometry(col = 0x3a8f3a) {
  return merge([place(colored(new THREE.IcosahedronGeometry(1.4, 0), col), 0, 1, 0), place(colored(new THREE.IcosahedronGeometry(1.1, 0), 0x4caf50), 1.1, 0.8, 0.3), place(colored(new THREE.IcosahedronGeometry(1.0, 0), 0x2e7d32), -1, 0.7, -0.4)], 1);
}
function mushroomGeometry(cap = 0xe63946, s = 1) {
  const parts = [place(colored(new THREE.CylinderGeometry(0.35 * s, 0.5 * s, 2 * s, 8), 0xf4ead0), 0, s, 0), place(colored(new THREE.SphereGeometry(1.5 * s, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), cap), 0, 1.9 * s, 0, 0, 0, 0, 1, 0.75, 1)];
  for (let k = 0; k < 6; k++) { const a = k * 1.1; parts.push(place(colored(new THREE.SphereGeometry(0.22 * s, 6, 4), 0xffffff), Math.cos(a) * 0.9 * s, 2.6 * s, Math.sin(a) * 0.9 * s)); }
  return merge(parts, 0.6);
}
function stumpGeometry() {
  return merge([place(colored(new THREE.CylinderGeometry(1.8, 2.1, 2.2, 10), 0x6b4423), 0, 1.1, 0), place(colored(new THREE.CylinderGeometry(1.75, 1.75, 0.1, 10), 0xd8b07a), 0, 2.22, 0), place(colored(new THREE.SphereGeometry(0.5, 6, 4), 0xe63946), 1.2, 2.3, 0.3)], 0.6);
}
function mossRockGeometry() {
  return merge([place(colored(new THREE.DodecahedronGeometry(1.6, 0), 0x777a70), 0, 0.9, 0, 0.3, 0.5, 0.2, 1.2, 0.9, 1.2), place(colored(new THREE.DodecahedronGeometry(1.3, 0), 0x4a8a3a), 0, 1.6, 0, 0.2, 0.3, 0, 1.2, 0.4, 1.2)], 0.8);
}
// Deserto
function cactusGeometry() {
  const c = 0x3f8f4a;
  return merge([
    place(colored(new THREE.CylinderGeometry(0.55, 0.65, 6, 8), c), 0, 3, 0),
    place(colored(new THREE.SphereGeometry(0.55, 8, 5), c), 0, 6, 0),
    place(colored(new THREE.CylinderGeometry(0.35, 0.4, 2, 7), c), 1.1, 3.2, 0, 0, 0, Math.PI / 2),
    place(colored(new THREE.CylinderGeometry(0.35, 0.38, 2.2, 7), c), 1.9, 4.3, 0),
    place(colored(new THREE.CylinderGeometry(0.33, 0.38, 1.6, 7), c), -1.0, 2.4, 0, 0, 0, Math.PI / 2),
    place(colored(new THREE.CylinderGeometry(0.32, 0.36, 1.8, 7), c), -1.7, 3.2, 0),
    place(colored(new THREE.SphereGeometry(0.25, 6, 4), 0xff5fa2), 0, 6.5, 0),
  ], 0.8);
}
function cactusLow() { return merge([place(colored(new THREE.CylinderGeometry(0.6, 0.6, 6, 5), 0x3f8f4a), 0, 3, 0)], 0); }
function mesaGeometry() {
  const parts = [];
  const bands = [0xb5603a, 0xc97a4a, 0xa4502e, 0xd88a5a, 0x9c4a2a];
  let y = 0;
  for (let i = 0; i < 5; i++) { const h = 6 + (i % 2) * 3; parts.push(place(colored(new THREE.CylinderGeometry(24 - i * 1.2, 26 - i * 1.2, h, 9), bands[i]), 0, y + h / 2, 0)); y += h; }
  return merge(parts, 0);
}
function duneGeometry() { return merge([place(colored(new THREE.SphereGeometry(20, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xe6c27e), 0, 0, 0, 0, 0, 0, 1, 0.28, 0.7)], 0); }
function boulderGeometry() { return merge([place(colored(new THREE.DodecahedronGeometry(2.4, 1), 0xb07050), 0, 1.6, 0, 0.3, 0.4, 0, 1.1, 0.8, 1)], 1); }
function windmillBase() {
  const parts = [];
  for (const [x, z] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) parts.push(place(colored(new THREE.CylinderGeometry(0.12, 0.15, 12, 4), 0x777777), x * 0.6, 6, z * 0.6, z * -0.08, 0, x * 0.08));
  parts.push(place(colored(new THREE.BoxGeometry(1, 1, 1.6), 0x888888), 0, 12, 0));
  return merge(parts, 0);
}
// Gelo
function crystalGeometry() {
  return merge([place(colored(new THREE.OctahedronGeometry(1.4, 0), 0x8fe8ff), 0, 2.6, 0, 0, 0, 0, 0.8, 2.2, 0.8), place(colored(new THREE.OctahedronGeometry(0.9, 0), 0xbff4ff), 1.1, 1.4, 0.4, 0, 0, 0.5, 0.7, 1.6, 0.7), place(colored(new THREE.OctahedronGeometry(0.8, 0), 0xa8ecff), -1, 1.2, -0.3, 0, 0, -0.4, 0.7, 1.5, 0.7)], 0);
}
function snowmanGeometry() {
  return merge([
    place(colored(new THREE.SphereGeometry(1.5, 12, 8), 0xffffff), 0, 1.3, 0),
    place(colored(new THREE.SphereGeometry(1.05, 12, 8), 0xffffff), 0, 3.3, 0),
    place(colored(new THREE.SphereGeometry(0.75, 12, 8), 0xffffff), 0, 4.8, 0),
    place(colored(new THREE.ConeGeometry(0.15, 0.8, 6), 0xff8c42), 0, 4.8, 0.95, Math.PI / 2, 0, 0),
    place(colored(new THREE.CylinderGeometry(0.55, 0.55, 0.8, 10), 0x222222), 0, 5.6, 0),
    place(colored(new THREE.TorusGeometry(0.75, 0.15, 6, 12), 0xe63946), 0, 4.15, 0, Math.PI / 2, 0, 0),
  ], 0.6);
}
function iglooGeometry() {
  return merge([place(colored(new THREE.SphereGeometry(4, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0xf4f8ff), 0, 0, 0), place(colored(new THREE.CylinderGeometry(1.4, 1.4, 2.4, 10, 1, false, 0, Math.PI), 0xe8f0ff), 0, 1.2, 4, Math.PI / 2, 0, 0)], 0.8);
}
function snowMountain() {
  return merge([place(colored(new THREE.ConeGeometry(70, 120, 8), 0x7a8aa8), 0, 55, 0), place(colored(new THREE.ConeGeometry(34, 48, 8), 0xf4f8ff), 0, 98, 0)], 0);
}
function castleGeometry() {
  const ice = 0xbfe8ff, dark = 0x8fc4e8;
  const parts = [place(colored(new THREE.BoxGeometry(50, 26, 34), ice), 0, 13, 0)];
  for (const [x, z, h] of [[-25, -17, 44], [25, -17, 44], [-25, 17, 40], [25, 17, 40], [0, 0, 60]]) {
    parts.push(place(colored(new THREE.CylinderGeometry(6, 7, h, 10), dark), x, h / 2, z));
    parts.push(place(colored(new THREE.ConeGeometry(8, 16, 10), 0x5aa8e0), x, h + 8, z));
  }
  return merge(parts, 0);
}
// Ilha
function volcanoGeometry(scale = 1) {
  return merge([
    place(colored(new THREE.CylinderGeometry(18 * scale, 75 * scale, 110 * scale, 20, 6), 0x3a2622), 0, 53 * scale, 0),
    place(colored(new THREE.CylinderGeometry(20 * scale, 24 * scale, 6 * scale, 20), 0x2a1a18), 0, 109 * scale, 0),
    place(colored(new THREE.CylinderGeometry(74 * scale, 90 * scale, 10, 20), 0x3f8f3a), 0, 2, 0),
  ], 0);
}
// Metrópole
function holoPillarGeometry() {
  return merge([place(colored(new THREE.CylinderGeometry(1.4, 1.8, 3.2, 8), 0x2a2840), 0, 1.6, 0), place(colored(new THREE.CylinderGeometry(1.5, 1.5, 0.3, 8), 0x3ee0ff), 0, 3.3, 0)], 0.5);
}
function towerGeometry() {
  return merge([place(colored(new THREE.CylinderGeometry(0.6, 1.2, 10, 6), 0x2a2840), 0, 5, 0), place(colored(new THREE.SphereGeometry(1.4, 10, 8), 0xff2a6d), 0, 10.5, 0)], 0);
}

// ---------- instâncias ----------
function instanced(geo, material, transforms, { cast = true, receive = false } = {}) {
  const m = new THREE.InstancedMesh(geo, material, Math.max(1, transforms.length));
  const d = new THREE.Object3D();
  transforms.forEach((t, i) => {
    d.position.set(t.x, t.y || 0, t.z);
    d.rotation.set(0, t.ry || 0, 0);
    d.scale.setScalar(t.s || 1);
    if (t.sy) d.scale.y = (t.s || 1) * t.sy;
    d.updateMatrix(); m.setMatrixAt(i, d.matrix);
  });
  m.count = transforms.length;
  m.castShadow = cast; m.receiveShadow = receive;
  m.computeBoundingSphere();
  return m;
}

// Gerenciador de nível de detalhe por célula do mapa (roda antes de desenhar cada vista)
export class LodSet {
  constructor(quality) {
    this.cells = [];
    this.near = quality === 'low' ? 55 : quality === 'medium' ? 95 : 150;
  }
  add(cell) { this.cells.push(cell); }
  update(camera, far) {
    const cx = camera.position.x, cz = camera.position.z;
    for (const c of this.cells) {
      const d = Math.hypot(c.x - cx, c.z - cz) - c.r;
      const near = d < (c.near || this.near);
      const vis = d < far;
      if (c.lo) { c.hi.visible = near; c.lo.visible = !near && vis; } else c.hi.visible = vis;
    }
  }
}

const CELL = 150;
// Espalha instâncias por células (culling + LOD). geoLo pode ser null.
function chunked(group, lod, geo, geoLo, material, transforms, opts = {}) {
  if (!transforms.length) return;
  const cells = new Map();
  for (const t of transforms) {
    const k = Math.floor(t.x / CELL) + ',' + Math.floor(t.z / CELL);
    let c = cells.get(k); if (!c) { c = []; cells.set(k, c); } c.push(t);
  }
  for (const list of cells.values()) {
    const hi = instanced(geo, material, list, opts);
    group.add(hi);
    let lo = null;
    if (geoLo && lod) { lo = instanced(geoLo, material, list, { ...opts, cast: false }); lo.visible = false; group.add(lo); }
    if (lod) {
      const bs = hi.boundingSphere;
      lod.add({ hi, lo, x: bs.center.x, z: bs.center.z, r: bs.radius, near: opts.near });
    }
  }
}

// manchas escuras sob objetos grandes (oclusão de ambiente de contato)
function contactShadows(group, transforms, size) {
  if (!transforms.length) return;
  const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: T.softShadowTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, color: 0x000000, opacity: 0.85 }), transforms.length);
  const d = new THREE.Object3D();
  transforms.forEach((t, i) => { d.position.set(t.x, (t.y || 0) + 0.04, t.z); d.rotation.set(0, 0, 0); d.scale.setScalar(size * (t.s || 1)); d.updateMatrix(); m.setMatrixAt(i, d.matrix); });
  m.renderOrder = 1;
  m.computeBoundingSphere();
  group.add(m);
}

// Espalha posições ao redor da pista com folga mínima da via
function scatter(track, rng, count, dMin, dMax, clear, extraCheck) {
  const out = [];
  let tries = 0;
  while (out.length < count && tries < count * 25) {
    tries++;
    const i = Math.floor(rng() * track.n);
    const t = track.indexToT(i);
    if (track.isBridge(t) || track.bridges.some((b) => track.inRange(t, b.t0 - 0.02, b.t1 + 0.02))) continue;
    if (track.isGap(t, 30)) continue;
    const side = rng() < 0.5 ? -1 : 1;
    const d = dMin + rng() * (dMax - dMin);
    const x = track.px[i] - track.tz[i] * side * d;
    const z = track.pz[i] + track.tx[i] * side * d;
    const dr = track.distanceToRoads(x, z);
    if (dr < clear) continue;
    if (extraCheck && !extraCheck(x, z)) continue;
    out.push({ x, z, ry: rng() * Math.PI * 2, s: 0.8 + rng() * 0.6, i, side });
  }
  return out;
}

// posições em anel distante (montanhas, ilhas, prédios)
function ring(track, rng, count, r0, r1, extra = {}) {
  const b = track.bounds();
  const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
  const R = Math.max(b.maxX - b.minX, b.maxZ - b.minZ) / 2;
  const out = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + rng() * 0.2;
    const r = R + r0 + rng() * (r1 - r0);
    out.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, ry: rng() * 6, s: 1 + rng() * 1.2, ...extra });
  }
  return out;
}

// ---------- obstáculos ----------
export function buildObstacles(track) {
  const group = new THREE.Group();
  const list = [];
  const geos = {
    tiki: tikiGeometry(), rock: rockGeometry(0x8a8f99), pillar: pillarGeometry(), planter: planterGeometry(), spire: spireGeometry(),
    stump: stumpGeometry(), mossrock: mossRockGeometry(), cactus: cactusGeometry(), boulder: boulderGeometry(), crystal: crystalGeometry(),
    snowman: snowmanGeometry(), holopillar: holoPillarGeometry(),
  };
  const material = vcMat();
  const glowMat = vcMat({ emissive: 0x3ee0ff, emissiveIntensity: 0.6, roughness: 0.2, metalness: 0.3, flatShading: true });
  const shadows = [];
  for (const o of track.def.obstacles || []) {
    const f = track.frameAt(o.t);
    const x = f.x + f.rx * o.lat * track.halfW, z = f.z + f.rz * o.lat * track.halfW;
    const m = new THREE.Mesh(geos[o.type] || geos.rock, o.type === 'crystal' || o.type === 'holopillar' ? glowMat : material);
    m.position.set(x, 0, z);
    m.rotation.y = f.heading;
    if (o.type === 'rock') m.scale.set(1.6, 1.4, 1.6);
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
    list.push({ x, z, r: o.r, type: o.type });
    shadows.push({ x, z, s: o.r * 2.6 });
  }
  contactShadows(group, shadows, 1);
  return { group, list };
}

// ---------- céu ----------
export function buildSky(def) {
  const group = new THREE.Group();
  const g = new THREE.SphereGeometry(1800, 32, 16);
  const sunDir = new THREE.Vector3(-60, 110, -40).normalize();
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(def.sky.top) }, bottom: { value: new THREE.Color(def.sky.bottom) }, sunDir: { value: sunDir }, sunCol: { value: new THREE.Color(def.sky.sun) }, sunAmt: { value: def.night ? 0.0 : 1.0 } },
    // centrado na câmera e desenhado no fundo do depth: nunca é cortado pelo 'far' reduzido do celular
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); vec3 d = (viewMatrix * vec4(position, 0.0)).xyz; vec4 p = projectionMatrix * vec4(d, 1.0); gl_Position = p.xyww; gl_Position.z *= 0.99999; }',
    fragmentShader: `uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;
      void main(){ float h = clamp(vP.y*1.6+0.15,0.0,1.0); vec3 c = mix(bottom, top, pow(h,0.8));
        float s = max(dot(normalize(vP), sunDir), 0.0);
        c += sunCol * (pow(s, 800.0) * 2.5 + pow(s, 12.0) * 0.25) * sunAmt;
        gl_FragColor = vec4(c,1.0); }`,
  });
  const sky = new THREE.Mesh(g, m);
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  group.add(sky);
  // aurora boreal (faixas ondulantes animadas)
  if (def.fx && def.fx.aurora) {
    const am = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      uniforms: { time: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; vec3 d = (viewMatrix * vec4(position, 0.0)).xyz; vec4 p = projectionMatrix * vec4(d, 1.0); gl_Position = p.xyww; gl_Position.z *= 0.99998; }',
      fragmentShader: `uniform float time; varying vec2 vUv;
        void main(){ float w = sin(vUv.x*18.0 + time*0.6)*0.5+0.5; float w2 = sin(vUv.x*41.0 - time*0.9)*0.5+0.5;
          float band = smoothstep(0.0,0.35,vUv.y) * (1.0-smoothstep(0.45,1.0,vUv.y));
          vec3 c = mix(vec3(0.1,1.0,0.55), vec3(0.6,0.3,1.0), vUv.y + w2*0.2);
          gl_FragColor = vec4(c * band * (0.35 + 0.65*w) * 0.55, 1.0); }`,
    });
    for (let k = 0; k < 2; k++) {
      const geo = new THREE.CylinderGeometry(1500, 1500, 380, 64, 1, true, k * 2.2, 2.4);
      const a = new THREE.Mesh(geo, am);
      a.position.y = 520 + k * 90;
      a.frustumCulled = false; a.renderOrder = -1;
      group.add(a);
    }
    group.userData.aurora = am;
  }
  return group;
}

// ---------- cenário por tema ----------
export function buildScenery(track, quality) {
  const group = new THREE.Group();
  const anim = { smoke: [], spin: [], neon: [], embers: null, movers: [], waterN: [], falls: [], mist: [], hover: [] };
  const lod = new LodSet(quality);
  const def = track.def;
  const rng = mulberry32(def.id.length * 1013 + 7);
  const density = quality === 'low' ? 0.45 : quality === 'medium' ? 0.75 : 1;
  const material = vcMat();
  const ctx = { group, anim, lod, def, rng, density, material, track, quality, bandW: 60 };
  const fn = THEMES[def.theme];
  if (fn) fn(ctx);
  return { group, anim, lod };
}

const THEMES = {
  tropical(c) {
    const { group, lod, rng, density, material, track } = c;
    const bandW = c.bandW;
    const palms = scatter(track, rng, Math.floor(170 * density), track.wallDist + 3, bandW - 6, track.wallDist - track.halfW + 2.5);
    chunked(group, lod, palmGeometry(), palmLow(), material, palms.map((p) => ({ ...p, s: 0.9 + rng() * 0.6 })));
    const rocks = scatter(track, rng, Math.floor(50 * density), track.wallDist + 2, bandW - 4, track.wallDist - track.halfW + 2);
    chunked(group, lod, rockGeometry(0x9a9488), null, material, rocks);
    const huts = scatter(track, rng, 9, track.wallDist + 10, bandW - 10, track.wallDist - track.halfW + 8);
    chunked(group, lod, hutGeometry(), null, material, huts.map((h) => ({ ...h, s: 1 })));
    contactShadows(group, huts, 9);
    grassTufts(c, 1100);
    [0xe63946, 0xffb703, 0x4cc9f0, 0x9b5de5].forEach((col) => {
      const um = scatter(track, rng, 6, track.wallDist + 4, bandW - 8, track.wallDist - track.halfW + 3);
      chunked(group, lod, umbrellaGeometry(col), null, material, um.map((u) => ({ ...u, s: 1 })));
    });
    const islandGeo = merge([place(colored(new THREE.ConeGeometry(30, 24, 9), 0x3f8f3a), 0, 8, 0), place(colored(new THREE.CylinderGeometry(34, 38, 3, 10), 0xecd59a), 0, -0.5, 0)], 0);
    group.add(instanced(islandGeo, material, ring(track, rng, 9, 260, 520), { cast: false }));
    lighthouse(c);
    boats(c, 7);
  },

  urban(c) {
    const { group, anim, lod, rng, density, material, track } = c;
    const groups = [[], [], [], []];
    const rects = [];
    const placeBuilding = (x, z, w, d, h, ry) => {
      const g = new THREE.BoxGeometry(w, h, d);
      const uv = g.attributes.uv;
      for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) {
        const vi = f * 4 + k;
        let u = uv.getX(vi), v = uv.getY(vi);
        if (f === 2 || f === 3) { u *= 0.01; v *= 0.01; } else { u *= (f < 2 ? d : w) / 10; v *= h / 14; }
        uv.setXY(vi, u, v);
      }
      place(g, x, h / 2, z, 0, ry, 0);
      groups[Math.floor(rng() * 4)].push(g);
    };
    for (let i = 0; i < track.n; i += 14) {
      for (const side of [-1, 1]) {
        if (rng() < 0.15) continue;
        const w = 14 + rng() * 16, d = 14 + rng() * 14;
        const h = 18 + rng() * rng() * 90;
        const off = track.wallDist + 9 + d / 2 + rng() * 10;
        const x = track.px[i] - track.tz[i] * side * off, z = track.pz[i] + track.tx[i] * side * off;
        const rad = Math.hypot(w, d) / 2;
        if (track.distanceToRoads(x, z) < rad + 8) continue;
        if (rects.some((r) => Math.hypot(r.x - x, r.z - z) < (r.rad + rad) * 0.8)) continue;
        rects.push({ x, z, rad });
        placeBuilding(x, z, w, d, h, Math.atan2(track.tx[i], track.tz[i]));
        if (rng() < 0.22) neonSign(c, x, z, w, h, Math.atan2(track.tx[i], track.tz[i]) + Math.PI / 2);
      }
    }
    const b = track.bounds();
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    for (let i = 0; i < 70; i++) {
      const a = (i / 70) * Math.PI * 2;
      const r = 420 + rng() * 200;
      placeBuilding(cx + Math.cos(a) * r, cz + Math.sin(a) * r, 25 + rng() * 25, 25 + rng() * 25, 60 + rng() * 140, -a);
    }
    groups.forEach((gs, k) => {
      if (!gs.length) return;
      const mm = new THREE.MeshStandardMaterial({ map: T.windowsTexture(k + 1, true), emissive: 0xffffff, emissiveMap: T.emissiveWindows(k + 1), emissiveIntensity: 1.1, roughness: 0.5, metalness: 0.2 });
      cellMeshes(group, lod, gs, mm, true);
    });
    streetLamps(c, 0xffe9a8);
    const trees = scatter(track, rng, Math.floor(40 * density), track.wallDist + 2, track.wallDist + 6, track.wallDist - track.halfW + 1);
    chunked(group, lod, treeGeometry(0x2a9d4a), null, material, trees);
    starsAndMoon(c);
    void anim;
  },

  volcano(c) {
    const { group, anim, lod, rng, density, material, track } = c;
    const bandW = c.bandW;
    const spires = scatter(track, rng, Math.floor(70 * density), track.wallDist + 3, bandW - 5, track.wallDist - track.halfW + 3);
    chunked(group, lod, spireGeometry(), null, material, spires.map((s) => ({ ...s, s: 0.7 + rng() * 1.2, sy: 0.8 + rng() * 1.6 })));
    const trees = scatter(track, rng, Math.floor(50 * density), track.wallDist + 3, bandW - 5, track.wallDist - track.halfW + 2);
    chunked(group, lod, deadTreeGeometry(), null, material, trees);
    const rocks = scatter(track, rng, Math.floor(60 * density), track.wallDist + 2, bandW - 3, track.wallDist - track.halfW + 2);
    chunked(group, lod, rockGeometry(0x3a2b28), null, material, rocks);
    const pools = scatter(track, rng, 14, track.wallDist + 8, bandW - 10, track.wallDist - track.halfW + 6);
    const lavaTex = T.lavaTexture();
    const poolMat = new THREE.MeshStandardMaterial({ map: lavaTex, emissive: 0xff5a00, emissiveMap: lavaTex, emissiveIntensity: 1.4 });
    group.add(instanced(new THREE.CircleGeometry(4, 14).rotateX(-Math.PI / 2).translate(0, 0.06, 0), poolMat, pools, { cast: false }));
    volcano(c, 40, 40, 1, false);
    group.add(instanced(merge([place(colored(new THREE.ConeGeometry(70, 110, 8), 0x2a1a18), 0, 50, 0)], 0), material, ring(track, rng, 26, 260, 460, { sy: 1 }), { cast: false }));
    void anim;
  },

  // ---------------- FLORESTA ----------------
  forest(c) {
    const { group, anim, lod, rng, density, material, track, def } = c;
    const giants = scatter(track, rng, Math.floor(46 * density), track.wallDist + 9, 80, track.wallDist - track.halfW + 6);
    chunked(group, lod, giantTreeGeometry(), giantTreeLow(), material, giants.map((g) => ({ ...g, s: 0.8 + rng() * 0.5 })), { near: 220 });
    contactShadows(group, giants, 12);
    const pines = scatter(track, rng, Math.floor(160 * density), track.wallDist + 3, 70, track.wallDist - track.halfW + 2.5);
    chunked(group, lod, pineGeometry(false), pineLow(false), material, pines.map((p) => ({ ...p, s: 0.8 + rng() * 0.7 })));
    const bushes = scatter(track, rng, Math.floor(120 * density), track.wallDist + 1.5, 40, track.wallDist - track.halfW + 1);
    chunked(group, lod, bushGeometry(), null, material, bushes);
    const shrooms = scatter(track, rng, Math.floor(40 * density), track.wallDist + 2, 30, track.wallDist - track.halfW + 1.5);
    const glowShroom = vcMat({ emissive: 0xff4060, emissiveIntensity: 0.25 });
    chunked(group, lod, mushroomGeometry(0xe63946, 1), null, glowShroom, shrooms.map((s) => ({ ...s, s: 0.6 + rng() * 1.2 })));
    const rocks = scatter(track, rng, Math.floor(40 * density), track.wallDist + 2, 60, track.wallDist - track.halfW + 2);
    chunked(group, lod, mossRockGeometry(), null, material, rocks);
    // colinas distantes
    group.add(instanced(merge([place(colored(new THREE.SphereGeometry(90, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0x2f6b34), 0, -10, 0)], 0), material, ring(track, rng, 18, 250, 420, { sy: 0.7 }), { cast: false }));
    group.add(instanced(pineLow(false), material, ring(track, rng, 120, 140, 260).map((p) => ({ ...p, s: 2 + rng() * 1.5 })), { cast: false }));
    // copa de folhas sobre o tronco-túnel
    for (const tu of track.tunnels) {
      const f = track.frameAt((tu.t0 + tu.t1) / 2);
      const R = track.wallDist;
      const crown = new THREE.Mesh(merge([
        place(colored(new THREE.IcosahedronGeometry(22, 1), 0x2f7d32), 0, R * 0.75 + 20, 0), place(colored(new THREE.IcosahedronGeometry(16, 1), 0x3a9a3c), 13, R * 0.75 + 14, 7),
        place(colored(new THREE.IcosahedronGeometry(15, 1), 0x256b2a), -13, R * 0.75 + 15, -6),
      ], 0), material);
      crown.position.set(f.x, 0, f.z);
      crown.rotation.y = f.heading;
      crown.castShadow = true;
      group.add(crown);
    }
    // cachoeira ao lado do rio (ponte)
    for (const b of track.bridges) {
      const f = track.frameAt((b.t0 + b.t1) / 2);
      const side = -1;
      const cx = f.x + f.rx * side * 62, cz = f.z + f.rz * side * 62;
      const cliff = new THREE.Mesh(merge([place(colored(new THREE.BoxGeometry(46, 34, 26), 0x6b6f66), 0, 15, 0), place(colored(new THREE.DodecahedronGeometry(14, 0), 0x5f8a4a), -12, 32, 4), place(colored(new THREE.DodecahedronGeometry(12, 0), 0x4f7a3a), 14, 31, -3)], 0), material);
      cliff.position.set(cx + f.rx * side * 10, -3, cz + f.rz * side * 10); cliff.rotation.y = f.heading; cliff.castShadow = true;
      group.add(cliff);
      const fallT = T.waterfallTexture().clone(); fallT.needsUpdate = true; fallT.wrapS = fallT.wrapT = THREE.RepeatWrapping; fallT.repeat.set(2, 1.5);
      const fall = new THREE.Mesh(new THREE.PlaneGeometry(14, 32), new THREE.MeshStandardMaterial({ map: fallT, transparent: true, opacity: 0.9, emissive: 0x6fd0f0, emissiveIntensity: 0.25, side: THREE.DoubleSide, roughness: 0.1 }));
      fall.position.set(f.x + f.rx * side * 58.6, 13, f.z + f.rz * side * 58.6);
      fall.rotation.y = Math.atan2(-f.rx * side, -f.rz * side); // virada para a pista
      group.add(fall);
      anim.falls.push(fallT);
      anim.mist.push({ x: f.x + f.rx * side * 56, y: 0, z: f.z + f.rz * side * 56 });
    }
    // raios de luz entre as árvores (aditivos, baratos)
    const shaftMat = new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0.035, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const shafts = scatter(track, rng, Math.floor(12 * density), track.wallDist + 18, 60, 16);
    const sg = new THREE.CylinderGeometry(1.5, 5, 40, 8, 1, true).translate(0, 20, 0).rotateZ(0.35);
    const si = instanced(sg, shaftMat, shafts, { cast: false });
    si.renderOrder = 4;
    group.add(si);
    secretBushes(c);
    grassTufts(c, 1600, 0xd8f0c0);
    void def;
  },

  // ---------------- DESERTO ----------------
  desert(c) {
    const { group, anim, lod, rng, density, material, track, def } = c;
    const cacti = scatter(track, rng, Math.floor(110 * density), track.wallDist + 3, 80, track.wallDist - track.halfW + 2);
    chunked(group, lod, cactusGeometry(), cactusLow(), material, cacti.map((p) => ({ ...p, s: 0.7 + rng() * 0.8 })));
    const boulders = scatter(track, rng, Math.floor(50 * density), track.wallDist + 2, 70, track.wallDist - track.halfW + 2);
    chunked(group, lod, boulderGeometry(), null, material, boulders);
    const dunes = scatter(track, rng, Math.floor(40 * density), track.wallDist + 30, 160, 30);
    chunked(group, lod, duneGeometry(), null, material, dunes.map((d) => ({ ...d, s: 0.8 + rng() * 1.4 })), { cast: false, receive: true, near: 400 });
    // mesas (morros de topo chato) no horizonte
    group.add(instanced(mesaGeometry(), material, ring(track, rng, 16, 160, 380, { sy: 1 }).map((m) => ({ ...m, s: 1 + rng() * 1.5 })), { cast: false }));
    // paredões do cânion
    if (def.canyon) {
      const { px, pz, n } = track;
      const i0 = Math.floor(def.canyon.t0 * n), i1 = Math.ceil(def.canyon.t1 * n);
      const skip = (i) => !(i >= i0 && i <= i1) || track.isGap(track.indexToT(i), 0);
      const rockM = new THREE.MeshStandardMaterial({ map: T.groundTexture('canyon'), normalMap: c.quality !== 'low' ? T.groundNormal('canyon') : null, roughness: 0.95, side: THREE.DoubleSide });
      for (const s of [-1, 1]) {
        const w1 = new THREE.Mesh(wallStrip(px, pz, n, true, s * (track.wallDist + 0.4), 22, { skip, vScale: 14 }), rockM);
        w1.castShadow = true; w1.receiveShadow = true; group.add(w1);
        const w2 = new THREE.Mesh(wallStrip(px, pz, n, true, s * (track.wallDist + 9), 38, { skip, vScale: 18 }), rockM);
        w2.castShadow = true; group.add(w2);
        // topo dos paredões
        const top = [];
        for (let i = i0; i <= i1; i += 6) top.push({ x: px[i] - track.tz[i] * s * (track.wallDist + 5), y: 20 + rng() * 4, z: pz[i] + track.tx[i] * s * (track.wallDist + 5), ry: rng() * 6, s: 3 + rng() * 2 });
        group.add(instanced(merge([place(colored(new THREE.DodecahedronGeometry(1.6, 0), 0xb5603a), 0, 0, 0)], 0), material, top, { cast: true }));
      }
      // ponte quebrada no vão do cânion (só decoração)
    }
    // cata-ventos (animados)
    const mills = scatter(track, rng, 5, track.wallDist + 12, 50, 10);
    const base = windmillBase();
    const bladeGeo = merge([0, 1, 2, 3, 4, 5].map((k) => place(colored(new THREE.BoxGeometry(0.5, 3.2, 0.08), 0xdddddd), 0, 1.6, 0, 0, 0, 0).applyMatrix4(new THREE.Matrix4().makeRotationZ(k * Math.PI / 3))), 0);
    for (const m of mills) {
      const b = new THREE.Mesh(base, material); b.position.set(m.x, 0, m.z); b.rotation.y = m.ry; b.castShadow = true; group.add(b);
      const blades = new THREE.Mesh(bladeGeo, material); blades.position.set(m.x + Math.sin(m.ry) * 0.9, 12, m.z + Math.cos(m.ry) * 0.9); blades.rotation.y = m.ry;
      group.add(blades); anim.spin.push({ obj: blades, axis: 'z', speed: 2 + rng() * 2 });
    }
    // ossada e placas de estrada
    const signs = scatter(track, rng, 6, track.wallDist + 2, track.wallDist + 4, track.wallDist - track.halfW + 1);
    for (const s of signs) {
      const p = new THREE.Mesh(merge([place(colored(new THREE.CylinderGeometry(0.12, 0.12, 3, 5), 0x6b4423), 0, 1.5, 0), place(colored(new THREE.BoxGeometry(2.2, 1, 0.1), 0xffd23f), 0, 3, 0)], 0.5), material);
      p.position.set(s.x, 0, s.z); p.rotation.y = s.ry; group.add(p);
    }
    secretBushes(c, 0xb08a50);
    void anim;
  },

  // ---------------- GELO ----------------
  ice(c) {
    const { group, anim, lod, rng, density, material, track, def } = c;
    const pines = scatter(track, rng, Math.floor(170 * density), track.wallDist + 3, 75, track.wallDist - track.halfW + 2.5);
    chunked(group, lod, pineGeometry(true), pineLow(true), material, pines.map((p) => ({ ...p, s: 0.8 + rng() * 0.8 })));
    const crysMat = vcMat({ emissive: 0x5fd8ff, emissiveIntensity: 0.45, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.9 });
    const crystals = scatter(track, rng, Math.floor(40 * density), track.wallDist + 2, 50, track.wallDist - track.halfW + 2);
    chunked(group, lod, crystalGeometry(), null, crysMat, crystals.map((p) => ({ ...p, s: 0.8 + rng() * 1.4 })));
    const igloos = scatter(track, rng, 6, track.wallDist + 10, 45, 10);
    chunked(group, lod, iglooGeometry(), null, material, igloos.map((p) => ({ ...p, s: 1 })));
    const snowmen = scatter(track, rng, Math.floor(10 * density), track.wallDist + 3, 30, track.wallDist - track.halfW + 2);
    chunked(group, lod, snowmanGeometry(), null, material, snowmen.map((p) => ({ ...p, s: 0.8 })));
    group.add(instanced(snowMountain(), material, ring(track, rng, 22, 230, 420, { sy: 1 }).map((m) => ({ ...m, s: 1 + rng() * 1.2 })), { cast: false }));
    // castelo de gelo do "reino"
    const b = track.bounds();
    const castle = new THREE.Mesh(castleGeometry(), vcMat({ roughness: 0.2, metalness: 0.1, emissive: 0x3a8ad8, emissiveIntensity: 0.15 }));
    castle.position.set((b.minX + b.maxX) / 2 + 40, 0, b.maxZ + 150); castle.rotation.y = Math.PI;
    group.add(castle);
    // lago congelado (disco de gelo sob o trecho do lago)
    if (def.lake) {
      const f = track.frameAt((def.lake.t0 + def.lake.t1) / 2);
      const len = (def.lake.t1 - def.lake.t0) * track.length;
      const iceT = T.groundTexture('ice').clone(); iceT.needsUpdate = true; iceT.wrapS = iceT.wrapT = THREE.RepeatWrapping; iceT.repeat.set(6, 6);
      const lake = new THREE.Mesh(new THREE.CircleGeometry(len * 0.62, 40), new THREE.MeshStandardMaterial({ map: iceT, color: 0xd8f4ff, roughness: 0.05, metalness: 0.15, envMapIntensity: 2 }));
      lake.rotation.x = -Math.PI / 2; lake.position.set(f.x, -0.03, f.z); lake.receiveShadow = true;
      group.add(lake);
    }
    secretBushes(c, 0xeef4ff);
    void anim;
  },

  // ---------------- ILHA ----------------
  island(c) {
    const { group, anim, lod, rng, density, material, track, def } = c;
    const bandW = c.bandW;
    const palms = scatter(track, rng, Math.floor(180 * density), track.wallDist + 3, bandW - 6, track.wallDist - track.halfW + 2.5);
    chunked(group, lod, palmGeometry(), palmLow(), material, palms.map((p) => ({ ...p, s: 0.9 + rng() * 0.7 })));
    const bushes = scatter(track, rng, Math.floor(90 * density), track.wallDist + 2, bandW - 4, track.wallDist - track.halfW + 1);
    chunked(group, lod, bushGeometry(0x2e8b3a), null, material, bushes);
    const rocks = scatter(track, rng, Math.floor(40 * density), track.wallDist + 2, bandW - 4, track.wallDist - track.halfW + 2);
    chunked(group, lod, rockGeometry(0x6a5a50), null, material, rocks);
    const huts = scatter(track, rng, 8, track.wallDist + 10, bandW - 10, track.wallDist - track.halfW + 8);
    chunked(group, lod, hutGeometry(), null, material, huts.map((h) => ({ ...h, s: 1 })));
    contactShadows(group, huts, 9);
    [0xff5fa2, 0xffd23f, 0x06d6a0].forEach((col) => {
      const um = scatter(track, rng, 5, track.wallDist + 4, bandW - 8, track.wallDist - track.halfW + 3);
      chunked(group, lod, umbrellaGeometry(col), null, material, um.map((u) => ({ ...u, s: 1 })));
    });
    const v = def.volcano || { x: 0, z: 0 };
    volcano(c, v.x, v.z, 0.75, true);
    // palmeiras no miolo da ilha
    const center = [];
    for (let i = 0; i < 60 * density; i++) {
      const a = rng() * Math.PI * 2, r = 70 + rng() * 60;
      const x = v.x + Math.cos(a) * r, z = v.z + Math.sin(a) * r;
      if (track.distanceToRoads(x, z) > 22) center.push({ x, z, ry: rng() * 6, s: 1 + rng() * 0.6 });
    }
    chunked(group, lod, palmGeometry(), palmLow(), material, center);
    const islandGeo = merge([place(colored(new THREE.ConeGeometry(30, 24, 9), 0x3f8f3a), 0, 8, 0), place(colored(new THREE.CylinderGeometry(34, 38, 3, 10), 0xecd59a), 0, -0.5, 0)], 0);
    group.add(instanced(islandGeo, material, ring(track, rng, 8, 280, 520), { cast: false }));
    boats(c, 9);
    grassTufts(c, 1100);
    lighthouse(c);
    secretBushes(c, 0x2e8b3a);
    void anim;
  },

  // ---------------- METRÓPOLE ----------------
  metro(c) {
    const { group, anim, lod, rng, density, material, track } = c;
    const groups = [[], [], []];
    const rects = [];
    const addTower = (x, z, w, d, h, ry, round) => {
      const g = round ? new THREE.CylinderGeometry(w / 2, w / 2 * 1.1, h, 12) : new THREE.BoxGeometry(w, h, d);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (round ? w * 3 : w) / 10, uv.getY(i) * h / 16);
      place(g, x, h / 2, z, 0, ry, 0);
      groups[Math.floor(rng() * 3)].push(g.index ? g.toNonIndexed() : g);
    };
    for (let i = 0; i < track.n; i += 12) {
      for (const side of [-1, 1]) {
        if (rng() < 0.12) continue;
        const w = 12 + rng() * 14, d = 12 + rng() * 14;
        const h = 30 + rng() * rng() * 160;
        const off = track.wallDist + 10 + d / 2 + rng() * 8;
        const x = track.px[i] - track.tz[i] * side * off, z = track.pz[i] + track.tx[i] * side * off;
        const rad = Math.hypot(w, d) / 2;
        if (track.distanceToRoads(x, z) < rad + 8) continue;
        if (track.isGap(track.indexToT(i), 40)) continue;
        if (rects.some((r) => Math.hypot(r.x - x, r.z - z) < (r.rad + rad) * 0.85)) continue;
        rects.push({ x, z, rad });
        addTower(x, z, w, d, h, Math.atan2(track.tx[i], track.tz[i]), rng() < 0.25);
        if (rng() < 0.3) neonSign(c, x, z, w, h, Math.atan2(track.tx[i], track.tz[i]) + Math.PI / 2);
      }
    }
    const b = track.bounds();
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    for (let i = 0; i < 80; i++) { const a = (i / 80) * Math.PI * 2; const r = 440 + rng() * 220; addTower(cx + Math.cos(a) * r, cz + Math.sin(a) * r, 25 + rng() * 25, 25 + rng() * 25, 90 + rng() * 220, -a, rng() < 0.3); }
    groups.forEach((gs, k) => {
      if (!gs.length) return;
      const mm = new THREE.MeshStandardMaterial({ map: T.futureWindows(k + 1), emissive: 0xffffff, emissiveMap: T.futureEmissive(k + 1), emissiveIntensity: 1.2, roughness: 0.25, metalness: 0.6 });
      cellMeshes(group, lod, gs, mm, true);
    });
    // arcos de néon sobre a pista
    const arcCols = [0x3ee0ff, 0xff2a6d, 0xb388ff];
    arcCols.forEach((col, k) => {
      const list = [];
      for (let i = k * 30; i < track.n; i += 90) {
        const t = track.indexToT(i);
        if (track.isTunnel(t) || track.isGap(t, 20)) continue;
        list.push({ x: track.px[i], z: track.pz[i], ry: Math.atan2(track.tx[i], track.tz[i]) + Math.PI / 2, s: 1 });
      }
      const geo = new THREE.TorusGeometry(track.wallDist + 1, 0.35, 6, 24, Math.PI);
      group.add(instanced(geo, new THREE.MeshBasicMaterial({ color: col }), list, { cast: false }));
    });
    streetLamps(c, 0x7cf5ff);
    // hologramas giratórios
    const holoMat = new THREE.MeshBasicMaterial({ color: 0x3ee0ff, wireframe: true, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
    const holos = scatter(track, rng, 8, track.wallDist + 6, track.wallDist + 14, 5);
    for (const h of holos) {
      const base = new THREE.Mesh(towerGeometry(), material); base.position.set(h.x, 0, h.z); group.add(base);
      const holo = new THREE.Mesh(rng() < 0.5 ? new THREE.IcosahedronGeometry(3.5, 0) : new THREE.TorusKnotGeometry(2.4, 0.6, 40, 6), holoMat);
      holo.position.set(h.x, 16, h.z); group.add(holo);
      anim.spin.push({ obj: holo, axis: 'y', speed: 0.8 + rng() });
    }
    // monotrilho elevado com trem
    const ringR = Math.max(b.maxX - b.minX, b.maxZ - b.minZ) / 2 + 90;
    const rail = new THREE.Mesh(new THREE.TorusGeometry(ringR, 1.2, 6, 96), new THREE.MeshStandardMaterial({ color: 0x3a3a52, metalness: 0.6, roughness: 0.3 }));
    rail.rotation.x = Math.PI / 2; rail.position.set(cx, 26, cz); group.add(rail);
    const pil = [];
    for (let k = 0; k < 32; k++) { const a = (k / 32) * Math.PI * 2; pil.push({ x: cx + Math.cos(a) * ringR, z: cz + Math.sin(a) * ringR, s: 1 }); }
    group.add(instanced(new THREE.CylinderGeometry(1, 1.4, 26, 6).translate(0, 13, 0), new THREE.MeshStandardMaterial({ color: 0x2a2a40 }), pil, { cast: false }));
    const train = new THREE.Group();
    for (let k = 0; k < 4; k++) {
      const car = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.2, 12), new THREE.MeshStandardMaterial({ color: 0xeeeeff, emissive: 0x3ee0ff, emissiveIntensity: 0.35, metalness: 0.5, roughness: 0.2 }));
      car.position.z = -k * 12.6; train.add(car);
    }
    group.add(train);
    anim.movers.push({ obj: train, cx, cz, r: ringR, y: 28.5, speed: 0.06, a: 0 });
    // carros voadores circulando no céu
    for (let k = 0; k < 10; k++) {
      const car = new THREE.Mesh(new THREE.CapsuleGeometry(1, 3, 4, 8).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: [0xff2a6d, 0x3ee0ff, 0xffd23f][k % 3], emissive: [0xff2a6d, 0x3ee0ff, 0xffd23f][k % 3], emissiveIntensity: 0.6 }));
      group.add(car);
      anim.movers.push({ obj: car, cx: cx + (rng() - 0.5) * 200, cz: cz + (rng() - 0.5) * 200, r: 150 + rng() * 250, y: 45 + rng() * 60, speed: (rng() < 0.5 ? -1 : 1) * (0.08 + rng() * 0.1), a: rng() * 6 });
    }
    starsAndMoon(c);
    secretBushes(c, 0x2a2840);
    void density;
  },
};

// ---------- peças compartilhadas pelos temas ----------
// junta geometrias por célula (prédios): permite descartar as células fora da câmera
function cellMeshes(group, lod, geos, material, shadows) {
  const cells = new Map();
  for (const g of geos) {
    g.computeBoundingSphere();
    const c = g.boundingSphere.center;
    const k = Math.floor(c.x / 300) + ',' + Math.floor(c.z / 300);
    let l = cells.get(k); if (!l) { l = []; cells.set(k, l); } l.push(g);
  }
  for (const list of cells.values()) {
    const merged = mergeGeometries(list.map((g) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k); return q; }), false);
    if (!merged) continue;
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = shadows; mesh.receiveShadow = shadows;
    mesh.userData.noMerge = true;
    group.add(mesh);
  }
  void lod;
}

function neonSign(c, x, z, w, h, ry) {
  const { group, anim, rng } = c;
  const atlas = T.neonAtlas();
  if (!anim.neonMat) anim.neonMat = new THREE.MeshBasicMaterial({ map: atlas.texture, side: THREE.DoubleSide, fog: true });
  const pg = new THREE.PlaneGeometry(w * 0.9, w * 0.22);
  const [u0, v0, u1, v1] = atlas.uv(Math.floor(rng() * atlas.count));
  const uva = pg.attributes.uv;
  for (let q = 0; q < uva.count; q++) uva.setXY(q, uva.getX(q) ? u1 : u0, uva.getY(q) ? v1 : v0);
  const sign = new THREE.Mesh(pg, anim.neonMat);
  sign.position.set(x, h + w * 0.13, z);
  sign.rotation.y = ry;
  group.add(sign);
  anim.neon.push(sign);
}

function streetLamps(c, bulbCol) {
  const { group, material, track } = c;
  const lamps = [];
  for (let i = 0; i < track.n; i += 22) {
    for (const side of [-1, 1]) {
      const t = track.indexToT(i);
      if (track.isTunnel(t) || track.isGap(t, 10)) continue;
      const off = track.wallDist + 1.5;
      const x = track.px[i] - track.tz[i] * side * off, z = track.pz[i] + track.tx[i] * side * off;
      if (track.distanceToRoads(x, z) < track.wallDist - track.halfW) continue;
      lamps.push({ x, z, ry: Math.atan2(track.tx[i], track.tz[i]) + (side > 0 ? -Math.PI / 2 : Math.PI / 2), s: 1 });
    }
  }
  chunked(group, c.lod, lampGeometry(), null, material, lamps);
  const bulbs = lamps.map((l) => ({ x: l.x + Math.sin(l.ry) * 2.2, y: 6.8, z: l.z + Math.cos(l.ry) * 2.2, s: 1 }));
  group.add(instanced(new THREE.SphereGeometry(0.45, 8, 6), new THREE.MeshBasicMaterial({ color: bulbCol }), bulbs, { cast: false }));
  // halo no ar (brilho aditivo) e luz no chão: dão a sensação de luz sem luzes dinâmicas
  const halo = new THREE.InstancedMesh(new THREE.CircleGeometry(5, 16), new THREE.MeshBasicMaterial({ color: bulbCol, transparent: true, opacity: 0.12, depthWrite: false }), bulbs.length);
  const dd = new THREE.Object3D();
  const gp = [];
  bulbs.forEach((b2, k) => {
    dd.position.set(b2.x, 0.08, b2.z); dd.rotation.set(-Math.PI / 2, 0, 0); dd.updateMatrix(); halo.setMatrixAt(k, dd.matrix);
    gp.push(b2.x, b2.y, b2.z);
  });
  halo.computeBoundingSphere();
  group.add(halo);
  // brilho em volta da lâmpada (sempre virado para a câmera)
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  const glow = new THREE.Points(gg, new THREE.PointsMaterial({ map: T.glowTexture(), color: bulbCol, size: 5, sizeAttenuation: true, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.renderOrder = 4;
  group.add(glow);
}

function starsAndMoon(c) {
  const { group, rng, track } = c;
  const starGeo = new THREE.BufferGeometry();
  const sp = [];
  for (let i = 0; i < 800; i++) {
    const a = rng() * Math.PI * 2, e = 0.15 + rng() * 1.3;
    sp.push(Math.cos(a) * Math.cos(e) * 1500, Math.sin(e) * 1500, Math.sin(a) * Math.cos(e) * 1500);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false }));
  stars.frustumCulled = false;
  group.add(stars);
  const b = track.bounds();
  const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
  const moon = new THREE.Mesh(new THREE.SphereGeometry(40, 20, 14), new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false }));
  moon.position.set(cx - 900, 700, cz - 900);
  group.add(moon);
}

function lighthouse(c) {
  const { group, material, track, rng } = c;
  const lh = merge([
    place(colored(new THREE.CylinderGeometry(2.2, 3.2, 22, 10), 0xffffff), 0, 11, 0),
    place(colored(new THREE.CylinderGeometry(2.25, 2.6, 3, 10), 0xe63946), 0, 6, 0),
    place(colored(new THREE.CylinderGeometry(2.0, 2.3, 3, 10), 0xe63946), 0, 15, 0),
    place(colored(new THREE.CylinderGeometry(2.6, 2.6, 3, 8), 0x333333), 0, 23.5, 0),
  ], 0);
  const lp = scatter(track, rng, 1, c.bandW - 15, c.bandW - 10, 30)[0];
  if (lp) { const m = new THREE.Mesh(lh, material); m.position.set(lp.x, 0, lp.z); m.castShadow = true; group.add(m); }
}

function boats(c, count) {
  const { group, material, track, rng } = c;
  const boatGeo = merge([
    place(colored(new THREE.BoxGeometry(3, 1.2, 8), 0xffffff), 0, 0, 0),
    place(colored(new THREE.CylinderGeometry(0.12, 0.12, 7, 4), 0x6b4423), 0, 3.5, 0),
    place(colored(new THREE.ConeGeometry(2.5, 6, 3), 0xffd23f), 0, 4, 0.8, 0, 0, 0, 0.2, 1, 1),
  ], 0);
  const list = ring(track, rng, count, 100, 220, { y: -0.9 });
  const inst = instanced(boatGeo, material, list, { cast: false });
  group.add(inst);
  c.anim.boats = { inst, list };
}

// vulcão com rios de lava e cratera (fumaça e lava animadas pela corrida)
function volcano(c, vx, vz, sc, bombs) {
  const { group, anim, material } = c;
  const vm = new THREE.Mesh(volcanoGeometry(sc), material);
  vm.position.set(vx, -2, vz); vm.castShadow = true; group.add(vm);
  const crater = new THREE.Mesh(new THREE.CircleGeometry(17 * sc, 20), new THREE.MeshBasicMaterial({ color: 0xffa040 }));
  crater.rotation.x = -Math.PI / 2; crater.position.set(vx, 110 * sc - 2, vz); group.add(crater);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.3;
    const holder = new THREE.Object3D();
    holder.rotation.y = -a;
    const s2 = new THREE.Mesh(new THREE.PlaneGeometry(4 * sc, 120 * sc), new THREE.MeshBasicMaterial({ color: 0xff6a00, side: THREE.DoubleSide }));
    s2.position.set(46.6 * sc, 0, 0);
    s2.rotation.set(-Math.atan2(57, 110), Math.PI / 2, 0, 'YXZ');
    holder.add(s2);
    holder.position.set(vx, 51 * sc - 2, vz);
    group.add(holder);
  }
  anim.volcanoTop = new THREE.Vector3(vx, 112 * sc - 2, vz);
  anim.volcanoBombs = bombs;
}

// vegetação rasteira: tufos de capim (dois planos cruzados, recorte por alpha) perto da pista
function grassTufts(c, count, tint = 0xffffff) {
  const { group, lod, rng, track, density, quality } = c;
  if (quality === 'low') return;
  const n = Math.floor(count * density);
  const list = scatter(track, rng, n, track.halfW + 2.2, track.wallDist + 30, 1.2).map((p) => ({ ...p, s: 0.8 + rng() * 0.9 }));
  const g1 = new THREE.PlaneGeometry(1.6, 1.1).translate(0, 0.55, 0);
  const g2 = g1.clone().rotateY(Math.PI / 2);
  const geo = mergeGeometries([g1, g2], false);
  const mat = new THREE.MeshStandardMaterial({ map: T.grassBladeTexture(), alphaTest: 0.45, side: THREE.DoubleSide, color: tint, roughness: 0.9 });
  chunked(group, lod, geo, null, mat, list, { cast: false, near: 70 });
}

// arbustos (atravessáveis) escondendo a entrada dos atalhos secretos
function secretBushes(c, col = 0x2e7d32) {
  const { group, material, track } = c;
  const list = [];
  for (const sc of track.shortcuts) {
    if (!sc.secret) continue;
    for (const j of [3, 5, sc.m - 6, sc.m - 4]) {
      const jj = Math.max(1, Math.min(sc.m - 2, j));
      const tx = sc.px[jj + 1] - sc.px[jj - 1], tz = sc.pz[jj + 1] - sc.pz[jj - 1];
      const l = Math.hypot(tx, tz) || 1;
      for (const lat of [-sc.halfW * 0.7, 0, sc.halfW * 0.7]) list.push({ x: sc.px[jj] - (tz / l) * lat, z: sc.pz[jj] + (tx / l) * lat, ry: jj, s: 0.75 });
    }
  }
  if (!list.length) return;
  const m = instanced(bushGeometry(col), material, list, { cast: false });
  m.material = vcMat({ transparent: true, opacity: 0.8 });
  group.add(m);
}
