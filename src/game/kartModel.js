// Modelos 3D dos karts e pilotos construídos com primitivas (estilo "toy")
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Material único compartilhado por todos os karts (cores por vértice): reduz chamadas de desenho
// de ~40 por kart para ~6, essencial para celulares.
let SHARED_MAT = null;
function sharedMat() {
  if (!SHARED_MAT) SHARED_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.22 });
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
  const paint = std(ch.color, { metalness: 0.35, roughness: 0.35 });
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
  for (const [x, z, front] of [[-track, frontZ, true], [track, frontZ, true], [-track, rearZ, false], [track, rearZ, false]]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, wr, z);
    const w = wheel(front ? wr : wr * (m === 'muscle' ? 1.12 : 1), ww, tireMat, chrome, knobby);
    pivot.add(w);
    root.add(pivot);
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
    root, chassis, wheels, steerPivots, wheelRadius: wr, shield, marker, blob,
    head: drv.userData.head,
    exhaust: exhaust.map((e) => new THREE.Vector3(e[0], e[1], e[2] - 0.1)),
    rearWheels: [new THREE.Vector3(-track, 0.1, rearZ), new THREE.Vector3(track, 0.1, rearZ)],
    height: rideH,
  };
}
