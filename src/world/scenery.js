// Cenário decorativo por tema + obstáculos físicos + céu
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as T from './textures.js';
import { mulberry32 } from '../util.js';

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
function merge(parts) {
  const g = mergeGeometries(parts.map((p) => { const q = p.clone(); for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) q.deleteAttribute(k); return q; }), false);
  g.computeBoundingSphere();
  return g;
}
const vcMat = (opts = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, flatShading: true, ...opts });

// ---------- props ----------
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
    // folha caída para fora
    place(leaf, 0, 2.4, 0, Math.PI / 2, 0, 0, 1, 1, 0.25);
    const m = new THREE.Matrix4().makeRotationX(0.45);
    leaf.applyMatrix4(m);
    leaf.applyMatrix4(new THREE.Matrix4().makeRotationY(a));
    leaf.applyMatrix4(new THREE.Matrix4().makeTranslation(x, y, 0));
    parts.push(leaf);
  }
  for (let k = 0; k < 3; k++) parts.push(place(colored(new THREE.SphereGeometry(0.35, 6, 5), 0x5a3a1a), x + Math.cos(k * 2) * 0.4, y - 0.3, Math.sin(k * 2) * 0.4));
  return merge(parts);
}

function rockGeometry(color = 0x8a8f99) {
  return merge([place(colored(new THREE.DodecahedronGeometry(1.4, 0), color), 0, 0.6, 0, 0.3, 0.5, 0.2, 1, 0.7, 1.1)]);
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
  ]);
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
  ]);
}

function deadTreeGeometry() {
  return merge([
    place(colored(new THREE.CylinderGeometry(0.2, 0.35, 5, 5), 0x1b1412), 0, 2.5, 0),
    place(colored(new THREE.CylinderGeometry(0.1, 0.18, 2.6, 4), 0x1b1412), 0.7, 4, 0, 0, 0, -0.8),
    place(colored(new THREE.CylinderGeometry(0.1, 0.18, 2.2, 4), 0x1b1412), -0.6, 3.4, 0, 0, 0, 0.9),
  ]);
}

function pillarGeometry() {
  return merge([
    place(colored(new THREE.CylinderGeometry(2.1, 2.3, 14, 10), 0x8b8b96), 0, 7, 0),
    place(colored(new THREE.BoxGeometry(30, 2, 6), 0x6b6b76), 0, 14.5, 0),
  ]);
}
function planterGeometry() {
  return merge([
    place(colored(new THREE.CylinderGeometry(1.9, 2.0, 1.2, 8), 0xb0b0b8), 0, 0.6, 0),
    place(colored(new THREE.IcosahedronGeometry(1.7, 0), 0x2a9d4a), 0, 2.2, 0),
  ]);
}

// ---------- instâncias ----------
function instanced(geo, material, transforms, { cast = true, receive = false } = {}) {
  const m = new THREE.InstancedMesh(geo, material, Math.max(1, transforms.length));
  const d = new THREE.Object3D();
  transforms.forEach((t, i) => {
    d.position.set(t.x, t.y || 0, t.z);
    d.rotation.set(0, t.ry || 0, 0);
    d.scale.setScalar(t.s || 1);
    if (t.sy) d.scale.y = t.sy;
    d.updateMatrix(); m.setMatrixAt(i, d.matrix);
  });
  m.count = transforms.length;
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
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

// ---------- obstáculos ----------
export function buildObstacles(track) {
  const group = new THREE.Group();
  const list = [];
  const geos = { tiki: tikiGeometry(), rock: rockGeometry(0x8a8f99), pillar: pillarGeometry(), planter: planterGeometry(), spire: spireGeometry() };
  const material = vcMat();
  for (const o of track.def.obstacles || []) {
    const f = track.frameAt(o.t);
    const x = f.x + f.rx * o.lat * track.halfW, z = f.z + f.rz * o.lat * track.halfW;
    const m = new THREE.Mesh(geos[o.type] || geos.rock, material);
    m.position.set(x, 0, z);
    m.rotation.y = f.heading;
    if (o.type === 'rock') m.scale.set(1.6, 1.4, 1.6);
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
    list.push({ x, z, r: o.r, type: o.type });
  }
  return { group, list };
}

// ---------- céu ----------
export function buildSky(def) {
  const g = new THREE.SphereGeometry(1800, 32, 16);
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(def.sky.top) }, bottom: { value: new THREE.Color(def.sky.bottom) } },
    // centrado na câmera e desenhado no fundo do depth: nunca é cortado pelo 'far' reduzido do celular
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); vec3 d = (viewMatrix * vec4(position, 0.0)).xyz; vec4 p = projectionMatrix * vec4(d, 1.0); gl_Position = p.xyww; gl_Position.z *= 0.99999; }',
    fragmentShader: 'uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6+0.15,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.8)),1.0); }',
  });
  const sky = new THREE.Mesh(g, m);
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  return sky;
}

// ---------- cenário por tema ----------
export function buildScenery(track, quality) {
  const group = new THREE.Group();
  const anim = { smoke: [], spin: [], neon: [], embers: null };
  const def = track.def;
  const rng = mulberry32(def.id.length * 1013 + 7);
  const density = quality === 'low' ? 0.45 : quality === 'medium' ? 0.75 : 1;
  const material = vcMat();
  const bandW = 60;

  if (def.theme === 'tropical') {
    const palms = scatter(track, rng, Math.floor(170 * density), track.wallDist + 3, bandW - 6, track.wallDist - track.halfW + 2.5);
    group.add(instanced(palmGeometry(), material, palms.map((p) => ({ ...p, s: 0.9 + rng() * 0.6 }))));
    const rocks = scatter(track, rng, Math.floor(50 * density), track.wallDist + 2, bandW - 4, track.wallDist - track.halfW + 2);
    group.add(instanced(rockGeometry(0x9a9488), material, rocks));
    const huts = scatter(track, rng, 9, track.wallDist + 10, bandW - 10, track.wallDist - track.halfW + 8);
    group.add(instanced(hutGeometry(), material, huts.map((h) => ({ ...h, s: 1 }))));
    const colors = [0xe63946, 0xffb703, 0x4cc9f0, 0x9b5de5];
    colors.forEach((c) => {
      const um = scatter(track, rng, 6, track.wallDist + 4, bandW - 8, track.wallDist - track.halfW + 3);
      group.add(instanced(umbrellaGeometry(c), material, um.map((u) => ({ ...u, s: 1 }))));
    });
    // ilhas distantes
    const b = track.bounds();
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    const islands = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + rng();
      const r = 520 + rng() * 260;
      islands.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, s: 1 + rng() * 2 });
    }
    const islandGeo = merge([
      place(colored(new THREE.ConeGeometry(30, 24, 9), 0x3f8f3a), 0, 8, 0),
      place(colored(new THREE.CylinderGeometry(34, 38, 3, 10), 0xecd59a), 0, -0.5, 0),
    ]);
    group.add(instanced(islandGeo, material, islands, { cast: false }));
    // farol
    const lh = merge([
      place(colored(new THREE.CylinderGeometry(2.2, 3.2, 22, 10), 0xffffff), 0, 11, 0),
      place(colored(new THREE.CylinderGeometry(2.25, 2.6, 3, 10), 0xe63946), 0, 6, 0),
      place(colored(new THREE.CylinderGeometry(2.0, 2.3, 3, 10), 0xe63946), 0, 15, 0),
      place(colored(new THREE.CylinderGeometry(2.6, 2.6, 3, 8), 0x333333), 0, 23.5, 0),
    ]);
    const lp = scatter(track, rng, 1, bandW - 15, bandW - 10, 30)[0];
    if (lp) { const m = new THREE.Mesh(lh, material); m.position.set(lp.x, 0, lp.z); m.castShadow = true; group.add(m); }
    // barquinhos
    const boatGeo = merge([
      place(colored(new THREE.BoxGeometry(3, 1.2, 8), 0xffffff), 0, 0, 0),
      place(colored(new THREE.CylinderGeometry(0.12, 0.12, 7, 4), 0x6b4423), 0, 3.5, 0),
      place(colored(new THREE.ConeGeometry(2.5, 6, 3), 0xffd23f), 0, 4, 0.8, 0, 0, 0, 0.2, 1, 1),
    ]);
    const boats = [];
    for (let i = 0; i < 7; i++) {
      const a = rng() * Math.PI * 2; const r = 380 + rng() * 120;
      boats.push({ x: cx + Math.cos(a) * r, y: -0.9, z: cz + Math.sin(a) * r, ry: rng() * 6 });
    }
    group.add(instanced(boatGeo, material, boats, { cast: false }));
  }

  if (def.theme === 'urban') {
    // Prédios: geometria mesclada por textura (UV escalada pelo tamanho)
    const groups = [[], [], [], []];
    const rects = [];
    const placeBuilding = (x, z, w, d, h, ry) => {
      const g = new THREE.BoxGeometry(w, h, d);
      const uv = g.attributes.uv;
      for (let f = 0; f < 6; f++) {
        for (let k = 0; k < 4; k++) {
          const vi = f * 4 + k;
          let u = uv.getX(vi), v = uv.getY(vi);
          if (f === 2 || f === 3) { u *= 0.01; v *= 0.01; }
          else { u *= (f < 2 ? d : w) / 10; v *= h / 14; }
          uv.setXY(vi, u, v);
        }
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
        // letreiro de néon em alguns prédios
        if (rng() < 0.22) {
          const atlas = T.neonAtlas();
          if (!anim.neonMat) { anim.neonMat = new THREE.MeshBasicMaterial({ map: atlas.texture, side: THREE.DoubleSide, fog: true }); }
          const pg = new THREE.PlaneGeometry(w * 0.9, w * 0.22);
          const [u0, v0, u1, v1] = atlas.uv(Math.floor(rng() * atlas.count));
          const uva = pg.attributes.uv;
          for (let q = 0; q < uva.count; q++) uva.setXY(q, uva.getX(q) ? u1 : u0, uva.getY(q) ? v1 : v0);
          const sign = new THREE.Mesh(pg, anim.neonMat);
          sign.position.set(x, h + w * 0.13, z);
          sign.rotation.y = Math.atan2(track.tx[i], track.tz[i]) + Math.PI / 2;
          group.add(sign);
          anim.neon.push(sign);
        }
      }
    }
    // anel de arranha-céus distantes
    const b = track.bounds();
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    for (let i = 0; i < 70; i++) {
      const a = (i / 70) * Math.PI * 2;
      const r = 420 + rng() * 200;
      placeBuilding(cx + Math.cos(a) * r, cz + Math.sin(a) * r, 25 + rng() * 25, 25 + rng() * 25, 60 + rng() * 140, -a);
    }
    groups.forEach((gs, k) => {
      if (!gs.length) return;
      const merged = mergeGeometries(gs, false);
      const mm = new THREE.MeshStandardMaterial({ map: T.windowsTexture(k + 1, true), emissive: 0xffffff, emissiveMap: T.emissiveWindows(k + 1), emissiveIntensity: 1.1, roughness: 0.7 });
      const mesh = new THREE.Mesh(merged, mm);
      mesh.castShadow = true; mesh.receiveShadow = true;
      group.add(mesh);
    });
    // postes com luz
    const lamps = [];
    for (let i = 0; i < track.n; i += 22) {
      for (const side of [-1, 1]) {
        const t = track.indexToT(i);
        if (track.isTunnel(t)) continue;
        const off = track.wallDist + 1.5;
        const x = track.px[i] - track.tz[i] * side * off, z = track.pz[i] + track.tx[i] * side * off;
        if (track.distanceToRoads(x, z) < track.wallDist - track.halfW) continue;
        lamps.push({ x, z, ry: Math.atan2(track.tx[i], track.tz[i]) + (side > 0 ? -Math.PI / 2 : Math.PI / 2), s: 1 });
      }
    }
    group.add(instanced(lampGeometry(), material, lamps));
    const bulbs = lamps.map((l) => ({ x: l.x + Math.sin(l.ry) * 2.2, y: 6.8, z: l.z + Math.cos(l.ry) * 2.2, s: 1 }));
    group.add(instanced(new THREE.SphereGeometry(0.45, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe9a8 }), bulbs, { cast: false }));
    // halos de luz no chão
    const halo = new THREE.InstancedMesh(new THREE.CircleGeometry(5, 16), new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, opacity: 0.12, depthWrite: false }), bulbs.length);
    const dd = new THREE.Object3D();
    bulbs.forEach((b2, k) => { dd.position.set(b2.x, 0.08, b2.z); dd.rotation.set(-Math.PI / 2, 0, 0); dd.updateMatrix(); halo.setMatrixAt(k, dd.matrix); });
    group.add(halo);
    // árvores em canteiros
    const trees = scatter(track, rng, Math.floor(40 * density), track.wallDist + 2, track.wallDist + 6, track.wallDist - track.halfW + 1);
    group.add(instanced(treeGeometry(0x2a9d4a), material, trees));
    // estrelas
    const starGeo = new THREE.BufferGeometry();
    const sp = [];
    for (let i = 0; i < 800; i++) {
      const a = rng() * Math.PI * 2, e = 0.15 + rng() * 1.3;
      sp.push(Math.cos(a) * Math.cos(e) * 1500, Math.sin(e) * 1500, Math.sin(a) * Math.cos(e) * 1500);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    group.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })));
    // lua
    const moon = new THREE.Mesh(new THREE.SphereGeometry(40, 20, 14), new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false }));
    moon.position.set(cx - 900, 700, cz - 900);
    group.add(moon);
  }

  if (def.theme === 'volcano') {
    const spires = scatter(track, rng, Math.floor(70 * density), track.wallDist + 3, bandW - 5, track.wallDist - track.halfW + 3);
    group.add(instanced(spireGeometry(), material, spires.map((s) => ({ ...s, s: 0.7 + rng() * 1.2, sy: 0.8 + rng() * 1.6 }))));
    const trees = scatter(track, rng, Math.floor(50 * density), track.wallDist + 3, bandW - 5, track.wallDist - track.halfW + 2);
    group.add(instanced(deadTreeGeometry(), material, trees));
    const rocks = scatter(track, rng, Math.floor(60 * density), track.wallDist + 2, bandW - 3, track.wallDist - track.halfW + 2);
    group.add(instanced(rockGeometry(0x3a2b28), material, rocks));
    // poças de lava decorativas
    const pools = scatter(track, rng, 14, track.wallDist + 8, bandW - 10, track.wallDist - track.halfW + 6);
    const lavaTex = T.lavaTexture();
    const poolMat = new THREE.MeshStandardMaterial({ map: lavaTex, emissive: 0xff5a00, emissiveMap: lavaTex, emissiveIntensity: 1.4 });
    group.add(instanced(new THREE.CircleGeometry(4, 14).rotateX(-Math.PI / 2).translate(0, 0.06, 0), poolMat, pools, { cast: false }));
    // vulcão central
    const vx = 40, vz = 40;
    const vol = merge([
      place(colored(new THREE.CylinderGeometry(18, 75, 110, 20, 6), 0x3a2622), 0, 53, 0),
      place(colored(new THREE.CylinderGeometry(20, 24, 6, 20), 0x2a1a18), 0, 109, 0),
    ]);
    const vm = new THREE.Mesh(vol, material);
    vm.position.set(vx, -2, vz); vm.castShadow = true; group.add(vm);
    const crater = new THREE.Mesh(new THREE.CircleGeometry(17, 20), new THREE.MeshBasicMaterial({ color: 0xffa040 }));
    crater.rotation.x = -Math.PI / 2; crater.position.set(vx, 110, vz); group.add(crater);
    // rios de lava descendo
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + 0.3;
      const holder = new THREE.Object3D();
      holder.rotation.y = -a;
      const s2 = new THREE.Mesh(new THREE.PlaneGeometry(4, 120), new THREE.MeshBasicMaterial({ color: 0xff6a00, side: THREE.DoubleSide }));
      s2.position.set(46.6, 0, 0);
      // inclinação seguindo a encosta do cone
      s2.rotation.set(-Math.atan2(57, 110), Math.PI / 2, 0, 'YXZ');
      holder.add(s2);
      holder.position.set(vx, 51, vz);
      group.add(holder);
    }
    anim.volcanoTop = new THREE.Vector3(vx, 112, vz);
    // montanhas distantes
    const b = track.bounds();
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    const mts = [];
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + rng() * 0.2;
      const r = 560 + rng() * 200;
      mts.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, s: 1 + rng() * 1.5, sy: 0.8 + rng() });
    }
    group.add(instanced(merge([place(colored(new THREE.ConeGeometry(70, 110, 8), 0x2a1a18), 0, 50, 0)]), material, mts, { cast: false }));
  }
  return { group, anim };
}
