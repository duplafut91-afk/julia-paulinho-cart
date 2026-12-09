// Modelos 3D dos karts e pilotos construídos com primitivas (estilo "toy")
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Material único compartilhado por todos os karts (cores por vértice): reduz chamadas de desenho
// de ~40 por kart para ~6, essencial para celulares.
// Na qualidade alta a pintura ganha verniz (clearcoat) e reflete o céu; na média, reflexo PBR simples.
let SHARED_MAT = null;
let KART_Q = 'medium';
export function setKartQuality(q) {
  if (q === KART_Q && SHARED_MAT) return;
  KART_Q = q;
  SHARED_MAT = null;
}
function sharedMat() {
  if (!SHARED_MAT) {
    SHARED_MAT = KART_Q === 'high'
      ? new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.12, envMapIntensity: 1.1 })
      : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.3, envMapIntensity: 1.0 });
  }
  return SHARED_MAT;
}

// Sombra "blob" (círculo escuro sob o kart): barata, usada quando as sombras reais estão desligadas
let BLOB = null;
function blobParts() {
  if (!BLOB) {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 4, 32, 32, 32);
    grd.addColorStop(0, 'rgba(0,0,0,0.65)'); grd.addColorStop(0.6, 'rgba(0,0,0,0.35)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
    BLOB = { geo, mat: new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2 }) };
  }
  return BLOB;
}

// Junta todas as malhas de um grupo (exceto subgrupos em `keep`) numa única malha.
// Malhas emissivas são preservadas à parte para manter o brilho.
function mergeInto(group, keep = []) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const geos = [];
  const remove = [];
  const skip = (o) => { for (let p = o; p && p !== group; p = p.parent) if (keep.includes(p)) return true; return false; };
  group.traverse((o) => {
    if (!o.isMesh || o === group || skip(o)) return;
    const mat = o.material;
    if (mat && mat.emissive && mat.emissive.getHex() !== 0) return; // mantém emissivos
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.deleteAttribute('uv');
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    g.applyMatrix4(m);
    const c = mat && mat.color ? mat.color : new THREE.Color(1, 1, 1);
    const n = g.attributes.position.count;
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geos.push(g);
    remove.push(o);
  });
  for (const o of remove) o.parent.remove(o);
  // remove grupos que ficaram vazios
  const prune = (o) => { for (const c of [...o.children]) { prune(c); if (c.isGroup && !c.children.length && !keep.includes(c)) o.remove(c); } };
  prune(group);
  if (!geos.length) return null;
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  const mesh = new THREE.Mesh(merged, sharedMat());
  mesh.castShadow = true;
  group.add(mesh);
  return mesh;
}


// ---------- peças para os carros "de verdade" ----------
// Lataria pelo perfil lateral: pts = [[z, y], ...] ou ['q', cz, cy, z, y] (curva). Extrudado na largura w.
function side(pts, w, mat, bevel = 0.07) {
  const sh = new THREE.Shape();
  pts.forEach((p, i) => {
    if (p[0] === 'q') sh.quadraticCurveTo(p[1], p[2], p[3], p[4]);
    else if (i === 0) sh.moveTo(p[0], p[1]);
    else sh.lineTo(p[0], p[1]);
  });
  const d = Math.max(0.02, w - bevel * 2);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 8 });
  geo.translate(0, 0, -d / 2);
  geo.rotateY(-Math.PI / 2); // x do perfil -> z do kart
  const m = new THREE.Mesh(geo, mat); m.castShadow = true;
  return m;
}
// barra (cilindro) entre dois pontos
function bar(a, b, r, mat, seg = 6) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), seg), mat);
  t.position.copy(A).add(B).multiplyScalar(0.5);
  t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  t.castShadow = true;
  return t;
}
// moldura do para-brisa (sem vidro, para o piloto aparecer)
function windshield(g, z, y0, h, w, mat, lean = 0.5) {
  const top = [z - Math.sin(lean) * h, y0 + Math.cos(lean) * h];
  for (const s of [-1, 1]) g.add(bar([s * w / 2, y0, z], [s * w / 2, top[1], top[0]], 0.05, mat));
  g.add(bar([-w / 2, top[1], top[0]], [w / 2, top[1], top[0]], 0.05, mat));
}
// teto fechado: colunas A (frente) e C (trás) + chapa do teto
function roof(g, { zA, zC, y0, yTop, rf, rb, w, mat, pillar, r = 0.07 }) {
  for (const s of [-1, 1]) {
    g.add(bar([s * w / 2, y0, zA], [s * w * 0.44, yTop, rf], r, pillar));
    g.add(bar([s * w / 2, y0, zC], [s * w * 0.44, yTop, rb], r * 1.6, pillar));
  }
  g.add(mesh(new THREE.BoxGeometry(w * 0.92, 0.1, rf - rb + 0.1), mat, 0, yTop + 0.03, (rf + rb) / 2));
}
// farol redondo
function roundLight(g, x, y, z, r, mat, face = 1) {
  g.add(mesh(new THREE.CylinderGeometry(r, r, 0.08, 12), mat, x, y, z, Math.PI / 2 * face));
}

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.15, ...o });

function mesh(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  return m;
}

function wheel(r, w, tireMat, hubMat, knobby = false) {
  const g = new THREE.Group();
  const spin = new THREE.Group();
  g.add(spin);
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, knobby ? 10 : 18), tireMat);
  tire.rotation.z = Math.PI / 2; tire.castShadow = true;
  spin.add(tire);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.04, 8), hubMat);
  hub.rotation.z = Math.PI / 2;
  spin.add(hub);
  // raios (para a rotação ficar visível)
  const spoke = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, r * 0.95, r * 0.18), tireMat);
  spin.add(spoke);
  const spoke2 = spoke.clone(); spoke2.rotation.x = Math.PI / 2; spin.add(spoke2);
  if (knobby) {
    for (let i = 0; i < 10; i++) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(w * 1.05, 0.18, 0.25), tireMat);
      const a = (i / 10) * Math.PI * 2;
      k.position.set(0, Math.cos(a) * r, Math.sin(a) * r); k.rotation.x = a;
      spin.add(k);
    }
  }
  g.userData.spin = spin;
  return g;
}

// Paulinho e Julia: cabelo, sorriso e óculos no lugar do capacete
function person(head, f, skin, dark) {
  const hair = std(0x15100d, { roughness: 0.9 });
  const smile = std(0xffffff, { roughness: 0.3 });
  head.add(mesh(new THREE.BoxGeometry(0.34, 0.07, 0.08), smile, 0, -0.24, 0.47)); // sorrisão
  head.add(mesh(new THREE.SphereGeometry(0.1, 8, 6), skin, 0, -0.04, 0.52)); // nariz
  for (const s of [-1, 1]) head.add(mesh(new THREE.SphereGeometry(0.11, 8, 6), skin, s * 0.52, 0, 0)); // orelhas
  if (f === 'paulinho') {
    // cabelo baixinho, barba cheia e óculos escuros em cima da cabeça
    head.add(mesh(new THREE.SphereGeometry(0.545, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.36), hair, 0, 0.02, -0.02, -0.15));
    const beard = mesh(new THREE.SphereGeometry(0.54, 18, 10, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), hair, 0, 0.02, 0.02);
    head.add(beard);
    head.add(mesh(new THREE.BoxGeometry(0.4, 0.06, 0.08), hair, 0, -0.14, 0.48)); // bigode
    head.add(mesh(new THREE.BoxGeometry(0.36, 0.07, 0.09), smile, 0, -0.25, 0.5)); // sorriso aparece na barba
    for (const s of [-1, 1]) head.add(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 12), dark, s * 0.17, 0.5, 0.22, -0.9));
    head.add(mesh(new THREE.BoxGeometry(0.75, 0.04, 0.05), dark, 0, 0.53, 0.2, -0.9));
  } else if (f === 'isabella') {
    // cabelo castanho-escuro, longo e liso, repartido de lado, caindo pelos ombros; sorriso largo
    const brown = std(0x2b1810, { roughness: 0.75 });
    head.add(mesh(new THREE.SphereGeometry(0.56, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), brown, 0, 0.02, -0.03, -0.12));
    // franja de lado (risca à esquerda)
    head.add(mesh(new THREE.CapsuleGeometry(0.11, 0.5, 4, 8), brown, 0.18, 0.4, 0.36, 0.2, 0, 1.25));
    // mechas longas dos lados e atrás
    for (const sx of [-1, 1]) head.add(mesh(new THREE.CapsuleGeometry(0.16, 0.95, 4, 8), brown, sx * 0.47, -0.42, 0.02, 0, 0, sx * 0.06));
    head.add(mesh(new THREE.BoxGeometry(0.95, 1.15, 0.28), brown, 0, -0.42, -0.36, 0.08));
    head.add(mesh(new THREE.BoxGeometry(0.4, 0.09, 0.08), smile, 0, -0.24, 0.48)); // sorriso bem largo
    for (const sx of [-1, 1]) head.add(mesh(new THREE.SphereGeometry(0.075, 8, 6), std(0xe8687a, { roughness: 0.6 }), sx * 0.32, -0.12, 0.42)); // bochechas rosadas
    head.add(mesh(new THREE.SphereGeometry(0.05, 6, 5), std(0xffffff, { metalness: 0.6, roughness: 0.2 }), 0.5, -0.17, 0.05)); // brinco
  } else {
    // cabelo preso (coque/rabo), óculos redondos cor-de-rosa
    head.add(mesh(new THREE.SphereGeometry(0.55, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), hair, 0, 0.03, -0.04, -0.2));
    head.add(mesh(new THREE.SphereGeometry(0.2, 10, 8), hair, 0, 0.25, -0.55));
    head.add(mesh(new THREE.CapsuleGeometry(0.1, 0.35, 3, 6), hair, 0, -0.05, -0.62, 0.25));
    head.add(mesh(new THREE.SphereGeometry(0.07, 8, 6), std(0xff6fc4), 0, 0.38, -0.5)); // prendedor
    const pink = std(0xff5fb0, { roughness: 0.3, metalness: 0.2 });
    for (const s of [-1, 1]) {
      head.add(mesh(new THREE.TorusGeometry(0.17, 0.035, 6, 16), pink, s * 0.19, 0.08, 0.5));
      head.add(mesh(new THREE.SphereGeometry(0.05, 6, 5), std(0xffd23f), s * 0.5, -0.18, 0.05)); // brinquinho
    }
    head.add(mesh(new THREE.BoxGeometry(0.1, 0.03, 0.04), pink, 0, 0.12, 0.52));
  }
}

function driver(ch) {
  const g = new THREE.Group();
  const suit = std(ch.color, { roughness: 0.6 });
  const skin = std(ch.skin, { roughness: 0.7 });
  const acc = std(ch.accent, { roughness: 0.5 });
  const dark = std(0x111111);
  g.add(mesh(new THREE.CapsuleGeometry(0.45, 0.5, 4, 10), suit, 0, 0.55, 0));
  // braços até o volante
  for (const s of [-1, 1]) {
    const arm = mesh(new THREE.CapsuleGeometry(0.14, 0.6, 3, 6), suit, s * 0.42, 0.7, 0.35, 1.1, 0, -s * 0.2);
    g.add(arm);
  }
  const head = new THREE.Group();
  head.position.set(0, 1.45, 0);
  g.add(head);
  g.userData.head = head;
  const f = ch.feature;
  if (f === 'robot') {
    head.add(mesh(new THREE.BoxGeometry(0.85, 0.75, 0.8), skin, 0, 0, 0));
    head.add(mesh(new THREE.BoxGeometry(0.7, 0.22, 0.1), new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00b8d4, emissiveIntensity: 1.5 }), 0, 0.05, 0.42));
    head.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5), dark, 0, 0.6, 0));
    head.add(mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshStandardMaterial({ color: 0xff2a6d, emissive: 0xff2a6d, emissiveIntensity: 1.2 }), 0, 0.88, 0));
    return g;
  }
  head.add(mesh(new THREE.SphereGeometry(0.52, 18, 14), skin, 0, 0, 0));
  // olhos
  const white = std(0xffffff, { roughness: 0.3 });
  for (const s of [-1, 1]) {
    head.add(mesh(new THREE.SphereGeometry(0.13, 10, 8), white, s * 0.19, 0.08, 0.43));
    head.add(mesh(new THREE.SphereGeometry(0.065, 8, 6), dark, s * 0.19, 0.08, 0.54));
  }
  if (f === 'paulinho' || f === 'julia' || f === 'isabella') { person(head, f, skin, dark); return g; }
  // capacete aberto (casquete) com a cor de destaque
  const helm = mesh(new THREE.SphereGeometry(0.56, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), acc, 0, 0.04, -0.03, -0.25);
  head.add(helm);
  if (f === 'dino') {
    head.add(mesh(new THREE.BoxGeometry(0.55, 0.35, 0.45), skin, 0, -0.15, 0.45));
    for (let i = 0; i < 4; i++) head.add(mesh(new THREE.ConeGeometry(0.1, 0.3, 5), acc, 0, 0.35 - i * 0.18, -0.45 - i * 0.06, -0.9));
  } else if (f === 'monkey') {
    head.add(mesh(new THREE.SphereGeometry(0.32, 12, 10), std(0xf1d3a8), 0, -0.15, 0.32));
    for (const s of [-1, 1]) head.add(mesh(new THREE.SphereGeometry(0.2, 10, 8), skin, s * 0.55, 0.05, 0));
  } else if (f === 'cat') {
    for (const s of [-1, 1]) head.add(mesh(new THREE.ConeGeometry(0.18, 0.4, 4), skin, s * 0.3, 0.55, 0, 0, 0, -s * 0.3));
    head.add(mesh(new THREE.SphereGeometry(0.07, 8, 6), std(0xff7aa2), 0, -0.08, 0.52));
  } else if (f === 'penguin') {
    head.add(mesh(new THREE.SphereGeometry(0.4, 14, 10), std(0xffffff), 0, -0.08, 0.2));
    head.add(mesh(new THREE.ConeGeometry(0.12, 0.35, 6), std(0xff8c42), 0, -0.12, 0.62, Math.PI / 2));
  } else if (f === 'dragon') {
    for (const s of [-1, 1]) head.add(mesh(new THREE.ConeGeometry(0.09, 0.45, 6), std(0xfff1c9), s * 0.28, 0.55, -0.1, -0.4, 0, -s * 0.3));
    head.add(mesh(new THREE.BoxGeometry(0.5, 0.3, 0.4), skin, 0, -0.15, 0.4));
  } else if (f === 'zebra') {
    for (let i = 0; i < 3; i++) head.add(mesh(new THREE.TorusGeometry(0.5, 0.05, 4, 16), dark, 0, -0.2 + i * 0.16, 0, Math.PI / 2 + 0.3));
    for (const s of [-1, 1]) head.add(mesh(new THREE.ConeGeometry(0.12, 0.4, 5), skin, s * 0.32, 0.5, 0));
    head.add(mesh(new THREE.BoxGeometry(0.4, 0.3, 0.35), std(0x333333), 0, -0.2, 0.42));
  } else if (f === 'panda') {
    for (const s of [-1, 1]) {
      head.add(mesh(new THREE.SphereGeometry(0.17, 10, 8), dark, s * 0.36, 0.42, 0));
      head.add(mesh(new THREE.SphereGeometry(0.15, 10, 8), dark, s * 0.19, 0.08, 0.4));
    }
  }
  return g;
}

export function buildKart(ch, body) {
  const root = new THREE.Group();
  const chassis = new THREE.Group(); // recebe inclinações (rolagem, arfagem, drift)
  root.add(chassis);
  // carros inspirados em modelos reais têm pintura própria; a cor do piloto vira detalhe
  const paint = std(body.paint ?? ch.color, { metalness: 0.35, roughness: 0.35 });
  const body2 = std(body.paint2 ?? ch.accent, { metalness: 0.3, roughness: 0.4 });
  const pilotC = std(ch.color, { metalness: 0.3, roughness: 0.4 });
  const glassM = std(0x1a2230, { metalness: 0.6, roughness: 0.15 });
  const lightM = std(0xfff6d0, { roughness: 0.2 });
  const tailM = std(0xe0102a, { roughness: 0.3 });
  const blackM = std(0x0d0d10, { roughness: 0.5 });
  const accent = std(ch.accent, { metalness: 0.2, roughness: 0.4 });
  const dark = std(0x1d1d24, { roughness: 0.6 });
  const chrome = std(0xdddddd, { metalness: 0.9, roughness: 0.2 });
  const tireMat = std(0x18181c, { roughness: 0.95, metalness: 0 });
  const m = body.model;
  let wr = 0.55, ww = 0.5, frontZ = 1.15, rearZ = -1.1, track = 0.95, rideH = 0.55, seatY = 0.55, knobby = false;
  let exhaust = [[-0.35, 0.55, -1.75], [0.35, 0.55, -1.75]];

  if (m === 'classic') {
    chassis.add(mesh(new THREE.BoxGeometry(1.5, 0.45, 2.9), paint, 0, 0.55, 0));
    chassis.add(mesh(new THREE.BoxGeometry(1.2, 0.3, 0.9), paint, 0, 0.6, 1.75, 0.25));
    chassis.add(mesh(new THREE.BoxGeometry(2.1, 0.12, 0.5), accent, 0, 0.45, 2.1));
    chassis.add(mesh(new THREE.BoxGeometry(1.9, 0.1, 0.55), accent, 0, 1.45, -1.45));
    for (const s of [-1, 1]) chassis.add(mesh(new THREE.BoxGeometry(0.1, 0.7, 0.4), dark, s * 0.75, 1.1, -1.45));
  } else if (m === 'muscle') {
    wr = 0.6; ww = 0.6; track = 1.05; frontZ = 1.35; rearZ = -1.25;
    chassis.add(mesh(new THREE.BoxGeometry(1.9, 0.55, 3.5), paint, 0, 0.6, 0));
    chassis.add(mesh(new THREE.BoxGeometry(0.7, 0.25, 1.4), accent, 0, 0.95, 1.0));
    chassis.add(mesh(new THREE.BoxGeometry(0.5, 0.35, 0.5), chrome, 0, 1.1, 0.9));
    chassis.add(mesh(new THREE.BoxGeometry(2.0, 0.2, 0.3), chrome, 0, 0.45, 1.82));
    chassis.add(mesh(new THREE.BoxGeometry(2.0, 0.2, 0.3), chrome, 0, 0.45, -1.82));
    exhaust = [[-0.6, 0.5, -1.95], [0.6, 0.5, -1.95]];
  } else if (m === 'bubble') {
    wr = 0.45; ww = 0.45; track = 0.85; frontZ = 0.95; rearZ = -0.95; rideH = 0.45;
    const b = mesh(new THREE.SphereGeometry(1.1, 20, 14), paint, 0, 0.85, 0); b.scale.set(0.85, 0.55, 1.25); chassis.add(b);
    chassis.add(mesh(new THREE.TorusGeometry(0.9, 0.12, 6, 20), accent, 0, 0.6, 0, Math.PI / 2));
    exhaust = [[0, 0.6, -1.45]];
  } else if (m === 'rocket') {
    wr = 0.5; track = 0.95; frontZ = 1.25; rearZ = -1.0;
    chassis.add(mesh(new THREE.CylinderGeometry(0.62, 0.7, 2.6, 14), paint, 0, 0.65, -0.1, Math.PI / 2));
    chassis.add(mesh(new THREE.ConeGeometry(0.62, 1.4, 14), paint, 0, 0.65, 1.9, Math.PI / 2));
    chassis.add(mesh(new THREE.CylinderGeometry(0.5, 0.36, 0.5, 12), chrome, 0, 0.65, -1.6, Math.PI / 2));
    for (const s of [-1, 1]) chassis.add(mesh(new THREE.BoxGeometry(0.08, 0.9, 0.9), accent, s * 0.55, 1.15, -1.1, 0, 0, s * 0.3));
    chassis.add(mesh(new THREE.BoxGeometry(0.08, 1.0, 0.9), accent, 0, 1.35, -1.15));
    exhaust = [[0, 0.65, -1.95]];
  } else if (m === 'buggy') {
    wr = 0.68; ww = 0.55; track = 1.05; frontZ = 1.25; rearZ = -1.15; rideH = 0.7; knobby = true; seatY = 0.7;
    chassis.add(mesh(new THREE.BoxGeometry(1.3, 0.25, 2.6), dark, 0, 0.6, 0));
    const tube = (x1, y1, z1, x2, y2, z2) => {
      const a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2);
      const len = a.distanceTo(b);
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 6), paint);
      t.position.copy(a).add(b).multiplyScalar(0.5);
      t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      t.castShadow = true;
      chassis.add(t);
    };
    for (const s of [-1, 1]) { tube(s * 0.6, 0.7, -0.6, s * 0.5, 2.1, -0.4); tube(s * 0.5, 2.1, -0.4, s * 0.55, 1.3, 0.8); tube(s * 0.6, 0.7, 1.2, s * 0.55, 1.3, 0.8); }
    tube(-0.5, 2.1, -0.4, 0.5, 2.1, -0.4);
    chassis.add(mesh(new THREE.BoxGeometry(1.4, 0.35, 0.6), paint, 0, 0.8, 1.45));
    chassis.add(mesh(new THREE.BoxGeometry(1.0, 0.6, 0.6), accent, 0, 0.95, -1.35));
  } else if (m === 'monster') {
    wr = 1.0; ww = 0.75; track = 1.25; frontZ = 1.3; rearZ = -1.25; rideH = 1.0; knobby = true; seatY = 1.25;
    chassis.add(mesh(new THREE.BoxGeometry(1.8, 0.6, 3.2), paint, 0, 1.35, 0));
    chassis.add(mesh(new THREE.BoxGeometry(1.4, 0.15, 3.0), dark, 0, 0.9, 0));
    for (const s of [-1, 1]) chassis.add(mesh(new THREE.BoxGeometry(0.15, 0.3, 3.6), accent, s * 0.95, 1.2, 0));
    chassis.add(mesh(new THREE.BoxGeometry(1.2, 0.1, 0.4), chrome, 0, 1.75, -1.6));
    exhaust = [[-0.5, 1.3, -1.7], [0.5, 1.3, -1.7]];

  } else if (m === 'fusca') {
    // besouro: lataria arredondada, para-lamas separados, faróis redondos, capota dobrada
    wr = 0.55; track = 0.98; frontZ = 1.3; rearZ = -1.2; seatY = 0.42;
    chassis.add(side([[-1.85, 0.42], ['q', -2.05, 0.95, -1.45, 1.18], [-0.95, 1.15], [0.75, 1.12], ['q', 1.35, 1.2, 1.8, 0.92], ['q', 2.0, 0.62, 1.85, 0.42]], 1.5, paint, 0.12));
    for (const [z, sx] of [[1.3, 1], [-1.2, 1.1]]) for (const s of [-1, 1]) {
      const f = mesh(new THREE.SphereGeometry(0.62, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), body2, s * 0.9, 0.62, z);
      f.scale.set(0.62, 0.95, 1.25 * sx); chassis.add(f);
    }
    for (const s of [-1, 1]) {
      roundLight(chassis, s * 0.9, 1.05, 1.95, 0.17, lightM);
      chassis.add(mesh(new THREE.BoxGeometry(0.1, 0.12, 1.4), blackM, s * 0.85, 0.42, 0.05)); // estribo
      chassis.add(mesh(new THREE.BoxGeometry(0.12, 0.22, 0.12), tailM, s * 0.85, 0.95, -1.95));
    }
    chassis.add(mesh(new THREE.BoxGeometry(1.7, 0.1, 0.12), chrome, 0, 0.45, 2.02));
    chassis.add(mesh(new THREE.BoxGeometry(1.7, 0.1, 0.12), chrome, 0, 0.45, -1.98));
    for (let i = 0; i < 4; i++) chassis.add(mesh(new THREE.BoxGeometry(0.6, 0.04, 0.06), blackM, 0, 1.05 - i * 0.08, -1.88 + i * 0.03, -0.6));
    const top = mesh(new THREE.CapsuleGeometry(0.28, 1.0, 4, 8), std(0x6b5a44, { roughness: 0.9 }), 0, 1.3, -1.0, 0, 0, Math.PI / 2);
    chassis.add(top);
    windshield(chassis, 0.75, 1.12, 0.65, 1.3, chrome, 0.35);
    exhaust = [[-0.35, 0.45, -1.95], [0.35, 0.45, -1.95]];
  } else if (m === 'cronos' || m === 'golf' || m === 'bmw') {
    // sedã, hatch e cupê: teto fechado com janelas abertas (o piloto aparece)
    seatY = 0.36; track = 1.0; frontZ = 1.3; rearZ = -1.2;
    const hatch = m === 'golf';
    const rearPts = hatch ? [[-1.75, 0.38], [-1.82, 1.08]] : [[-2.0, 0.38], [-2.05, 1.02], [-1.45, 1.08]];
    chassis.add(side([...rearPts, [0.55, 1.05], [0.85, 1.0], [1.95, 0.92], ['q', 2.12, 0.7, 1.98, 0.38]], 2.05, paint, 0.1));
    for (const s of [-1, 1]) {
      chassis.add(mesh(new THREE.BoxGeometry(0.45, 0.14, 0.1), lightM, s * 0.62, 0.86, 2.0, 0, 0, s * (m === 'bmw' ? -0.15 : 0)));
      chassis.add(mesh(new THREE.BoxGeometry(0.5, 0.14, 0.1), tailM, s * 0.6, 0.9, hatch ? -1.86 : -2.08));
    }
    if (m === 'bmw') {
      // grade "duplo rim" e faixas esportivas
      for (const s of [-1, 1]) {
        chassis.add(mesh(new THREE.BoxGeometry(0.26, 0.3, 0.12), chrome, s * 0.17, 0.72, 2.03));
        chassis.add(mesh(new THREE.BoxGeometry(0.2, 0.24, 0.13), blackM, s * 0.17, 0.72, 2.04));
      }
      [0x2f7dd6, 0x1b2a6b, 0xe0102a].forEach((c, i) => chassis.add(mesh(new THREE.BoxGeometry(0.1, 0.03, 1.2), std(c), -0.25 + i * 0.12, 1.0, 1.4, 0.07)));
      chassis.add(mesh(new THREE.BoxGeometry(1.5, 0.06, 0.25), blackM, 0, 1.1, -1.95)); // aerofólio de cupê
    } else if (m === 'golf') {
      chassis.add(mesh(new THREE.BoxGeometry(1.3, 0.3, 0.1), blackM, 0, 0.72, 2.02));
      chassis.add(mesh(new THREE.BoxGeometry(1.32, 0.05, 0.11), std(0xe0102a), 0, 0.84, 2.03)); // friso vermelho
      chassis.add(mesh(new THREE.BoxGeometry(1.5, 0.08, 0.35), paint, 0, 2.32, -1.7)); // spoiler no teto
    } else {
      chassis.add(mesh(new THREE.BoxGeometry(1.2, 0.32, 0.1), blackM, 0, 0.7, 2.03));
      for (let i = 0; i < 3; i++) chassis.add(mesh(new THREE.BoxGeometry(1.2, 0.03, 0.11), chrome, 0, 0.6 + i * 0.1, 2.04));
      chassis.add(mesh(new THREE.BoxGeometry(1.6, 0.06, 0.08), chrome, 0, 1.0, -2.08)); // friso cromado da tampa
    }
    roof(chassis, { zA: 0.62, zC: hatch ? -1.65 : -1.35, y0: 1.05, yTop: 2.3, rf: 0.05, rb: hatch ? -1.6 : -1.05, w: 1.7, mat: paint, pillar: hatch ? paint : blackM });
    chassis.add(mesh(new THREE.BoxGeometry(1.7, 0.08, 0.08), chrome, 0, 0.42, 2.05));
    exhaust = m === 'bmw' ? [[-0.55, 0.4, -1.95], [-0.35, 0.4, -1.95], [0.35, 0.4, -1.95], [0.55, 0.4, -1.95]] : [[-0.5, 0.4, -1.95]];
  } else if (m === 'camaro') {
    // muscle car: capô longo, faixas pretas, entrada de ar no capô
    wr = 0.6; ww = 0.6; track = 1.06; frontZ = 1.4; rearZ = -1.25; seatY = 0.45;
    chassis.add(side([[-2.0, 0.36], [-2.08, 1.02], [-1.35, 1.08], [-0.95, 1.02], [0.45, 1.02], [0.75, 1.1], [2.05, 0.98], [2.18, 0.62], [2.05, 0.36]], 2.15, paint, 0.08));
    for (const x of [-0.22, 0.22]) chassis.add(mesh(new THREE.BoxGeometry(0.22, 0.04, 1.4), blackM, x, 1.11, 1.4, -0.06));
    chassis.add(mesh(new THREE.BoxGeometry(0.6, 0.18, 0.6), blackM, 0, 1.17, 1.1));
    chassis.add(mesh(new THREE.BoxGeometry(1.5, 0.28, 0.1), blackM, 0, 0.75, 2.17));
    for (const s of [-1, 1]) {
      chassis.add(mesh(new THREE.BoxGeometry(0.4, 0.1, 0.1), lightM, s * 0.72, 0.85, 2.17));
      chassis.add(mesh(new THREE.BoxGeometry(0.5, 0.16, 0.1), tailM, s * 0.62, 0.9, -2.12));
      chassis.add(mesh(new THREE.BoxGeometry(0.06, 0.18, 0.9), blackM, s * 1.0, 0.75, 0.55)); // entrada lateral
    }
    chassis.add(mesh(new THREE.BoxGeometry(1.8, 0.06, 0.3), blackM, 0, 1.15, -1.95));
    windshield(chassis, 0.5, 1.02, 0.7, 1.6, blackM, 0.55);
    exhaust = [[-0.65, 0.42, -2.05], [-0.45, 0.42, -2.05], [0.45, 0.42, -2.05], [0.65, 0.42, -2.05]];
  } else if (m === 'utv') {
    // UTV: gaiola quadrada com teto, pneus de trilha, caçamba
    wr = 0.72; ww = 0.58; track = 1.08; frontZ = 1.35; rearZ = -1.2; rideH = 0.75; knobby = true; seatY = 0.75;
    chassis.add(side([[-1.75, 0.6], [-1.75, 1.05], [-0.9, 1.05], [-0.9, 0.95], [0.6, 0.95], [0.9, 1.25], [1.85, 1.15], [2.0, 0.6]], 1.6, paint, 0.06));
    chassis.add(mesh(new THREE.BoxGeometry(1.5, 0.3, 0.75), blackM, 0, 1.2, -1.35)); // caçamba
    for (const s of [-1, 1]) {
      chassis.add(bar([s * 0.75, 0.95, -0.85], [s * 0.72, 2.75, -0.8], 0.07, body2));
      chassis.add(bar([s * 0.75, 1.2, 0.75], [s * 0.72, 2.75, 0.2], 0.07, body2));
      chassis.add(bar([s * 0.72, 2.75, -0.8], [s * 0.72, 2.75, 0.2], 0.07, body2));
      chassis.add(mesh(new THREE.BoxGeometry(0.34, 0.1, 0.08), lightM, s * 0.45, 1.05, 2.0));
      chassis.add(mesh(new THREE.BoxGeometry(0.75, 0.12, 1.6), blackM, s * 0.98, 1.15, 0.1)); // para-lamas
    }
    chassis.add(mesh(new THREE.BoxGeometry(1.55, 0.08, 1.15), blackM, 0, 2.8, -0.3)); // teto
    chassis.add(mesh(new THREE.BoxGeometry(1.4, 0.1, 0.1), chrome, 0, 0.7, 2.05)); // para-choque
    for (let i = 0; i < 4; i++) chassis.add(mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), lightM, -0.3 + i * 0.2, 2.9, 0.2)); // barra de LEDs
    exhaust = [[0.5, 0.85, -1.8]];
  } else if (m === 'ferrari') {
    // esportivo italiano vermelho, aberto (spider): entradas laterais e lanternas redondas
    wr = 0.55; track = 1.04; frontZ = 1.35; rearZ = -1.2; rideH = 0.5; seatY = 0.38;
    chassis.add(side([[-1.95, 0.34], [-2.0, 0.95], [-1.2, 1.02], [-0.95, 0.92], [0.5, 0.92], [0.8, 0.88], [2.05, 0.58], [2.15, 0.4], [2.05, 0.32]], 2.1, paint, 0.1));
    for (const s of [-1, 1]) {
      chassis.add(mesh(new THREE.BoxGeometry(0.08, 0.3, 0.7), blackM, s * 0.98, 0.65, -0.55)); // entrada lateral
      for (const dx of [0.35, 0.68]) roundLight(chassis, s * dx, 0.78, -2.02, 0.12, tailM);
      chassis.add(mesh(new THREE.BoxGeometry(0.42, 0.08, 0.3), lightM, s * 0.65, 0.66, 1.88, -0.4));
    }
    chassis.add(mesh(new THREE.BoxGeometry(1.0, 0.18, 0.1), blackM, 0, 0.45, 2.12));
    for (const s of [-1, 1]) chassis.add(mesh(new THREE.BoxGeometry(0.35, 0.5, 0.25), paint, s * 0.4, 1.1, -1.0, -0.2)); // corcovas atrás dos bancos
    windshield(chassis, 0.55, 0.92, 0.6, 1.5, blackM, 0.75);
    chassis.add(mesh(new THREE.BoxGeometry(1.5, 0.08, 0.05), std(0x00a650), 0, 0.98, -1.95)); // friso verde-branco-vermelho
    chassis.add(mesh(new THREE.BoxGeometry(1.0, 0.08, 0.06), std(0xffffff), 0, 0.98, -1.96));
    exhaust = [[-0.25, 0.42, -1.95], [0.25, 0.42, -1.95]];
  } else if (m === 'maserati') {
    // gran turismo azul-escuro: capô comprido, grade oval, três respiros no para-lama
    wr = 0.58; track = 1.04; frontZ = 1.45; rearZ = -1.2; seatY = 0.36;
    chassis.add(side([[-1.95, 0.36], [-2.0, 0.98], [-1.35, 1.05], [0.55, 1.03], [0.85, 1.0], [2.1, 0.86], ['q', 2.25, 0.6, 2.1, 0.36]], 2.1, paint, 0.12));
    const grille = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 16), blackM, 0, 0.62, 2.16, Math.PI / 2); grille.scale.set(1.3, 1, 0.65); chassis.add(grille);
    for (let i = -3; i <= 3; i++) chassis.add(mesh(new THREE.BoxGeometry(0.035, 0.42, 0.12), chrome, i * 0.11, 0.62, 2.18));
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) chassis.add(mesh(new THREE.BoxGeometry(0.06, 0.1, 0.2), blackM, s * 0.99, 0.82, 1.0 - i * 0.28));
      chassis.add(mesh(new THREE.BoxGeometry(0.5, 0.12, 0.1), lightM, s * 0.68, 0.8, 2.05, 0, 0, s * 0.2));
      chassis.add(mesh(new THREE.BoxGeometry(0.55, 0.14, 0.1), tailM, s * 0.6, 0.9, -2.03));
    }
    roof(chassis, { zA: 0.6, zC: -1.6, y0: 1.03, yTop: 2.25, rf: 0.05, rb: -0.9, w: 1.75, mat: paint, pillar: blackM });
    exhaust = [[-0.55, 0.4, -1.95], [-0.38, 0.4, -1.95], [0.38, 0.4, -1.95], [0.55, 0.4, -1.95]];
  } else if (m === 'lambo') {
    // superesportivo em cunha: tudo reto e anguloso, asa traseira enorme
    wr = 0.56; track = 1.08; frontZ = 1.4; rearZ = -1.2; rideH = 0.48; seatY = 0.36;
    chassis.add(side([[-1.95, 0.32], [-2.0, 1.0], [-1.0, 1.08], [-0.85, 0.92], [0.45, 0.92], [2.15, 0.48], [2.2, 0.32]], 2.2, paint, 0.03));
    for (const s of [-1, 1]) {
      chassis.add(mesh(new THREE.BoxGeometry(0.1, 0.35, 0.9), blackM, s * 1.03, 0.7, -0.6, 0, 0, s * 0.15)); // tomadas de ar
      chassis.add(mesh(new THREE.BoxGeometry(0.5, 0.05, 0.08), lightM, s * 0.62, 0.62, 1.98, 0, -s * 0.5, 0)); // faróis em Y
      chassis.add(mesh(new THREE.BoxGeometry(0.06, 0.25, 0.08), lightM, s * 0.45, 0.55, 2.04, 0, 0, s * 0.5));
      chassis.add(mesh(new THREE.BoxGeometry(0.6, 0.06, 0.08), tailM, s * 0.6, 0.85, -2.03));
      chassis.add(mesh(new THREE.BoxGeometry(0.08, 0.6, 0.2), blackM, s * 0.65, 1.3, -1.75));
    }
    chassis.add(mesh(new THREE.BoxGeometry(2.0, 0.08, 0.5), blackM, 0, 1.62, -1.8, 0.12)); // asa
    windshield(chassis, 0.45, 0.92, 0.6, 1.6, blackM, 0.85);
    exhaust = [[0, 0.75, -2.0]];
  }
  // volante e assento
  const seat = mesh(new THREE.BoxGeometry(0.9, 0.7, 0.25), dark, 0, seatY + 0.5, -0.65, -0.2);
  chassis.add(seat);
  const wheelS = new THREE.Group();
  wheelS.position.set(0, seatY + 0.75, 0.55);
  wheelS.rotation.x = -0.9;
  wheelS.add(mesh(new THREE.TorusGeometry(0.28, 0.05, 6, 14), dark));
  chassis.add(wheelS);
  // escapamentos
  for (const e of exhaust) chassis.add(mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.4, 8), chrome, e[0], e[1], e[2] + 0.15, Math.PI / 2));

  const drv = driver(ch);
  drv.position.set(0, seatY, -0.3);
  chassis.add(drv);

  // rodas
  const wheels = [];
  const steerPivots = [];
  const pivots = [];
  for (const [x, z, front] of [[-track, frontZ, true], [track, frontZ, true], [-track, rearZ, false], [track, rearZ, false]]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, wr, z);
    const w = wheel(front ? wr : wr * (m === 'muscle' ? 1.12 : 1), ww, tireMat, chrome, knobby);
    pivot.add(w);
    root.add(pivot);
    pivots.push(pivot);
    wheels.push(w.userData.spin);
    if (front) steerPivots.push(pivot);
  }

  // bolha do escudo
  const shield = new THREE.Mesh(new THREE.SphereGeometry(2.4, 24, 16), new THREE.MeshStandardMaterial({ color: 0x4cc9f0, emissive: 0x4cc9f0, emissiveIntensity: 0.6, transparent: true, opacity: 0.28, depthWrite: false, roughness: 0.1 }));
  shield.position.y = 1.1;
  shield.visible = false;
  root.add(shield);

  // marcador acima do kart (indicador do jogador/alvo)
  const marker = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.7, 4), new THREE.MeshBasicMaterial({ color: 0xffd23f }));
  marker.rotation.x = Math.PI;
  marker.position.y = 3.6 + (rideH - 0.55);
  marker.visible = false;
  root.add(marker);

  const bp = blobParts();
  const blob = new THREE.Mesh(bp.geo, bp.mat);
  blob.scale.set(track * 2 + 1.4, 1, (frontZ - rearZ) + 2.4);
  blob.position.set(0, 0.05, (frontZ + rearZ) / 2);
  blob.userData.sx = blob.scale.x; blob.userData.sz = blob.scale.z;
  blob.renderOrder = 1;
  blob.visible = false;
  root.add(blob);

  // otimização: junta as peças (chassi+piloto, cabeça, cada roda)
  const head = drv.userData.head;
  mergeInto(head);
  mergeInto(chassis, [head]);
  for (const w of wheels) mergeInto(w);

  return {
    root, chassis, wheels, steerPivots, pivots, pivotY: pivots.map((p) => p.position.y), wheelRadius: wr, shield, marker, blob,
    head: drv.userData.head,
    exhaust: exhaust.map((e) => new THREE.Vector3(e[0], e[1], e[2] - 0.1)),
    rearWheels: [new THREE.Vector3(-track, 0.1, rearZ), new THREE.Vector3(track, 0.1, rearZ)],
    height: rideH,
  };
}
