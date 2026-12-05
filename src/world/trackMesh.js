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

export function buildTrackMeshes(track, quality) {
  const group = new THREE.Group();
  const def = track.def;
  const theme = def.theme;
  const { px, pz, n } = track;
  const hw = track.halfW;
  const anim = { pads: [], water: null, lava: null, lights: [], extra: [] };

  const bridgeSkip = (i) => track.isBridge(track.indexToT(i));

  // --- asfalto
  const roadTex = T.roadTexture(theme);
  const road = new THREE.Mesh(ribbon(px, pz, n, true, -hw, hw, { y0: 0.03, vScale: 14 }), mat({ map: roadTex, roughness: 0.85 }));
  road.receiveShadow = true;
  group.add(road);

  // --- zebras
  const curbTex = T.curbTexture(theme);
  const curbMat = mat({ map: curbTex, roughness: 0.7 });
  for (const s of [-1, 1]) {
    const g = ribbon(px, pz, n, true, s < 0 ? -hw - 1.6 : hw, s < 0 ? -hw : hw + 1.6, { y0: 0.045, vScale: 4 });
    const m = new THREE.Mesh(g, curbMat); m.receiveShadow = true; group.add(m);
  }

  // --- largada: faixa quadriculada
  {
    const f = track.frameAt(0);
    const geo = new THREE.PlaneGeometry(def.width, 3.2);
    const t = T.checkerTexture().clone(); t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(def.width / 8, 1);
    const m = new THREE.Mesh(geo, mat({ map: t }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = f.heading;
    m.position.set(f.x, 0.06, f.z);
    m.receiveShadow = true;
    group.add(m);
    // Pórtico com luzes de largada
    const gantry = new THREE.Group();
    const postMat = mat({ color: theme === 'volcano' ? 0x333333 : 0xeeeeee, metalness: 0.4, roughness: 0.4 });
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(1.2, 12, 1.2), postMat);
      post.position.set(s * (hw + 2.5), 6, 0); post.castShadow = true; gantry.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(def.width + 6.2, 4.4, 1), postMat);
    beam.position.set(0, 10.6, 0); beam.castShadow = true; gantry.add(beam);
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(def.width * 0.9, 2.0), new THREE.MeshBasicMaterial({ map: T.textTexture('JULIA E PAULINHO CART', { w: 1024, h: 112, font: 'bold 78px sans-serif', bg: '#14213d', fg: '#ffd23f', border: '#ff2a6d' }) }));
    banner.position.set(0, 11.6, -0.52); banner.rotation.y = Math.PI; gantry.add(banner);
    const lights = [];
    for (let i = 0; i < 4; i++) {
      const lm = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0x000000, emissiveIntensity: 2 });
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), lm);
      l.position.set(-2.1 + i * 1.4, 9.4, -0.7); gantry.add(l);
      lights.push(l);
    }
    anim.lights = lights;
    gantry.position.set(f.x, 0, f.z);
    gantry.rotation.y = f.heading;
    group.add(gantry);
  }

  // --- faixa de terreno + muros
  const wallTex = T.wallTexture(theme);
  const wallMat = mat({ map: wallTex, side: THREE.DoubleSide, roughness: 0.8 });
  const scNear = (x, z, extra) => track.shortcuts.some((sc) => {
    for (let j = 0; j < sc.m; j++) if ((sc.px[j] - x) ** 2 + (sc.pz[j] - z) ** 2 < (sc.corridor + extra) ** 2) return true;
    return false;
  });
  const tmpF = {};
  for (const s of [-1, 1]) {
    const skip = (i) => {
      const t = track.indexToT(i);
      if (track.isBridge(t)) return true;
      const x = px[i] + (-track.tz[i]) * s * track.wallDist, z = pz[i] + track.tx[i] * s * track.wallDist;
      return scNear(x, z, 1.5);
    };
    const wh = theme === 'urban' ? 1.3 : 1.1;
    const w = new THREE.Mesh(wallStrip(px, pz, n, true, s * track.wallDist, wh, { skip }), wallMat);
    w.castShadow = true; w.receiveShadow = true;
    group.add(w);
  }

  // terreno ao redor
  const bandW = 60;
  if (theme === 'tropical' || theme === 'volcano') {
    const kind = theme === 'tropical' ? 'grass' : 'rock';
    const gTex = T.groundTexture(kind);
    const gm = mat({ map: gTex, side: THREE.DoubleSide });
    const sandTex = T.groundTexture(theme === 'tropical' ? 'sand' : 'rock');
    const sm = mat({ map: sandTex, side: THREE.DoubleSide });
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
    // mar (água ou lava)
    const isLava = theme === 'volcano';
    const seaTex = (isLava ? T.lavaTexture() : T.waterTexture()).clone();
    seaTex.needsUpdate = true;
    seaTex.wrapS = seaTex.wrapT = THREE.RepeatWrapping;
    seaTex.repeat.set(120, 120);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), isLava
      ? new THREE.MeshStandardMaterial({ map: seaTex, emissive: 0xff5a00, emissiveMap: seaTex, emissiveIntensity: 1.3, roughness: 0.6 })
      : new THREE.MeshStandardMaterial({ map: seaTex, color: 0x9fe8ff, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.92 }));
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = isLava ? -1.8 : -1.2;
    sea.receiveShadow = !isLava;
    group.add(sea);
    if (isLava) anim.lava = seaTex; else anim.water = seaTex;
    // fundo de areia sob a água (dá profundidade)
    if (!isLava) {
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), mat({ color: 0xd8c48a }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -3.2; group.add(floor);
    }
  } else {
    // urbano: chão de asfalto + calçadas
    const gTex = T.groundTexture('asphaltCity').clone(); gTex.needsUpdate = true;
    gTex.wrapS = gTex.wrapT = THREE.RepeatWrapping; gTex.repeat.set(80, 80);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), mat({ map: gTex }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.05; ground.receiveShadow = true; group.add(ground);
    const cm = mat({ map: T.groundTexture('concrete') });
    for (const s of [-1, 1]) {
      const a = s * (hw + 1.5), b = s * (track.wallDist + 8);
      const g = ribbon(px, pz, n, true, Math.min(a, b), Math.max(a, b), { y0: 0.01, uv: 'world', uScale: 12 });
      const m = new THREE.Mesh(g, cm); m.receiveShadow = true; group.add(m);
    }
  }

  // --- atalhos
  for (const sc of track.shortcuts) {
    const tex = sc.surface === 'road' ? T.roadTexture(theme) : T.groundTexture(theme === 'volcano' ? 'rock' : 'dirt');
    const m = new THREE.Mesh(ribbon(sc.px, sc.pz, sc.m, false, -sc.halfW, sc.halfW, { y0: 0.025, vScale: 12, uv: sc.surface === 'road' ? 'along' : 'world', uScale: 10 }),
      mat({ map: tex, color: theme === 'volcano' ? 0x8a6a5a : 0xffffff }));
    m.receiveShadow = true; group.add(m);
    // faixa de terreno do atalho
    if (!sc.bridge) {
      const kind = theme === 'tropical' ? 'sand' : theme === 'volcano' ? 'rock' : 'concrete';
      const gm2 = mat({ map: T.groundTexture(kind), side: THREE.DoubleSide });
      const band = new THREE.Mesh(ribbon(sc.px, sc.pz, sc.m, false, -sc.corridor - 14, sc.corridor + 14, { y0: -0.01, uv: 'world', uScale: 18 }), gm2);
      band.receiveShadow = true; group.add(band);
      // muros do atalho (somente longe da pista principal)
      const skipSc = (j) => {
        const x = sc.px[j], z = sc.pz[j];
        return track.distanceToRoads ? (() => { const tmp = {}; track._projectPoly(px, pz, n, true, x, z, tmp, 4); return tmp.dist < track.wallDist + 3; })() : false;
      };
      for (const s of [-1, 1]) {
        const w = new THREE.Mesh(wallStrip(sc.px, sc.pz, sc.m, false, s * sc.corridor, 1.1, { skip: skipSc }), wallMat);
        w.castShadow = true; group.add(w);
      }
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
    const deckMat = mat({ color: b.hazard === 'lava' ? 0x2f2725 : 0x8a5a2b, map: b.hazard === 'lava' ? null : T.wallTexture('tropical') });
    const i0 = Math.floor(b.t0 * n), i1 = Math.ceil(b.t1 * n);
    const skip = (i) => !(i >= i0 - 1 && i <= i1 + 1);
    for (const s of [-1, 1]) {
      const skirt = new THREE.Mesh(wallStrip(px, pz, n, true, s * (hw + 1.6), 3.2, { skip, base: -3.15 }), deckMat);
      group.add(skirt);
    }
    const under = new THREE.Mesh(ribbon(px, pz, n, true, -hw - 1.6, hw + 1.6, { y0: -0.5, skip }), deckMat);
    group.add(under);
    for (let i = i0 + 4; i < i1; i += 12) {
      for (const s of [-1, 1]) {
        const x = px[i] - track.tz[i] * s * (hw + 1.2), z = pz[i] + track.tx[i] * s * (hw + 1.2);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.6, 6), deckMat);
        post.position.set(x, 0.8, z); post.castShadow = true; group.add(post);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.2, 6, 8), deckMat);
        pillar.position.set(x, -3.5, z); group.add(pillar);
      }
    }
    // rio cruzando sob a ponte (tropical)
    if (b.hazard === 'water') {
      const fm = track.frameAt((b.t0 + b.t1) / 2);
      const len = (b.t1 - b.t0) * track.length;
      const riverTex = T.waterTexture().clone(); riverTex.needsUpdate = true;
      riverTex.wrapS = riverTex.wrapT = THREE.RepeatWrapping; riverTex.repeat.set(4, 40);
      const river = new THREE.Mesh(new THREE.PlaneGeometry(len - 6, 260), new THREE.MeshStandardMaterial({ map: riverTex, color: 0x9fe8ff, roughness: 0.15, transparent: true, opacity: 0.9 }));
      river.rotation.x = -Math.PI / 2; river.rotation.z = fm.heading + Math.PI / 2;
      river.position.set(fm.x, -0.9, fm.z);
      group.add(river);
      anim.extra.push({ tex: riverTex, speed: [0, 0.3] });
    }
  }

  // --- rampas
  const rampMat = mat({ map: T.rampTexture(), roughness: 0.6 });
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
    const m = new THREE.Mesh(geo, rampMat);
    m.position.set(f.x, 0, f.z); m.rotation.y = f.heading;
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
  }

  // --- pads de turbo
  for (const p of track.boostPads) {
    const t = T.chevronTexture('#ffb703').clone(); t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 1.5);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 7), new THREE.MeshStandardMaterial({ map: t, emissive: 0xff9500, emissiveMap: t, emissiveIntensity: 1.4, roughness: 0.4 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = Math.atan2(p.tx, p.tz) + Math.PI;
    m.position.set(p.x, 0.07, p.z);
    group.add(m);
    anim.pads.push(t);
  }

  // --- túneis
  for (const tu of track.tunnels) {
    const i0 = Math.floor(tu.t0 * n), i1 = Math.ceil(tu.t1 * n);
    const R = track.wallDist + 0.3;
    const seg = 14;
    const pos = [], uvs = [], idx = [];
    let rows = 0;
    for (let i = i0; i <= i1; i += 2) {
      const k = i % n;
      const rx = -track.tz[k], rz = track.tx[k];
      for (let a = 0; a <= seg; a++) {
        const ang = (a / seg) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        pos.push(px[k] + rx * c * R, s * R * 0.62, pz[k] + rz * c * R);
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
    const tm = new THREE.Mesh(geo, mat({ map: T.tunnelTexture(), side: THREE.DoubleSide, color: 0x9999aa }));
    tm.castShadow = true; tm.receiveShadow = true;
    group.add(tm);
    // faixas de luz no teto
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xfff0c0 });
    const lightGeo = new THREE.BoxGeometry(2.2, 0.2, 5);
    const cnt = Math.floor((i1 - i0) / 6);
    const inst = new THREE.InstancedMesh(lightGeo, lightMat, cnt * 2);
    const dummy = new THREE.Object3D();
    let c = 0;
    for (let i = i0 + 3; i < i1 && c < cnt * 2; i += 6) {
      const k = i % n;
      for (const s of [-1, 1]) {
        const rx = -track.tz[k], rz = track.tx[k];
        const ang = s < 0 ? Math.PI * 0.62 : Math.PI * 0.38;
        dummy.position.set(px[k] + rx * Math.cos(ang) * (R - 0.4), Math.sin(ang) * R * 0.62 - 0.3, pz[k] + rz * Math.cos(ang) * (R - 0.4));
        dummy.rotation.set(0, Math.atan2(track.tx[k], track.tz[k]), 0);
        dummy.updateMatrix(); inst.setMatrixAt(c++, dummy.matrix);
      }
    }
    inst.count = c;
    group.add(inst);
    // fachadas
    for (const ii of [i0, i1]) {
      const k = ii % n;
      const fr = new THREE.Mesh(new THREE.BoxGeometry(R * 2 + 6, 4, 2.5), mat({ color: 0x3a3a48 }));
      fr.position.set(px[k], R * 0.62 + 1, pz[k]);
      fr.rotation.y = Math.atan2(track.tx[k], track.tz[k]);
      fr.castShadow = true;
      group.add(fr);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.6), new THREE.MeshBasicMaterial({ map: T.textTexture('TÚNEL NEON', { bg: '#120d2a', fg: '#3ee0ff', border: '#ff2a6d' }), side: THREE.DoubleSide }));
      sign.position.copy(fr.position); sign.position.y += 0.1;
      sign.rotation.y = fr.rotation.y;
      sign.translateZ(ii === i0 ? -1.3 : 1.3);
      if (ii === i0) sign.rotation.y += Math.PI;
      group.add(sign);
    }
  }

  return { group, anim };
}
