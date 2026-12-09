// Gera as malhas 3D da pista a partir da lógica de Track
import * as THREE from 'three';
import * as T from './textures.js';

// Constrói uma "fita" ao longo de uma polilinha entre dois deslocamentos laterais.
// opts: closed, y0/y1 (altura nas bordas interna/externa), skip(i)->bool, uv: 'along'|'world',
//       vScale (unidades por repetição), uScale (para 'world')
export function ribbon(px, pz, n, closed, off0, off1, opts = {}) {
  const { y0 = 0, y1 = y0, skip = null, uv = 'along', vScale = 10, uScale = 20, step = 1 } = opts;
  const pos = [], uvs = [], idx = [];
  // tangentes
  const tx = new Float32Array(n), tz = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = closed ? (i - 1 + n) % n : Math.max(0, i - 1);
    const b = closed ? (i + 1) % n : Math.min(n - 1, i + 1);
    const dx = px[b] - px[a], dz = pz[b] - pz[a];
    const l = Math.hypot(dx, dz) || 1;
    tx[i] = dx / l; tz[i] = dz / l;
  }
  let dist = 0;
  let runStart = -1;
  const count = closed ? n + 1 : n;
  let prevI = -1;
  for (let k = 0; k < count; k += step) {
    const i = k % n;
    if (prevI >= 0) dist += Math.hypot(px[i] - px[prevI], pz[i] - pz[prevI]);
    prevI = i;
    const skipped = skip && skip(i);
    if (skipped) { runStart = -1; continue; }
    const rx = -tz[i], rz = tx[i];
    const vi = pos.length / 3;
    pos.push(px[i] + rx * off0, y0, pz[i] + rz * off0);
    pos.push(px[i] + rx * off1, y1, pz[i] + rz * off1);
    if (uv === 'world') {
      uvs.push((px[i] + rx * off0) / uScale, (pz[i] + rz * off0) / uScale, (px[i] + rx * off1) / uScale, (pz[i] + rz * off1) / uScale);
    } else {
      uvs.push(0, dist / vScale, 1, dist / vScale);
    }
    if (runStart >= 0) {
      const a = vi - 2, b = vi - 1, c = vi, d = vi + 1;
      // orientação consistente (normal para cima quando off0 < off1)
      idx.push(a, b, c, b, d, c);
    }
    runStart = vi;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Muro vertical a um deslocamento lateral
export function wallStrip(px, pz, n, closed, off, h, opts = {}) {
  const { skip = null, vScale = 6, base = 0 } = opts;
  const pos = [], uvs = [], idx = [];
  const count = closed ? n + 1 : n;
  let dist = 0, prevI = -1, run = false;
  for (let k = 0; k < count; k++) {
    const i = k % n;
    const a = closed ? (i - 1 + n) % n : Math.max(0, i - 1);
    const b = closed ? (i + 1) % n : Math.min(n - 1, i + 1);
    const dx = px[b] - px[a], dz = pz[b] - pz[a];
    const l = Math.hypot(dx, dz) || 1;
    const rx = -dz / l, rz = dx / l;
    if (prevI >= 0) dist += Math.hypot(px[i] - px[prevI], pz[i] - pz[prevI]);
    prevI = i;
    if (skip && skip(i)) { run = false; continue; }
    const x = px[i] + rx * off, z = pz[i] + rz * off;
    const vi = pos.length / 3;
    pos.push(x, base, z, x, base + h, z);
    uvs.push(dist / vScale, 0, dist / vScale, 1);
    if (run) {
      if (off > 0) idx.push(vi - 2, vi - 1, vi, vi - 1, vi + 1, vi);
      else idx.push(vi - 2, vi, vi - 1, vi - 1, vi, vi + 1);
    }
    run = true;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function mat(opts) { return new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...opts }); }

// textura com repetição própria (clona para não alterar a textura compartilhada)
function rep(t, rx, ry) { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); return c; }

// Água com relevo de ondas e reflexo do céu (environment map)
export function waterMaterial(color = 0x2fb6d8, opacity = 0.88, repeat = 60) {
  const n = rep(T.waterNormal(), repeat, repeat);
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.07, metalness: 0.05, normalMap: n, normalScale: new THREE.Vector2(0.55, 0.55), transparent: opacity < 1, opacity, envMapIntensity: 1.4 });
  m.userData.waterNormal = n;
  return m;
}

// textura de fundo por tema: [plano grande, acostamento]
const BIG_GROUND = {
  forest: ['forest', 'grass'], desert: ['dune', 'sand'], ice: ['snow', 'snow'], metro: ['neonGrid', 'concrete'],
};

export function buildTrackMeshes(track, quality) {
  const group = new THREE.Group();
  const def = track.def;
  const theme = def.theme;
  const { px, pz, n } = track;
  const hw = track.halfW;
  const anim = { pads: [], water: null, lava: null, lights: [], extra: [], waterN: [] };
  const hi = quality !== 'low';

  const gapSkip = (i) => track.isGap(track.indexToT(i), 0.5);
  const bridgeSkip = (i) => track.isBridge(track.indexToT(i)) || gapSkip(i);

  // --- asfalto
  const night = !!def.night;
  const roadMat = mat({ map: T.roadTexture(theme), normalMap: hi ? T.roadNormal(theme) : null, roughnessMap: hi ? T.roadRough(theme) : null, normalScale: new THREE.Vector2(0.9, 0.9), roughness: night ? 0.62 : hi ? 1 : 0.88, metalness: night ? 0.08 : 0, envMapIntensity: night ? 1.4 : 0.6 });
  const road = new THREE.Mesh(ribbon(px, pz, n, true, -hw, hw, { y0: 0.03, vScale: 14, skip: gapSkip }), roadMat);
  road.receiveShadow = true;
  group.add(road);

  // --- zebras
  const curbTex = T.curbTexture(theme);
  const curbMat = mat({ map: curbTex, roughness: 0.6 });
  for (const s of [-1, 1]) {
    const g = ribbon(px, pz, n, true, s < 0 ? -hw - 1.6 : hw, s < 0 ? -hw : hw + 1.6, { y0: 0.045, vScale: 4, skip: gapSkip });
    const m = new THREE.Mesh(g, curbMat); m.receiveShadow = true; group.add(m);
  }

  // --- largada: faixa quadriculada
  {
    const f = track.frameAt(0);
    const geo = new THREE.PlaneGeometry(def.width, 3.2);
    const t = rep(T.checkerTexture(), def.width / 8, 1);
    const m = new THREE.Mesh(geo, mat({ map: t }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = f.heading;
    m.position.set(f.x, 0.06, f.z);
    m.receiveShadow = true;
    group.add(m);
    // Pórtico com luzes de largada
    const gantry = new THREE.Group();
    const postMat = mat({ color: theme === 'volcano' || theme === 'metro' ? 0x333344 : 0xeeeeee, metalness: 0.5, roughness: 0.35 });
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(1.2, 12, 1.2), postMat);
      post.position.set(s * (hw + 2.5), 6, 0); post.castShadow = true; gantry.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(def.width + 6.2, 4.4, 1), postMat);
    beam.position.set(0, 10.6, 0); beam.castShadow = true; gantry.add(beam);
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(def.width * 0.9, 2.0), new THREE.MeshBasicMaterial({ map: T.textTexture('PAULINHO E JULIA KART', { w: 1024, h: 112, font: 'bold 78px sans-serif', bg: '#14213d', fg: '#ffd23f', border: '#ff2a6d' }) }));
    banner.position.set(0, 11.6, -0.52); banner.rotation.y = Math.PI; gantry.add(banner);
    const banner2 = new THREE.Mesh(new THREE.PlaneGeometry(def.width * 0.9, 2.0), new THREE.MeshBasicMaterial({ map: T.textTexture('LARGADA · CHEGADA', { w: 1024, h: 112, font: 'bold 78px sans-serif', bg: '#14213d', fg: '#ffffff', border: '#3ee0ff' }) }));
    banner2.position.set(0, 11.6, 0.52); gantry.add(banner2);
    const lights = [];
    for (let i = 0; i < 4; i++) {
      const lm = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0x000000, emissiveIntensity: 2 });
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), lm);
      l.position.set(-2.1 + i * 1.4, 9.4, -0.7); gantry.add(l);
      lights.push(l);
    }
    // bandeiras quadriculadas nas laterais
    const flagT = rep(T.checkerTexture(), 1, 2);
    for (const s of [-1, 1]) {
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6), new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide }));
      flag.position.set(s * (hw + 2.5) + s * 1.3, 8.8, 0); gantry.add(flag);
      anim.extra.push({ flag, base: flag.position.clone(), s });
    }
    anim.lights = lights;
    gantry.position.set(f.x, 0, f.z);
    gantry.rotation.y = f.heading;
    group.add(gantry);
  }

  // --- faixa de terreno + muros
  const wallTex = T.wallTexture(theme);
  const wallMat = mat({ map: wallTex, side: THREE.DoubleSide, roughness: 0.8, emissive: theme === 'metro' ? 0xffffff : 0x000000, emissiveMap: theme === 'metro' ? wallTex : null, emissiveIntensity: theme === 'metro' ? 0.7 : 0 });
  const scNear = (x, z, extra) => track.shortcuts.some((sc) => {
    for (let j = 0; j < sc.m; j++) if ((sc.px[j] - x) ** 2 + (sc.pz[j] - z) ** 2 < (sc.corridor + extra) ** 2) return true;
    return false;
  });
  for (const s of [-1, 1]) {
    const skip = (i) => {
      const t = track.indexToT(i);
      if (track.isBridge(t) || gapSkip(i)) return true;
      if (def.canyon && track.inRange(t, def.canyon.t0, def.canyon.t1)) return true; // o cânion tem paredões próprios
      const x = px[i] + (-track.tz[i]) * s * track.wallDist, z = pz[i] + track.tx[i] * s * track.wallDist;
      return scNear(x, z, 1.5);
    };
    const wh = theme === 'urban' || theme === 'metro' ? 1.3 : theme === 'ice' ? 1.4 : 1.1;
    const w = new THREE.Mesh(wallStrip(px, pz, n, true, s * track.wallDist, wh, { skip }), wallMat);
    w.castShadow = true; w.receiveShadow = true;
    group.add(w);
  }

  // terreno ao redor
  const bandW = 60;
  if (theme === 'tropical' || theme === 'volcano' || theme === 'island') {
    const kind = theme === 'volcano' ? 'rock' : theme === 'island' ? 'jungle' : 'grass';
    const shoulder = theme === 'volcano' ? 'rock' : 'sand';
    const gm = mat({ map: T.groundTexture(kind), normalMap: hi ? T.groundNormal(kind) : null, side: THREE.DoubleSide });
    const sm = mat({ map: T.groundTexture(shoulder), normalMap: hi ? T.groundNormal(shoulder) : null, side: THREE.DoubleSide });
    for (const s of [-1, 1]) {
      const a = s * (hw + 1.5), b = s * (track.wallDist + 2), c = s * bandW, d = s * (bandW + 14);
      // acostamento (areia/rocha)
      const g1 = ribbon(px, pz, n, true, Math.min(a, b), Math.max(a, b), { y0: 0.0, uv: 'world', uScale: 18, skip: bridgeSkip });
      // terreno principal
      const g2 = ribbon(px, pz, n, true, Math.min(b, c), Math.max(b, c), { y0: -0.02, uv: 'world', uScale: 30, skip: bridgeSkip, step: 2 });
      // margem que desce até a água/lava
      const g3 = ribbon(px, pz, n, true, Math.min(c, d), Math.max(c, d), { y0: s < 0 ? -2.6 : -0.02, y1: s < 0 ? -0.02 : -2.6, uv: 'world', uScale: 18, skip: bridgeSkip, step: 2 });
      const m1 = new THREE.Mesh(g1, sm); m1.receiveShadow = true; group.add(m1);
      const m2 = new THREE.Mesh(g2, gm); m2.receiveShadow = true; group.add(m2);
      const m3 = new THREE.Mesh(g3, sm); m3.receiveShadow = true; group.add(m3);
    }
    // ilha: miolo de selva dentro do circuito
    if (theme === 'island') {
      const b = track.bounds();
      const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
      let minD = Infinity;
      for (let i = 0; i < n; i += 4) minD = Math.min(minD, Math.hypot(px[i] - cx, pz[i] - cz));
      const r = Math.max(40, minD - track.wallDist - 6);
      const disk = new THREE.Mesh(new THREE.CircleGeometry(r, 48), mat({ map: rep(T.groundTexture('jungle'), r / 15, r / 15), normalMap: hi ? rep(T.groundNormal('jungle'), r / 15, r / 15) : null }));
      disk.rotation.x = -Math.PI / 2; disk.position.set(cx, -0.06, cz); disk.receiveShadow = true; group.add(disk);
      anim.islandCenter = { x: cx, z: cz, r };
    }
    // mar (água ou lava)
    const isLava = theme === 'volcano';
    if (isLava) {
      const seaTex = rep(T.lavaTexture(), 120, 120);
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({ map: seaTex, emissive: 0xff5a00, emissiveMap: seaTex, emissiveIntensity: 1.3, roughness: 0.6 }));
      sea.rotation.x = -Math.PI / 2; sea.position.y = -1.8;
      group.add(sea);
      anim.lava = seaTex;
    } else {
      const wm = waterMaterial(theme === 'island' ? 0x27b5c9 : 0x2aa8d0, 0.9, 140);
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), wm);
      sea.rotation.x = -Math.PI / 2; sea.position.y = -1.2;
      sea.receiveShadow = true;
      group.add(sea);
      anim.waterN.push({ tex: wm.userData.waterNormal, sx: 0.006, sy: 0.004 });
      // fundo de areia sob a água (dá profundidade)
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), mat({ color: 0xd8c48a }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -3.2; group.add(floor);
    }
  } else if (theme === 'urban') {
    // urbano: chão de asfalto + calçadas
    const gTex = rep(T.groundTexture('asphaltCity'), 80, 80);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), mat({ map: gTex }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.05; ground.receiveShadow = true; group.add(ground);
    const cm = mat({ map: T.groundTexture('concrete'), normalMap: hi ? T.groundNormal('concrete') : null });
    for (const s of [-1, 1]) {
      const a = s * (hw + 1.5), b = s * (track.wallDist + 8);
      const g = ribbon(px, pz, n, true, Math.min(a, b), Math.max(a, b), { y0: 0.01, uv: 'world', uScale: 12 });
      const m = new THREE.Mesh(g, cm); m.receiveShadow = true; group.add(m);
    }
  } else {
    buildBigGround(group, track, anim, hi);
  }

  // --- zonas de superfície (gelo, poças, areia, terra, neve)
  buildZones(group, track, anim, hi);

  // --- atalhos
  for (const sc of track.shortcuts) {
    const surfTex = { road: null, dirt: 'dirt', sand: 'sand', snow: 'snow', ice: 'ice' }[sc.surface];
    const kind = sc.surface === 'dirt' && theme === 'volcano' ? 'rock' : surfTex;
    const tex = sc.surface === 'road' ? T.roadTexture(theme) : T.groundTexture(kind);
    const nrm = !hi ? null : sc.surface === 'road' ? T.roadNormal(theme) : T.groundNormal(kind);
    const m = new THREE.Mesh(ribbon(sc.px, sc.pz, sc.m, false, -sc.halfW, sc.halfW, { y0: 0.025, vScale: 12, uv: sc.surface === 'road' ? 'along' : 'world', uScale: 10 }),
      mat({ map: tex, normalMap: nrm, color: theme === 'volcano' ? 0x8a6a5a : 0xffffff, roughness: sc.surface === 'ice' ? 0.12 : 0.85, envMapIntensity: sc.surface === 'ice' ? 1.5 : 0.5 }));
    m.receiveShadow = true; group.add(m);
    // faixa de terreno do atalho (só nos temas de faixas; nos demais o chão já existe)
    if (!sc.bridge) {
      if (theme === 'tropical' || theme === 'volcano' || theme === 'urban' || theme === 'island') {
        const k2 = theme === 'tropical' || theme === 'island' ? 'sand' : theme === 'volcano' ? 'rock' : 'concrete';
        const gm2 = mat({ map: T.groundTexture(k2), side: THREE.DoubleSide });
        const band = new THREE.Mesh(ribbon(sc.px, sc.pz, sc.m, false, -sc.corridor - 14, sc.corridor + 14, { y0: -0.01, uv: 'world', uScale: 18 }), gm2);
        band.receiveShadow = true; group.add(band);
      }
      // muros do atalho (somente longe da pista principal)
      const skipSc = (j) => { const tmp = {}; track._projectPoly(px, pz, n, true, sc.px[j], sc.pz[j], tmp, 4); return tmp.dist < track.wallDist + 3; };
      for (const s of [-1, 1]) {
        const w = new THREE.Mesh(wallStrip(sc.px, sc.pz, sc.m, false, s * sc.corridor, 1.1, { skip: skipSc }), wallMat);
        w.castShadow = true; group.add(w);
      }
      if (sc.cave) buildArch(group, sc.px, sc.pz, sc.m, false, 6, sc.m - 6, sc.corridor + 0.4, 'cave', track);
    } else {
      // ponte de pedra estreita sobre a lava
      const deckMat = mat({ color: 0x3b2d2a });
      for (const s of [-1, 1]) {
        const skirt = new THREE.Mesh(wallStrip(sc.px, sc.pz, sc.m, false, s * sc.halfW, 3.5, { base: -3.4 }), deckMat);
        group.add(skirt);
      }
      for (let j = 4; j < sc.m - 4; j += 10) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.8, 5, 7), deckMat);
        p.position.set(sc.px[j], -3.5, sc.pz[j]); group.add(p);
      }
    }
  }

  // --- pontes da pista principal
  for (const b of track.bridges) {
    const deckCol = { lava: 0x2f2725, void: 0x9fd8f0 }[b.hazard] || 0x8a5a2b;
    const deckMat = b.hazard === 'void' && theme === 'ice'
      ? mat({ color: 0xbfe8ff, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85, envMapIntensity: 1.6 })
      : mat({ color: deckCol, map: b.hazard === 'lava' ? null : T.wallTexture('tropical') });
    const i0 = Math.floor(b.t0 * n), i1 = Math.ceil(b.t1 * n);
    const skip = (i) => !(i >= i0 - 1 && i <= i1 + 1);
    for (const s of [-1, 1]) {
      const skirt = new THREE.Mesh(wallStrip(px, pz, n, true, s * (hw + 1.6), 3.2, { skip, base: -3.15 }), deckMat);
      group.add(skirt);
    }
    const under = new THREE.Mesh(ribbon(px, pz, n, true, -hw - 1.6, hw + 1.6, { y0: -0.5, skip }), deckMat);
    group.add(under);
    const railMat = mat({ color: theme === 'ice' ? 0xe8f8ff : 0x6b4423 });
    for (let i = i0 + 4; i < i1; i += 12) {
      for (const s of [-1, 1]) {
        const x = px[i] - track.tz[i] * s * (hw + 1.2), z = pz[i] + track.tx[i] * s * (hw + 1.2);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.6, 6), railMat);
        post.position.set(x, 0.8, z); post.castShadow = true; group.add(post);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.2, b.hazard === 'void' ? 30 : 6, 8), deckMat);
        pillar.position.set(x, b.hazard === 'void' ? -15 : -3.5, z); group.add(pillar);
      }
    }
    // rio cruzando sob a ponte (tropical)
    if (b.hazard === 'water' && theme === 'tropical') {
      const fm = track.frameAt((b.t0 + b.t1) / 2);
      const len = (b.t1 - b.t0) * track.length;
      const wm = waterMaterial(0x34b8dc, 0.9, 8);
      const river = new THREE.Mesh(new THREE.PlaneGeometry(len - 6, 260), wm);
      river.rotation.x = -Math.PI / 2; river.rotation.z = fm.heading + Math.PI / 2;
      river.position.set(fm.x, -0.9, fm.z);
      group.add(river);
      anim.waterN.push({ tex: wm.userData.waterNormal, sx: 0, sy: 0.25 });
    }
  }

  // --- rampas
  for (const r of track.ramps) {
    const f = track.frameAt(r.t);
    const w = def.width + 3.2;
    const geo = new THREE.BufferGeometry();
    const L = r.len, H = r.height, W = w / 2;
    const v = [
      -W, 0.03, 0, W, 0.03, 0, -W, H, L, W, H, L, // topo inclinado
      -W, 0, L, W, 0, L, // base da frente
    ];
    const idx = [0, 2, 1, 1, 2, 3, 2, 4, 3, 3, 4, 5, 0, 4, 2, 1, 3, 5];
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, w / 6, 0, 0, L / 6, w / 6, L / 6, 0, 0, w / 6, 0], 2));
    geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat({ map: T.rampTexture(r.gap ? '#ff4d4d' : '#ffd23f'), roughness: 0.6 }));
    m.position.set(f.x, 0, f.z); m.rotation.y = f.heading;
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
    if (r.gap) {
      // placa "SALTO!" e luzes na borda do vão
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(def.width * 0.7, 1.8), new THREE.MeshBasicMaterial({ map: T.textTexture('⚠ SALTO! ACELERE ⚠', { bg: '#1a1a1a', fg: '#ffd23f', border: '#ff4d4d' }), side: THREE.DoubleSide }));
      const fs = track.frameAt(r.t - 30 / track.length);
      sign.position.set(fs.x, 7.5, fs.z); sign.rotation.y = fs.heading + Math.PI;
      group.add(sign);
      for (const s of [-1, 1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 7.5, 6), mat({ color: 0x333333 }));
        pole.position.set(fs.x + fs.rx * s * def.width * 0.36, 3.75, fs.z + fs.rz * s * def.width * 0.36); group.add(pole);
      }
    }
  }

  // --- pads de turbo
  for (const p of track.boostPads) {
    const t = rep(T.chevronTexture('#ffb703'), 1, 1.5);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 7), new THREE.MeshStandardMaterial({ map: t, emissive: 0xff9500, emissiveMap: t, emissiveIntensity: 1.4, roughness: 0.4 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = Math.atan2(p.tx, p.tz) + Math.PI;
    m.position.set(p.x, 0.07, p.z);
    group.add(m);
    anim.pads.push(t);
  }

  // --- túneis
  for (const tu of track.tunnels) {
    const i0 = Math.floor(tu.t0 * n), i1 = Math.ceil(tu.t1 * n);
    buildArch(group, px, pz, n, true, i0, i1, track.wallDist + 0.3, tu.style || 'neon', track);
  }

  return { group, anim };
}

// Arco/túnel ao longo de uma polilinha (túneis neon, caverna, tronco oco, gelo)
function buildArch(group, px, pz, n, closed, i0, i1, R, style, track) {
  const seg = 14;
  const pos = [], uvs = [], idx = [];
  let rows = 0;
  const tan = (k) => {
    const a = closed ? (k - 1 + n) % n : Math.max(0, k - 1), b = closed ? (k + 1) % n : Math.min(n - 1, k + 1);
    const dx = px[b] - px[a], dz = pz[b] - pz[a]; const l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l];
  };
  const hMul = style === 'tree' ? 0.75 : style === 'cave' ? 0.7 : 0.62;
  for (let i = i0; i <= i1; i += 2) {
    const k = closed ? i % n : Math.min(n - 1, i);
    const [tx, tz] = tan(k);
    const rx = -tz, rz = tx;
    for (let a = 0; a <= seg; a++) {
      const ang = (a / seg) * Math.PI;
      const c = Math.cos(ang), s = Math.sin(ang);
      const wob = style === 'cave' || style === 'tree' ? 1 + Math.sin(a * 2.1 + i * 0.3) * 0.05 : 1;
      pos.push(px[k] + rx * c * R * wob, s * R * hMul * wob, pz[k] + rz * c * R * wob);
      uvs.push(a / seg * 4, rows * 0.25);
    }
    if (rows > 0) {
      const b0 = (rows - 1) * (seg + 1), b1 = rows * (seg + 1);
      for (let a = 0; a < seg; a++) idx.push(b0 + a, b1 + a, b0 + a + 1, b0 + a + 1, b1 + a, b1 + a + 1);
    }
    rows++;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  const col = { neon: 0x9999aa, cave: 0xffffff, tree: 0xffffff, ice: 0xffffff }[style] || 0x9999aa;
  const tm = new THREE.Mesh(geo, mat({ map: T.tunnelTexture(style), side: THREE.DoubleSide, color: col, transparent: style === 'ice', opacity: style === 'ice' ? 0.88 : 1, roughness: style === 'ice' ? 0.15 : 0.9, envMapIntensity: style === 'ice' ? 1.5 : 0.5 }));
  tm.castShadow = true; tm.receiveShadow = true;
  group.add(tm);
  // luzes no teto (instâncias; cor por estilo)
  const lightCol = { neon: 0xfff0c0, cave: 0xff7a2a, tree: 0x9dff6a, ice: 0x8fe8ff }[style] || 0xfff0c0;
  const lightMat = new THREE.MeshBasicMaterial({ color: lightCol });
  const lightGeo = style === 'neon' ? new THREE.BoxGeometry(2.2, 0.2, 5) : new THREE.SphereGeometry(0.5, 8, 6);
  const cnt = Math.max(1, Math.floor((i1 - i0) / 6));
  const inst = new THREE.InstancedMesh(lightGeo, lightMat, cnt * 2);
  const dummy = new THREE.Object3D();
  let c = 0;
  for (let i = i0 + 3; i < i1 && c < cnt * 2; i += 6) {
    const k = closed ? i % n : Math.min(n - 1, i);
    const [tx, tz] = tan(k);
    for (const s of [-1, 1]) {
      const rx = -tz, rz = tx;
      const ang = s < 0 ? Math.PI * 0.62 : Math.PI * 0.38;
      dummy.position.set(px[k] + rx * Math.cos(ang) * (R - 0.4), Math.sin(ang) * R * hMul - 0.3, pz[k] + rz * Math.cos(ang) * (R - 0.4));
      dummy.rotation.set(0, Math.atan2(tx, tz), 0);
      dummy.updateMatrix(); inst.setMatrixAt(c++, dummy.matrix);
    }
  }
  inst.count = c;
  group.add(inst);
  // fachadas
  const frameCol = { neon: 0x3a3a48, cave: 0x8a6a5a, tree: 0xa0784a, ice: 0xe8f8ff }[style] || 0x3a3a48;
  for (const ii of [i0, i1]) {
    const k = closed ? ii % n : Math.min(n - 1, ii);
    const [tx, tz] = tan(k);
    const fr = new THREE.Mesh(style === 'neon' ? new THREE.BoxGeometry(R * 2 + 6, 4, 2.5) : new THREE.TorusGeometry(R + 0.6, 1.6, 6, 16, Math.PI), mat({ color: frameCol, map: style === 'neon' ? null : T.tunnelTexture(style) }));
    fr.position.set(px[k], style === 'neon' ? R * hMul + 1 : 0, pz[k]);
    fr.rotation.y = Math.atan2(tx, tz);
    if (style !== 'neon') { fr.rotation.y += Math.PI / 2; fr.scale.y = hMul; fr.rotation.order = 'YXZ'; }
    fr.castShadow = true;
    group.add(fr);
    if (style === 'neon') {
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.6), new THREE.MeshBasicMaterial({ map: T.textTexture('TÚNEL NEON', { bg: '#120d2a', fg: '#3ee0ff', border: '#ff2a6d' }), side: THREE.DoubleSide }));
      sign.position.copy(fr.position); sign.position.y += 0.1;
      sign.rotation.y = fr.rotation.y;
      sign.translateZ(ii === i0 ? -1.3 : 1.3);
      if (ii === i0) sign.rotation.y += Math.PI;
      group.add(sign);
    }
  }
}

// Chão contínuo (floresta, deserto, gelo, metrópole) com buracos onde há vão, rio ou fenda
function buildBigGround(group, track, anim, hi) {
  const def = track.def, theme = def.theme;
  const { px, pz, n } = track;
  const hw = track.halfW;
  const [bigKind, shKind] = BIG_GROUND[theme];
  const b = track.bounds();
  const M = 650;
  const x0 = b.minX - M, x1 = b.maxX + M, z0 = b.minZ - M, z1 = b.maxZ + M;
  // contorno (no plano XY da forma: y = -z)
  const shape = new THREE.Shape();
  shape.moveTo(x0, -z0); shape.lineTo(x1, -z0); shape.lineTo(x1, -z1); shape.lineTo(x0, -z1); shape.lineTo(x0, -z0);
  const holes = [];
  // vãos dos saltos e das pontes
  const addHole = (t0, t1, latW, hazard) => {
    const pts = [];
    const steps = 10;
    for (let k = 0; k <= steps; k++) { const f = track.frameAt(t0 + (t1 - t0) * k / steps); pts.push([f.x + f.rx * latW, f.z + f.rz * latW]); }
    for (let k = steps; k >= 0; k--) { const f = track.frameAt(t0 + (t1 - t0) * k / steps); pts.push([f.x - f.rx * latW, f.z - f.rz * latW]); }
    holes.push({ pts, hazard, t0, t1, latW });
  };
  for (const r of track.gaps) addHole(r.g0 / track.length, r.g1 / track.length, r.hazard === 'water' ? 55 : track.wallDist + 14, r.hazard);
  for (const br of track.bridges) addHole(br.t0 + 2 / track.length, br.t1 - 2 / track.length, br.hazard === 'water' ? 55 : track.wallDist + 14, br.hazard);
  for (const h of holes) {
    const p = new THREE.Path();
    h.pts.forEach(([x, z], i) => (i ? p.lineTo(x, -z) : p.moveTo(x, -z)));
    p.closePath();
    shape.holes.push(p);
  }
  const geo = new THREE.ShapeGeometry(shape, 1);
  geo.rotateX(-Math.PI / 2);
  // UV em coordenadas de mundo
  const uv = geo.attributes.uv, pos = geo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 24, pos.getZ(i) / 24);
  const gm = mat({ map: T.groundTexture(bigKind), normalMap: hi ? T.groundNormal(bigKind) : null, roughnessMap: hi ? T.groundRough(bigKind) : null, roughness: theme === 'ice' ? 0.6 : 1 });
  const ground = new THREE.Mesh(geo, gm);
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  group.add(ground);
  // acostamento (do meio-fio até o muro)
  const gapSkip = (i) => track.isGap(track.indexToT(i), 0.5) || track.isBridge(track.indexToT(i));
  const sm = mat({ map: T.groundTexture(shKind), normalMap: hi ? T.groundNormal(shKind) : null, roughness: 0.9 });
  for (const s of [-1, 1]) {
    const a = s * (hw + 1.5), c = s * (track.wallDist + 3);
    const g1 = ribbon(px, pz, n, true, Math.min(a, c), Math.max(a, c), { y0: 0.0, uv: 'world', uScale: 14, skip: gapSkip });
    const m1 = new THREE.Mesh(g1, sm); m1.receiveShadow = true; group.add(m1);
  }
  // paredes e fundo dos buracos
  const rockCol = { desert: 0xb5603a, ice: 0x9fcfee, metro: 0x22203a, forest: 0x5a4a3a }[theme];
  const wallM = mat({ map: T.groundTexture(theme === 'desert' ? 'canyon' : theme === 'ice' ? 'ice' : 'rock'), color: rockCol, side: THREE.DoubleSide });
  for (const h of holes) {
    const depth = h.hazard === 'water' ? 3.5 : 45;
    const xs = new Float32Array(h.pts.length), zs = new Float32Array(h.pts.length);
    h.pts.forEach(([x, z], i) => { xs[i] = x; zs[i] = z; });
    const wall = new THREE.Mesh(wallStrip(xs, zs, h.pts.length, true, 0, depth, { base: -depth - 0.05, vScale: 10 }), wallM);
    group.add(wall);
    if (h.hazard === 'water') {
      const wm = waterMaterial(theme === 'forest' ? 0x3aa6a0 : 0x2aa8d0, 0.9, 6);
      const f = track.frameAt((h.t0 + h.t1) / 2);
      const len = (h.t1 - h.t0) * track.length;
      const river = new THREE.Mesh(new THREE.PlaneGeometry(len + 4, h.latW * 2 + 4), wm);
      river.rotation.x = -Math.PI / 2; river.rotation.z = f.heading + Math.PI / 2;
      river.position.set(f.x, -1.2, f.z);
      group.add(river);
      anim.waterN.push({ tex: wm.userData.waterNormal, sx: 0.0, sy: 0.18 });
      const bed = new THREE.Mesh(new THREE.PlaneGeometry(len + 4, h.latW * 2 + 4), mat({ color: 0x4a6a4a }));
      bed.rotation.copy(river.rotation); bed.position.set(f.x, -3.4, f.z); group.add(bed);
      anim.rivers = anim.rivers || [];
      anim.rivers.push({ x: f.x, z: f.z, heading: f.heading, len, w: h.latW });
    } else {
      // fundo escuro (ou luzes da cidade lá embaixo, na metrópole)
      const f = track.frameAt((h.t0 + h.t1) / 2);
      const len = (h.t1 - h.t0) * track.length;
      const bm = theme === 'metro'
        ? new THREE.MeshBasicMaterial({ map: rep(T.futureEmissive(2), 6, 6), color: 0x8888ff })
        : mat({ color: theme === 'ice' ? 0x1a3a5a : 0x2a140c });
      const bot = new THREE.Mesh(new THREE.PlaneGeometry(len + 6, h.latW * 2 + 6), bm);
      bot.rotation.x = -Math.PI / 2; bot.rotation.z = f.heading + Math.PI / 2;
      bot.position.set(f.x, -depth, f.z);
      group.add(bot);
    }
  }
}

// Decalques das zonas de superfície sobre a pista
function buildZones(group, track, anim, hi) {
  const { px, pz, n } = track;
  const hw = track.halfW;
  const mats = {};
  const getMat = (surface) => {
    if (mats[surface]) return mats[surface];
    let m;
    if (surface === 'ice') m = mat({ map: T.groundTexture('ice'), color: 0xe8f8ff, roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.86, envMapIntensity: 1.8, polygonOffset: true, polygonOffsetFactor: -2 });
    else if (surface === 'puddle') { m = waterMaterial(0x4a6a7a, 0.72, 4); m.polygonOffset = true; m.polygonOffsetFactor = -2; anim.waterN.push({ tex: m.userData.waterNormal, sx: 0.01, sy: 0.02 }); }
    else m = mat({ map: T.groundTexture(surface === 'dirt' ? 'mud' : surface), normalMap: hi ? T.groundNormal(surface === 'dirt' ? 'mud' : surface) : null, transparent: true, opacity: 0.95, polygonOffset: true, polygonOffsetFactor: -2 });
    mats[surface] = m;
    return m;
  };
  for (const z of track.zones) {
    const i0 = Math.floor(z.t0 * n), i1 = Math.ceil(z.t1 * n);
    const inZone = (i) => !(i >= i0 && i <= i1);
    const lat0 = Math.max(z.lat0, -3) * hw, lat1 = Math.min(z.lat1, 3) * hw;
    const g = ribbon(px, pz, n, true, lat0, lat1, { y0: z.surface === 'puddle' ? 0.06 : 0.055, uv: 'world', uScale: z.surface === 'puddle' ? 8 : 10, skip: inZone });
    // borda irregular: encolhe os vértices das pontas (alpha não é necessário)
    const m = new THREE.Mesh(g, getMat(z.surface));
    m.receiveShadow = true;
    group.add(m);
  }
}
