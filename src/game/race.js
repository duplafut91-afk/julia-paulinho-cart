// Corrida: monta a cena (em etapas, com barra de progresso), controla karts, IA, itens, voltas,
// posições e eventos. Suporta 1 ou 2 jogadores humanos (tela dividida) + karts da IA.
import * as THREE from 'three';
import { Track } from '../world/track.js';
import { buildTrackMeshes } from '../world/trackMesh.js';
import { buildScenery, buildObstacles, buildSky } from '../world/scenery.js';
import { Hazards } from '../world/hazards.js';
import { mergeStatic, simplifyMaterials } from '../world/merge.js';
import { setTextureQuality } from '../world/textures.js';
import { setKartQuality } from './kartModel.js';
import { Kart, KART_RADIUS, TIER_COLORS } from './kart.js';
import { AIDriver } from './ai.js';
import { ItemSystem } from './items.js';
import { Effects } from './particles.js';
import { Trails } from './trail.js';
import { SkidMarks } from './skids.js';
import { PostFX, postMode } from './post.js';
import { CameraRig } from './camera.js';
import { CHARACTERS, BODIES, computeStats, DIFFICULTIES, ITEMS, BALANCE } from '../config.js';
import { isLoose } from '../world/surfaces.js';
import { clamp, rand, pick } from '../util.js';

const STEP = 1 / 120;
const INTRO_TIME = 3.0;
const COUNTDOWN = 3.0;
const FINISH_GRACE = 45; // 2 jogadores: segundos para o outro terminar depois que o 1º humano cruza

export const PLAYER_COLORS = [0xffd23f, 0x3ee0ff];

const DUST = { tropical: 0xe0cc95, volcano: 0x5a4440, urban: 0x9a9aa4, forest: 0x8a6a3a, desert: 0xe0c08a, ice: 0xffffff, island: 0xe6d29a, metro: 0x8a8aa4 };

// Resolve o modo de sombra: 'off' (sombra simples "blob"), 'low' (reais, 1024) ou 'high' (reais suaves)
export function shadowMode(settings, multi) {
  const pref = settings.shadows || 'auto';
  if (pref !== 'auto') return pref;
  const q = settings.quality;
  if (q === 'low') return 'off';
  if (q === 'medium') return multi ? 'off' : 'low';
  return 'high';
}

const nextFrame = () => new Promise((ok) => (typeof requestAnimationFrame !== 'undefined' ? requestAnimationFrame(() => ok()) : setTimeout(ok, 0)));

export class Race {
  constructor(opts) {
    this.opts = opts;
    const { renderer, audio, settings, mode, difficulty, level = 0, players } = opts;
    this.renderer = renderer; this.audio = audio; this.settings = settings;
    this.mode = mode;
    this.laps = mode === 'training' ? Math.max(3, settings.laps) : settings.laps;
    const baseDiff = DIFFICULTIES[difficulty] || DIFFICULTIES.normal;
    // dificuldade progressiva (campeonato): cada corrida deixa a IA mais forte
    this.diff = { ...baseDiff, aiSpeed: baseDiff.aiSpeed + level * 0.025, skill: Math.min(1, baseDiff.skill + level * 0.08), itemAggro: Math.min(1, baseDiff.itemAggro + level * 0.08) };
    this.level = level;
    this.messages = [];
    this.time = 0; this.raceTime = 0;
    this.state = 'intro'; this.stateT = INTRO_TIME;
    this.running = false;
    this.paused = false;
    this.acc = 0;
    this.multi = players.length > 1;
    this.shadowMode = shadowMode(settings, this.multi);
    this.realShadows = this.shadowMode !== 'off';
    this.ready = false;
  }

  // Monta a cena em etapas (o navegador desenha a barra de progresso entre elas)
  async build(onProgress = () => {}) {
    const { renderer, audio, settings, trackDef, mode, players, rivalChar = null } = this.opts;
    const quality = settings.quality;
    const multi = this.multi;
    const step = async (p, label) => { onProgress(p, label); await nextFrame(); };
    setTextureQuality(quality);
    setKartQuality(quality);

    await step(0.05, 'Preparando a pista…');
    // ---------- cena ----------
    const scene = new THREE.Scene();
    this.scene = scene;
    const sky = trackDef.sky;
    const fogMul = quality === 'low' ? 0.7 : quality === 'medium' ? 0.85 : 1;
    scene.fog = new THREE.Fog(sky.fog, sky.fogNear * fogMul, sky.fogFar * fogMul);
    this.fogBase = { near: scene.fog.near, far: scene.fog.far, color: new THREE.Color(sky.fog) };
    this.viewFar = Math.max(400, sky.fogFar * fogMul * 1.05);
    this.skyGroup = buildSky(trackDef);
    scene.add(this.skyGroup);
    const useEnv = quality !== 'low';
    const hemi = new THREE.HemisphereLight(sky.hemi[0], sky.hemi[1], sky.hemi[2] * (useEnv ? 0.7 : 1));
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(sky.sun, sky.sunI);
    this.sunOffset = new THREE.Vector3(-60, 110, -40);
    sun.castShadow = this.realShadows;
    const sm = this.shadowMode;
    // mapa de sombra: maior na qualidade alta; a área coberta fica centrada um pouco à frente do
    // jogador (onde a câmera olha), o que dá mais nitidez por pixel. Bordas suaves com PCF + raio.
    const mobile = !!this.opts.mobile;
    const mapSize = sm === 'high' ? (mobile ? 2048 : 4096) : (mobile ? 1024 : 2048);
    sun.shadow.mapSize.set(mapSize, mapSize);
    const sc = sun.shadow.camera;
    const ext = sm === 'high' ? 62 : 52;
    this.shadowExt = ext;
    sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 10; sc.far = 320;
    sun.shadow.bias = -0.00025; sun.shadow.normalBias = 0.35;
    sun.shadow.radius = sm === 'high' ? 4 : 2.2;
    sun.shadow.blurSamples = 16;
    // sombras suaves e não muito escuras (a luz do céu preenche)
    if ('intensity' in sun.shadow) sun.shadow.intensity = trackDef.night ? 0.55 : 0.72;
    scene.add(sun); scene.add(sun.target);
    this.sun = sun;
    this.hemi = hemi;
    this.baseLight = { sun: sun.intensity, hemi: hemi.intensity };
    renderer.shadowMap.enabled = this.realShadows;
    renderer.shadowMap.type = THREE.PCFShadowMap; // (o PCF do three r18x já é suave com shadow.radius)
    if (trackDef.night) scene.add(new THREE.AmbientLight(0x6060a0, 0.5));

    // reflexo do céu nos materiais (carros, água, gelo, asfalto molhado)
    if (useEnv) {
      await step(0.12, 'Iluminação…');
      this._buildEnvironment(renderer, trackDef);
    }

    await step(0.2, 'Construindo a pista…');
    this.track = new Track(trackDef);
    const tm = buildTrackMeshes(this.track, quality);
    scene.add(tm.group);
    this.trackAnim = tm.anim;

    await step(0.38, 'Plantando o cenário…');
    const scn = buildScenery(this.track, quality);
    scene.add(scn.group);
    this.sceneryAnim = scn.anim;
    this.lod = scn.lod;
    const obs = buildObstacles(this.track);
    scene.add(obs.group);
    this.obstacles = obs.list;

    await step(0.55, 'Otimizando…');
    // junta malhas estáticas (menos chamadas de desenho)
    for (const g of [tm.group, scn.group, obs.group]) mergeStatic(g);

    await step(0.62, 'Obstáculos e efeitos…');
    this.fx = new Effects(scene, quality);
    this.trails = new Trails(scene, quality);
    this.skids = new SkidMarks(scene, quality);
    this.hazards = new Hazards(scene, this.track, this.fx, this);

    await step(0.7, 'Pilotos na largada…');
    // ---------- karts ----------
    this.karts = [];
    this.humans = [];
    const humanKarts = players.map((pl, i) => {
      const ch = CHARACTERS[pl.char], bd = BODIES[pl.body];
      const k = new Kart({ id: 100 + i, character: ch, body: bd, stats: computeStats(ch, bd), isPlayer: true, name: multi ? `J${i + 1}` : 'Você' });
      k.speedMul = this.diff.speedMul;
      k.model.marker.visible = false;
      const camera = new THREE.PerspectiveCamera(70, 1, 0.3, this.viewFar);
      k.human = {
        index: i, input: pl.input, camera, camRig: new CameraRig(camera, settings), messages: [],
        throttleDownAt: null, prevThrottle: false, lookBack: false, label: multi ? `Jogador ${i + 1}` : 'Você',
        color: PLAYER_COLORS[i],
      };
      this.humans.push(k);
      return k;
    });
    this.player = humanKarts[0];
    this.camera = this.player.human.camera; // compatibilidade

    const nHum = humanKarts.length;
    const n = mode === 'training' ? nHum : mode === 'versus' ? 2 : 8;
    const nAI = Math.max(0, n - nHum);
    const pool = CHARACTERS.map((c, i) => i).filter((i) => !players.some((p) => p.char === i));
    const rivals = [];
    if (mode === 'versus' && nAI > 0) rivals.push(rivalChar ?? pick(pool));
    else while (rivals.length < nAI && pool.length) rivals.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    this.ais = [];
    const aiKarts = rivals.map((ci, k) => {
      const ch = CHARACTERS[ci];
      const body = BODIES[Math.floor(Math.random() * BODIES.length)];
      const kart = new Kart({ id: k + 1, character: ch, body, stats: computeStats(ch, body), name: ch.name });
      const ai = new AIDriver(kart, this.track, this.diff);
      kart.ai = ai;
      kart.baseMul = this.diff.speedMul * this.diff.aiSpeed * rand(0.985, 1.015);
      kart.speedMul = kart.baseMul;
      this.ais.push(ai);
      return kart;
    });
    // humanos largam no fim do grid (exceto treino/duelo)
    const total = nHum + aiKarts.length;
    let humanSlots;
    if (mode === 'versus' && nHum === 1) humanSlots = [1];
    else if (mode === 'training' || mode === 'versus') humanSlots = humanKarts.map((_, i) => i);
    else humanSlots = humanKarts.map((_, i) => total - nHum + i);
    const ordered = new Array(total);
    humanKarts.forEach((k, i) => { ordered[humanSlots[i]] = k; });
    let ai = 0;
    for (let s = 0; s < total; s++) if (!ordered[s]) ordered[s] = aiKarts[ai++];
    const dustCol = DUST[trackDef.theme] || 0xc8b28a;
    ordered.forEach((k, s) => {
      const g = this.track.gridSlot(s);
      k.reset(g.x, g.z, g.heading);
      this.track.contact(k.x, k.z, k.q);
      k.t = k.q.t; k.prevT = k.t;
      k.place = s + 1;
      k.blobShadow = true; // mancha de contato (com sombras reais fica mais clara: só "assenta" o kart)
      k._dustColor = dustCol;
      if (this.realShadows) k.object.traverse((o) => { if (o.isMesh && o !== k.model.blob && o !== k.model.shield && o !== k.model.marker) o.castShadow = true; });
      scene.add(k.object);
      this.karts.push(k);
    });
    if (this.realShadows && this.karts[0]) this.karts[0].model.blob.material.opacity = 0.5;
    else if (this.karts[0]) this.karts[0].model.blob.material.opacity = 1;
    this.items = new ItemSystem(scene, this.track, this.fx, this);
    // pós-processamento (bloom, AO, cor, borrão de velocidade)
    this.postMode = postMode(settings, multi, !!this.opts.mobile);
    this.post = new PostFX(renderer, scene, this.postMode, trackDef.theme, !!trackDef.night);
    if (!this.post.enabled) this.post = null;
    this.storm = 0; this.stormFlashT = 0;

    // materiais mais leves em qualidade baixa
    if (quality === 'low') simplifyMaterials(scene);

    // som: motor de cada humano + motores para a IA mais próxima
    for (const k of this.humans) k.human.engine = audio.createEngine(true);
    this.aiEngines = [];
    for (let i = 0; i < (quality === 'high' ? 3 : 2); i++) this.aiEngines.push(audio.createEngine(false));
    this.ambience = audio.createAmbience(trackDef.theme);
    const f0 = this.track.frameAt(0);
    this.introCenter = { x: f0.x, z: f0.z, h: f0.heading };
    this.countLights = tm.anim.lights;
    this.lastCountShown = 4;
    this.finishOrder = [];
    this.onFinish = null;
    this.deadline = null;
    for (const k of this.humans) k.human.camRig.update(0, k, { intro: INTRO_TIME, introCenter: this.introCenter });

    // pré-compila os shaders (evita travadas no começo da corrida)
    await step(0.86, 'Preparando os gráficos…');
    try {
      if (renderer.compileAsync) await Promise.race([renderer.compileAsync(scene, this.camera), new Promise((ok) => setTimeout(ok, 4000))]);
      else renderer.compile(scene, this.camera);
    } catch { /* segue mesmo assim */ }
    await step(1, 'Pronto!');

    for (const c of CHARACTERS) if (c.voice) audio.loadVoice(c.id, c.voice);
    audio.playMusic(trackDef.music);
    audio.setMusicTempo(1);
    this.message(trackDef.name, 2.6, 'big');
    this.ready = true;
    return this;
  }

  // Mapa de ambiente (PMREM) a partir de um céu simplificado: dá reflexos realistas aos materiais PBR
  _buildEnvironment(renderer, def) {
    const env = new THREE.Scene();
    env.add(buildSky(def));
    const ground = new THREE.Mesh(new THREE.CircleGeometry(400, 24), new THREE.MeshBasicMaterial({ color: def.sky.hemi[1] }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -20; env.add(ground);
    if (!def.night) {
      const sunBall = new THREE.Mesh(new THREE.SphereGeometry(30, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(def.sky.sun).multiplyScalar(6) }));
      sunBall.position.set(-60, 110, -40).normalize().multiplyScalar(600); env.add(sunBall);
    } else {
      // cidade à noite: faixas de néon refletidas
      for (let i = 0; i < 8; i++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(60, 8, 4), new THREE.MeshBasicMaterial({ color: [0xff2a6d, 0x3ee0ff, 0xb388ff][i % 3] }));
        const a = (i / 8) * Math.PI * 2; b.position.set(Math.cos(a) * 300, 30 + (i % 3) * 25, Math.sin(a) * 300); b.lookAt(0, 30, 0); env.add(b);
      }
    }
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envRT = pmrem.fromScene(env, 0, 0.1, 2000);
    pmrem.dispose();
    env.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = def.night ? 0.7 : 0.85;
  }

  // Mensagem: sem `k` vai para todos; com `k` (kart humano) só para a tela dele
  message(text, dur = 1.6, kind = 'normal', k = null) {
    const m = { text, t: dur, kind, id: Math.random() };
    if (k && k.human) k.human.messages.push(m);
    else if (!k) this.messages.push(m);
  }

  dispose() {
    this.audio.stopEngines();
    if (this.ambience) this.audio.stopAmbience(this.ambience);
    if (!this.scene) return;
    if (this.items) this.items.dispose();
    if (this.hazards) this.hazards.dispose();
    if (this.trails) this.trails.dispose();
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    if (this.envRT) { this.envRT.dispose(); this.envRT = null; }
    if (this.post) { this.post.dispose(); this.post = null; }
    this.scene.environment = null;
  }

  isHuman(k) { return !!(k && k.human); }

  // volume e posição no estéreo de um som conforme a distância/direção até o humano mais próximo.
  // Na tela dividida, o som de cada jogador puxa para o lado da tela dele.
  spatial(x, z) {
    let best = null, d = Infinity;
    for (const h of this.humans) { const dd = Math.hypot(x - h.x, z - h.z); if (dd < d) { d = dd; best = h; } }
    if (!best) return { v: 0, pan: 0 };
    const v = clamp(1 - d / 90, 0, 1) * 0.85;
    const rx = -Math.cos(best.heading), rz = Math.sin(best.heading);
    let pan = clamp(((x - best.x) * rx + (z - best.z) * rz) / 18, -1, 1) * 0.7;
    if (this.humans.length > 1) pan = clamp(pan * 0.5 + (best.human.index === 0 ? -0.45 : 0.45), -1, 1);
    return { v, pan };
  }
  volFor(x, z) { return this.spatial(x, z).v; }
  sfxAt(name, x, z, opt = {}) {
    const { v, pan } = this.spatial(x, z);
    if (v > 0.03) this.audio.sfx(name, { ...opt, volume: (opt.volume ?? 1) * v, pan: opt.pan ?? pan });
  }
  // som de um jogador humano: no lado da tela dele
  sfxFor(k, name, opt = {}) {
    const pan = this.humans.length > 1 ? (k.human.index ? 0.45 : -0.45) : 0;
    this.audio.sfx(name, { pan, ...opt });
  }
  rumble(k, s, w, ms) { if (k && k.human) k.human.input.rumble(s, w, ms); }
  shake(k, mag, t) { if (k && k.human) k.human.camRig.shake(mag, t); }

  // ---------- eventos de itens/perigos ----------
  onItemEvent(type, d) {
    const k = d.kart;
    const isP = this.isHuman(k);
    switch (type) {
      case 'boxPick': if (isP) this.sfxFor(k, 'roulette'); break;
      case 'itemGet': if (isP) this.sfxFor(k, 'itemGet'); break;
      case 'missile':
        this.sfxAt('missile', d.x, d.z, { volume: isP ? 1.2 : 1 });
        for (const h of this.humans) if (h !== k && this.items.isTargeted(h)) this.message('⚠ Foguete vindo atrás de você!', 1.6, 'warn', h);
        break;
      case 'freezeShot':
        this.sfxAt('freezeShot', d.x, d.z, { volume: isP ? 1.2 : 1 });
        for (const h of this.humans) if (h !== k && this.items.isTargeted(h)) this.message('❄ Raio congelante vindo!', 1.4, 'warn', h);
        break;
      case 'freezeHit': this.sfxAt('freeze', d.x, d.z); if (this.isHuman(k)) this.message('❄ Congelado! Direção travada', 1.8, 'bad', k); break;
      case 'throw': this.sfxAt('throw', d.x, d.z); break;
      case 'drop': this.sfxAt('drop', d.x, d.z); break;
      case 'mineArm': this.sfxAt('mineArm', d.x, d.z); break;
      case 'bounce': this.sfxAt('bump', d.x, d.z, { volume: 0.4 }); break;
      case 'nitro': this.sfxAt('boost', k.x, k.z, { volume: isP ? 1.2 : 1 }); this.shake(k, 0.2, 0.3); break;
      case 'superTurbo': this.sfxAt('superTurbo', k.x, k.z, { volume: isP ? 1.2 : 1 }); this.shake(k, 0.35, 0.4); this.fx.ring(k.x, 0.6, k.z, 0xff7b00, 22, 10); if (isP) this.rumble(k, 0.4, 0.8, 200); break;
      case 'speedMult': this.sfxAt('speedMult', k.x, k.z); this.fx.ring(k.x, 0.8, k.z, 0xffd23f, 26, 9); if (isP) this.message('Velocidade x1,25!', 1.2, 'good', k); break;
      case 'forcefield': this.sfxAt('forcefield', k.x, k.z); this.fx.ring(k.x, 1.2, k.z, 0x7cf5ff, 30, 7); break;
      case 'hyper': this.sfxAt('super', k.x, k.z); this.fx.ring(k.x, 1, k.z, 0x06d6a0, 30, 12); break;
      case 'shield': this.sfxAt('shield', k.x, k.z); break;
      case 'lightning':
        this.audio.sfx('lightning', { volume: 1 });
        for (const t of d.targets) this.fx.flash(t.x, 4, t.z, 0xbfe0ff, 90, 0.35);
        for (const h of this.humans) {
          this.flash(h, 0.35);
          if (d.targets.includes(h)) this.message(`⚡ Raio de ${k.human ? k.human.label : k.name}!`, 1.5, 'bad', h);
        }
        if (isP) this.message(`⚡ Raio em ${d.targets.length} adversário${d.targets.length > 1 ? 's' : ''}!`, 1.4, 'good', k);
        break;
      case 'tornado': this.sfxAt('tornado', d.x, d.z, { volume: 1.1 }); break;
      case 'fireball': this.sfxAt('fireball', d.x, d.z, { volume: isP ? 1.1 : 0.9 }); break;
      case 'fireHit': this.sfxAt('fireHit', d.x, d.z); this.fx.flash(d.x, 1, d.z, 0xff6a00, 40, 0.3); break;
      case 'boomerang': this.sfxAt('boomerang', d.x, d.z); break;
      case 'boomerangBack': if (isP) this.sfxFor(k, 'catch'); break;
      case 'energyCannon':
        this.sfxAt('energyCannon', d.x, d.z, { volume: 1.2 });
        this.fx.flash(d.x, 1, d.z, 0x3ee0ff, 60, 0.25);
        if (isP) { this.shake(k, 0.45, 0.25); this.rumble(k, 0.8, 0.5, 160); }
        break;
      case 'energyBlast':
        this.sfxAt('energyBlast', d.x, d.z, { volume: 1.2 });
        for (const h of this.humans) { const dd = Math.hypot(d.x - h.x, d.z - h.z); if (dd < 35) { this.shake(h, 0.7 * (1 - dd / 35), 0.4); h.human.distort = Math.max(h.human.distort || 0, 0.5 * (1 - dd / 35)); } }
        break;
      case 'bombTick': this.sfxAt('bombTick', d.x, d.z, { volume: 0.7 }); break;
      case 'shockwave':
        this.sfxAt('shockwave', d.x, d.z, { volume: 1.2 });
        this.fx.flash(d.x, 1, d.z, 0xb388ff, 70, 0.35);
        for (const h of this.humans) { const dd = Math.hypot(d.x - h.x, d.z - h.z); if (dd < 30) { this.shake(h, 0.6, 0.35); h.human.distort = Math.max(h.human.distort || 0, 0.8 * (1 - dd / 30)); } }
        break;
      case 'portal': this.sfxAt('portal', d.x, d.z); if (isP) this.message('Portal de velocidade à frente!', 1.2, 'good', k); break;
      case 'portalPass': this.sfxAt('portalPass', d.x, d.z, { volume: this.isHuman(k) ? 1.2 : 0.8 }); if (this.isHuman(k)) { this.flash(k, 0.2, 0x06d6a0); k.human.distort = 0.35; } break;
      case 'magnet': this.sfxAt('magnet', k.x, k.z); if (isP) this.message('Campo magnético! Atraindo itens', 1.2, 'good', k); break;
      case 'ghost': this.sfxAt('ghost', k.x, k.z); if (isP) this.message('👻 Fantasma! Atravesse tudo', 1.2, 'good', k); break;
      case 'reflector': this.sfxAt('reflector', k.x, k.z); if (isP) this.message('Escudo refletor ativo', 1.2, 'good', k); break;
      case 'reflect': this.sfxAt('reflect', d.x, d.z, { volume: 1.1 }); if (isP) this.message('Devolvido! ↩', 1.0, 'good', k); break;
      case 'meteors':
        this.audio.sfx('meteorStart', { volume: 0.9 });
        for (const h of this.humans) if (h !== k) this.message('☄ Chuva de meteoros!', 1.8, 'warn', h);
        if (isP) this.message('☄ Chuva de meteoros lançada!', 1.4, 'good', k);
        break;
      case 'meteorFall': this.sfxAt('meteorFall', d.x, d.z, { volume: 0.8 }); break;
      case 'globalLightning': {
        // tempestade: o céu escurece, clarões, trovão; todos (menos quem usou) recebem o raio ao mesmo tempo
        this.storm = 1; this.stormFlashT = 0;
        this.audio.sfx('globalLightning', { volume: 1.2 });
        this.fx.flash(this.player.x, 30, this.player.z, 0xfff6c0, 140, 0.6);
        for (const h of this.humans) {
          this.flash(h, 0.7, 0xfff6c0);
          this.shake(h, 0.9, 0.6);
          h.human.distort = 0.6;
          if (d.hit.includes(h)) { this.message(`⚡ RAIO GLOBAL de ${k.human ? k.human.label : k.name}!`, 2, 'bad', h); this.rumble(h, 1, 1, 450); }
          else if (d.blocked.includes(h)) this.message('Seu escudo segurou o raio global!', 1.6, 'good', h);
          else if (h === k) this.message('⚡ RAIO GLOBAL em todos!', 1.6, 'good', h);
        }
        break;
      }
      case 'teleport': this.sfxAt('teleport', d.fromX, d.fromZ, { volume: 1.1 }); if (isP) { this.flash(k, 0.25, 0xd16bff); this.message('Teletransporte!', 1, 'good', k); } break;
      case 'mushroom': this.sfxAt('mushroom', d.x, d.z); if (isP) this.rumble(k, 0.3, 0.5, 120); break;
      case 'roller': this.sfxAt(d.kind === 'snowball' ? 'avalanche' : d.kind === 'log' ? 'logRoll' : 'tumble', d.x, d.z, { volume: 0.9 }); break;
      case 'lavaLaunch': this.sfxAt('lavaLaunch', d.x, d.z, { volume: 0.7 }); break;
      case 'laserOn': this.sfxAt('laser', d.x, d.z, { volume: 0.8 }); break;
      case 'explosion':
        this.sfxAt(d.big ? 'bigExplosion' : 'explosion', d.x, d.z);
        for (const h of this.humans) if (Math.hypot(d.x - h.x, d.z - h.z) < 30) this.shake(h, 0.6, 0.4);
        break;
      case 'blocked': this.sfxAt('shieldPop', k.x, k.z); if (isP) this.message(k.forceT > 0 ? 'Campo de força bloqueou!' : 'Escudo bloqueou!', 1.2, 'good', k); break;
      case 'geyser': this.sfxAt('geyser', d.x, d.z); break;
      case 'bump': if (isP && d.impact > 4) { this.sfxFor(k, 'bump'); this.rumble(k, 0.5, 0.3, 120); } break;
      case 'hitKart': {
        if (isP) {
          const what = { lightning: 'Raio', freezeShot: 'Raio congelante', tornado: 'Tornado', fireball: 'Bola de fogo', bomb: 'Bomba', boomerang: 'Bumerangue', energyCannon: 'Canhão', shockwave: 'Onda de choque', meteor: 'Meteoro', globalLightning: 'Raio global' }[d.item];
          this.message(d.by && d.by !== k ? `${what ? what + ' de ' : 'Atingido por '}${d.by.human ? d.by.human.label : d.by.name}!` : 'Ai!', 1.5, 'bad', k);
          this.rumble(k, 1, 0.8, 350); this.shake(k, 0.8, 0.5);
        }
        // vários acertos no mesmo instante (raio global, onda de choque, bomba): uma mensagem só
        if (d.by && d.by.human && d.by !== k) {
          const H = d.by.human;
          if (H.hitMsg && H.hitMsg.t > 1.2 && this.time - H.hitMsgAt < 0.3) { H.hitMsgN++; H.hitMsg.text = `Acertou ${H.hitMsgN} adversários! 🎯`; }
          else { H.hitMsgN = 1; H.hitMsgAt = this.time; this.message(`Acertou ${k.human ? k.human.label : k.name}! 🎯`, 1.4, 'good', d.by); H.hitMsg = H.messages[H.messages.length - 1]; }
        }
        // Julia e Isabella comemoram com a própria voz quando acertam alguém
        if (d.by && d.by !== k && d.by.character.voice) {
          let vol = 1, pan = 0;
          if (!d.by.human) {
            const dist = Math.min(...this.humans.map((h) => Math.hypot(h.x - d.by.x, h.z - d.by.z)));
            vol = clamp(1 - dist / 70, 0, 1);
          } else if (this.humans.length > 1) pan = d.by.human.index ? 0.4 : -0.4;
          if (vol > 0.15) this.audio.playVoice(d.by.character.id, { volume: vol, pan });
        }
        break;
      }
      case 'hazardHit': if (isP) { this.rumble(k, 0.9, 0.7, 300); this.shake(k, 0.6, 0.4); } break;
      default: break;
    }
  }

  // clarão de tela (raio, teletransporte) só na vista do jogador
  flash(k, amount, color = 0xffffff) { if (k && k.human) { k.human.flash = Math.max(k.human.flash || 0, amount); k.human.flashColor = color; } }

  // ---------- eventos dos karts ----------
  handleKartEvents(k) {
    const isP = this.isHuman(k);
    for (const e of k.events) {
      switch (e.type) {
        case 'hop': if (isP) this.sfxFor(k, 'hop'); break;
        case 'jump':
          if (isP || this.volFor(k.x, k.z) > 0.3) this.sfxAt(e.manual ? 'jumpHop' : 'jump', k.x, k.z, { volume: e.big ? 1.2 : 0.9 });
          if (e.manual) { this.fx.dust(k.x, k.y, k.z, k._dustColor, 4, 0.9); this.fx.groundRing(k.x, k.y + 0.08, k.z, 0xffffff, 2.5, 0.35); }
          break;
        case 'jumpLand': this.fx.dust(k.x, k.y, k.z, k._dustColor, 5, 1); if (isP) { this.sfxFor(k, 'land', { volume: 0.6 }); this.rumble(k, 0.25, 0.2, 60); } break;
        case 'bounce': if (isP) this.message('Boing!', 0.7, 'good', k); break;
        case 'driftStart': if (isP) this.sfxFor(k, 'skid'); break;
        case 'driftTier': if (isP) { this.sfxFor(k, 'sparkTier', { f: [0, 900, 1200, 1600][e.tier] }); this.rumble(k, 0.1, 0.3, 60); } break;
        case 'miniTurbo': this.sfxAt('miniTurbo', k.x, k.z); if (isP) this.fx.ring(k.x, 0.5, k.z, TIER_COLORS[e.tier], 16, 8); break;
        case 'boost': if (e.kind === 'pad') this.sfxAt('boost', k.x, k.z, { volume: 0.8 }); if (e.kind === 'trick' && isP) this.sfxFor(k, 'miniTurbo'); break;
        case 'trick': if (isP) { this.sfxFor(k, 'sparkTier', { f: 1500 }); this.message('Manobra!', 0.8, 'good', k); } break;
        case 'hit':
          if (e.kind === 'zap' || e.kind === 'global') this.sfxAt('zap', k.x, k.z);
          else if (e.kind === 'burn') this.sfxAt('burn', k.x, k.z);
          else if (e.kind === 'shock') this.sfxAt('spin', k.x, k.z, { volume: 0.7 });
          else if (e.kind === 'freeze') { /* som no impacto do gelo */ }
          else this.sfxAt('spin', k.x, k.z);
          break;
        case 'unfreeze': this.sfxAt('iceBreak', k.x, k.z, { volume: 0.7 }); this.fx.splash(k.x, k.y + 1, k.z, 0xe8faff, 20); break;
        case 'shieldPop': this.sfxAt('shieldPop', k.x, k.z); break;
        case 'forceBlock': this.sfxAt('forceBlock', k.x, k.z); this.fx.ring(k.x, 1.2, k.z, 0x7cf5ff, 18, 6); break;
        case 'wall':
          if (e.impact > 9) {
            this.sfxAt('wall', k.x, k.z, { volume: Math.min(1, e.impact / 25) });
            this.fx.sparks(k.x, k.y + 0.6, k.z, 0xffe08a, Math.min(20, 6 + e.impact * 0.5), 9);
          }
          if (isP && e.impact > 9) { this.rumble(k, Math.min(1, e.impact / 25), 0.4, 140); this.shake(k, Math.min(0.6, e.impact / 40), 0.25); }
          break;
        case 'bump': this.sfxAt('bump', k.x, k.z); this.fx.sparks(k.x, k.y + 0.8, k.z, 0xffffff, 8, 7); if (isP) { this.rumble(k, 0.6, 0.4, 120); this.shake(k, 0.3, 0.2); } break;
        case 'land': if (isP || this.volFor(k.x, k.z) > 0.3) { this.sfxAt('land', k.x, k.z, { volume: Math.min(1.2, e.impact / 14) }); } this.fx.dust(k.x, k.y, k.z, k._dustColor, 6, 1.2); if (isP && e.impact > 11) this.shake(k, 0.25, 0.15); break;
        case 'fall':
          if (e.hazard === 'lava') { this.sfxAt('lava', k.x, k.z); this.fx.explosion(k.x, -1.5, k.z, 0.7); }
          else if (e.hazard === 'void') { this.sfxAt('fallVoid', k.x, k.z); }
          else { this.sfxAt('splash', k.x, k.z); this.fx.splash(k.x, -1, k.z); }
          if (isP) { this.message(e.hazard === 'lava' ? 'Caiu na lava!' : e.hazard === 'void' ? 'Caiu no vão!' : 'Splash!', 1.4, 'bad', k); this.rumble(k, 0.8, 0.8, 300); }
          break;
        case 'respawn': if (isP) this.sfxFor(k, 'respawn'); break;
        case 'lap': this.onLap(k, e.lap); break;
        default: break;
      }
    }
    k.events.length = 0;
  }

  onLap(k, lap) {
    const isP = this.isHuman(k);
    if (lap >= 2) {
      const lt = this.raceTime - k.lapStart;
      k.lapTimes.push(lt);
      k.bestLap = Math.min(k.bestLap, lt);
    }
    k.lapStart = this.raceTime;
    if (lap > this.laps && !k.finished) {
      k.finished = true; k.finishTime = this.raceTime;
      this.finishOrder.push(k);
      if (isP) this.humanFinished(k);
      return;
    }
    if (isP && lap >= 2) {
      if (lap === this.laps) {
        this.audio.sfx('finalLap'); this.message('VOLTA FINAL!', 2.2, 'big', k);
        if (!this._finalTempo) { this._finalTempo = true; this.audio.setMusicTempo(1.12); }
      } else { this.audio.sfx('lap'); this.message(`Volta ${lap}/${this.laps}`, 1.6, 'big', k); }
    }
  }

  humanFinished(k) {
    this.audio.sfx('finish');
    const place = this.finishOrder.indexOf(k) + 1;
    this.message(place === 1 ? '🏆 VITÓRIA!' : `Chegada: ${place}º lugar`, 4, 'big', k);
    // o kart do jogador passa a ser conduzido pela IA
    k.ai = new AIDriver(k, this.track, { ...this.diff, skill: 0.8 });
    k.model.marker.visible = false;
    const pending = this.humans.filter((h) => !h.finished);
    if (!pending.length) { this.state = 'finished'; this.stateT = 0; }
    else if (this.deadline === null) {
      this.deadline = this.raceTime + FINISH_GRACE;
      for (const h of pending) this.message(`⏱ ${FINISH_GRACE}s para cruzar a chegada!`, 2.5, 'warn', h);
    }
  }

  // Estimativa de tempo de chegada para quem não terminou
  estimateFinishes() {
    for (const k of this.karts) {
      if (k.finished) { if (!this.finishOrder.includes(k)) { if (!isFinite(k.finishTime)) k.finishTime = this.raceTime; this.finishOrder.push(k); } continue; }
      const remaining = (this.laps + 1 - k.progress) * this.track.length;
      const avg = Math.max(18, k.stats.maxSpeed * k.speedMul * 0.85);
      k.finishTime = this.raceTime + remaining / avg;
      k.finished = true; k.estimated = true;
      this.finishOrder.push(k);
    }
    this.finishOrder.sort((a, b) => a.finishTime - b.finishTime);
    this.finishOrder.forEach((k, i) => { k.place = i + 1; });
  }

  // ---------- loop ----------
  update(dt) {
    if (!this.ready) return;
    if (this.paused) { this._muteEngines(); return; }
    dt = Math.min(dt, 1 / 20);
    this.time += dt;

    // estados
    if (this.state === 'intro') {
      this.stateT -= dt;
      if (this.stateT <= 0 || this.humans.some((h) => h.human.input.justPressed('confirm'))) {
        this.state = 'countdown'; this.stateT = COUNTDOWN;
        for (const h of this.humans) h.human.camRig.initialized = false;
      }
    } else if (this.state === 'countdown') {
      this.stateT -= dt;
      const shown = Math.ceil(this.stateT);
      if (shown !== this.lastCountShown && shown >= 1) { this.lastCountShown = shown; this.audio.sfx('count'); }
      // largada turbo (cada jogador)
      for (const k of this.humans) {
        const H = k.human;
        const thr = H.input.value('accelerate') > 0.5;
        if (thr && !H.prevThrottle) H.throttleDownAt = this.stateT;
        if (!thr) H.throttleDownAt = null;
        H.prevThrottle = thr;
      }
      if (this.stateT <= 0) this.startRace();
    } else if (this.state === 'finished') {
      this.stateT += dt;
      if (this.stateT > 5 && !this.resultsShown) {
        this.resultsShown = true;
        this.estimateFinishes();
        if (this.onFinish) this.onFinish(this.results());
      }
    }
    if (this.running) this.raceTime += dt;
    // tempo-limite para o 2º jogador
    if (this.deadline !== null && this.state === 'running' && this.raceTime >= this.deadline) {
      for (const h of this.humans) if (!h.finished) this.message('Tempo esgotado!', 3, 'bad', h);
      this.state = 'finished'; this.stateT = 2;
    }

    // controle dos jogadores
    for (const k of this.humans) {
      const H = k.human;
      const inp = H.input;
      H.lookBack = inp.pressed('lookBack') && this.state !== 'intro';
      if (k.ai) continue;
      const pi = k.input;
      pi.throttle = inp.value('accelerate');
      pi.brake = inp.value('brake');
      pi.steer = inp.steer();
      pi.driftHeld = inp.pressed('drift');
      pi.driftPressed = inp.justPressed('drift');
      pi.jumpPressed = inp.justPressed('jump'); // só no aperto: segurar não fica pulando
      if (inp.justPressed('item')) pi.useItem = true;
      pi.throwForward = inp.pressed('throwForward');
      if (inp.justPressed('horn')) { this.sfxFor(k, 'horn', { char: k.character.id }); this._honk(k); }
    }

    // física em passo fixo
    this.acc += dt;
    let first = true;
    let steps = 0;
    while (this.acc >= STEP && steps < 8) {
      this.acc -= STEP; steps++;
      for (const k of this.karts) {
        if (k.ai && (this.running || k.human)) k.ai.update(STEP, this);
        k.step(STEP, this.track, this.obstacles, this.running);
        if (first) { k.input.driftPressed = false; k.input.jumpPressed = false; }
      }
      this._kartCollisions();
      first = false;
      // itens/perigos usam passo maior; executa a cada 2 passos
      if (steps % 2 === 1) {
        this.items.update(STEP * 2, this.karts, this.time);
        for (const k of this.karts) k.input.useItem = false;
        this.hazards.update(STEP * 2, this.karts, this.time);
      }
    }
    if (steps >= 8) this.acc = 0;

    this._updatePlaces();
    this._rubberBand();
    for (const k of this.karts) this.handleKartEvents(k);

    // visual
    const tmp = this._tmpV || (this._tmpV = new THREE.Vector3());
    for (const k of this.karts) {
      k.object.updateMatrixWorld();
      // karts longe de todas as câmeras: sem partículas (economiza no celular)
      let near = Infinity;
      for (const h of this.humans) near = Math.min(near, Math.hypot(k.x - h.x, k.z - h.z));
      k.updateVisual(dt, near < 120 ? this.fx : null, this.time);
      if (near < 140) this.trails.update(k, dt, tmp);
      if (near < 110) this.skids.update(k);
    }
    this._animateWorld(dt);
    const intro = this.state === 'intro' ? this.stateT : 0;
    for (const k of this.humans) {
      const H = k.human;
      H.camRig.update(dt, k, { lookBack: H.lookBack, intro, introCenter: this.introCenter, finished: k.finished });
      if (H.flash > 0) H.flash = Math.max(0, H.flash - dt * 2.5);
      if (H.distort > 0) H.distort = Math.max(0, H.distort - dt * 1.6);
    }
    this.fx.update(dt, this.player.human.camera, this.renderer.domElement.height);
    this._audio(dt);
    for (const m of this.messages) m.t -= dt;
    this.messages = this.messages.filter((m) => m.t > 0);
    for (const k of this.humans) {
      for (const m of k.human.messages) m.t -= dt;
      k.human.messages = k.human.messages.filter((m) => m.t > 0);
    }
  }

  // ---------- renderização (1 vista ou tela dividida) ----------
  // Escolhe a divisão: 'side' (lado a lado) ou 'stack' (em cima/embaixo).
  // No automático, fica com a que deixa cada metade mais perto de uma proporção boa
  // para dirigir (~1,45:1). Em paisagem (16:9 da TV, 19,5:9 do iPhone) isso dá lado a lado.
  splitMode(w, h) {
    const pref = this.settings.splitLayout || 'auto';
    if (pref === 'side' || pref === 'stack') return pref;
    const target = 1.45;
    const side = Math.abs(Math.log((w / 2) / h / target));
    const stack = Math.abs(Math.log(w / (h / 2) / target));
    return side <= stack ? 'side' : 'stack';
  }

  viewports(w, h) {
    if (this.humans.length === 1) { this.layout = 'single'; return [{ x: 0, y: 0, w, h }]; }
    this.layout = this.splitMode(w, h);
    if (this.layout === 'stack') {
      const half = Math.floor(h / 2);
      // WebGL conta y de baixo para cima: J1 fica em cima
      return [{ x: 0, y: h - half + 1, w, h: half - 1 }, { x: 0, y: 0, w, h: h - half - 1 }];
    }
    const half = Math.floor(w / 2);
    return [{ x: 0, y: 0, w: half - 1, h }, { x: half + 1, y: 0, w: w - half - 1, h }];
  }

  render(renderer) {
    if (!this.ready) return;
    const size = renderer.getSize(this._size || (this._size = new THREE.Vector2()));
    const vps = this.viewports(size.x, size.y);
    const multi = vps.length > 1;
    if (multi) {
      renderer.setScissorTest(false);
      renderer.setClearColor(0x000000);
      renderer.clear();
      renderer.setScissorTest(true);
    }
    const fog = this.scene.fog;
    this.humans.forEach((k, i) => {
      const vp = vps[i];
      const cam = k.human.camera;
      const aspect = vp.w / vp.h;
      if (Math.abs(cam.aspect - aspect) > 0.001) { cam.aspect = aspect; cam.updateProjectionMatrix(); }
      // vista muito larga e baixa (em cima/embaixo): fecha o FOV vertical para não distorcer
      k.human.camRig.fovScale = aspect > 2.6 ? 0.72 : 1;
      this._markersFor(k);
      this.fx.setView(cam, renderer.domElement.height);
      // sombras acompanham o jogador desta vista (centro um pouco à frente, "preso" à grade de texels
      // para a borda da sombra não tremer quando o kart anda)
      const ahead = this.shadowExt * 0.35;
      const tx = (Math.sin(k.heading) * ahead) + k.x, tz = (Math.cos(k.heading) * ahead) + k.z;
      const texel = (this.shadowExt * 2) / this.sun.shadow.mapSize.x;
      const sx = Math.round(tx / texel) * texel, sz = Math.round(tz / texel) * texel;
      this.sun.position.set(sx + this.sunOffset.x, this.sunOffset.y, sz + this.sunOffset.z);
      this.sun.target.position.set(sx, 0, sz);
      this.sun.target.updateMatrixWorld();
      // minas: quem colocou vê; os outros só percebem de pertinho (um brilho fraco)
      for (const e of this.items.entities) {
        if (e.type !== 'mine') continue;
        const mine = e.owner === k || !k.human;
        e.mesh.visible = mine || Math.hypot(e.x - k.x, e.z - k.z) < 9;
      }
      // nível de detalhe do cenário conforme esta câmera
      if (this.lod) this.lod.update(cam, this.viewFar);
      // neblina: tempestade de areia só fecha a vista de quem está nela
      const storm = this.hazards.stormAt(k);
      if (storm > 0) {
        fog.near = this.fogBase.near + (6 - this.fogBase.near) * storm;
        fog.far = this.fogBase.far + (110 - this.fogBase.far) * storm;
        fog.color.copy(this.fogBase.color).lerp(this._sandCol || (this._sandCol = new THREE.Color(0xd8b07a)), storm);
      } else if (fog.near !== this.fogBase.near) { fog.near = this.fogBase.near; fog.far = this.fogBase.far; fog.color.copy(this.fogBase.color); }
      if (this.post) {
        const H = k.human;
        const sn = Math.abs(k.speed) / (k.stats.maxSpeed * k.speedMul);
        const speedBlur = clamp((sn - 0.92) * 2.5, 0, 0.6) + (k.boosting ? 0.4 : 0);
        this.post.render(i, cam, vp, { speed: speedBlur, distort: H.distort || 0, time: this.time, flash: H.flash || 0, flashColor: H.flashColor || 0xffffff, darken: this.storm });
      } else {
        if (multi) { renderer.setViewport(vp.x, vp.y, vp.w, vp.h); renderer.setScissor(vp.x, vp.y, vp.w, vp.h); }
        renderer.render(this.scene, cam);
      }
    });
    if (multi || this.post) {
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, size.x, size.y);
    }
  }

  // marcadores visíveis na vista de cada jogador: alvo dos foguetes dele e o outro jogador
  _markersFor(viewer) {
    for (const k of this.karts) {
      const m = k.model.marker;
      if (k === viewer) { m.visible = false; continue; }
      const targeted = this.items.entities.some((e) => (e.type === 'missile' || e.type === 'freezeShot') && e.target === k && e.owner === viewer);
      if (targeted) { m.visible = true; m.material.color.set(0xff3355); }
      else if (k.human && this.state !== 'intro') { m.visible = true; m.material.color.set(k.human.color); }
      else m.visible = false;
    }
  }

  _honk(src) {
    // buzina: karts da IA à frente e próximos abrem espaço
    for (const k of this.karts) {
      if (k === src || !k.ai || k.human) continue;
      const dx = k.x - src.x, dz = k.z - src.z;
      if (Math.hypot(dx, dz) < 25) k.ai.laneTarget = (k.q.lateral || 0) > (src.q.lateral || 0) ? 0.6 : -0.6;
    }
  }

  startRace() {
    this.state = 'running'; this.running = true; this.raceTime = 0;
    this.audio.sfx('go');
    this.message('JÁ!', 1.0, 'go');
    for (const k of this.karts) k.lapStart = 0;
    // largada turbo dos jogadores
    for (const k of this.humans) {
      const at = k.human.throttleDownAt;
      if (at === null) continue;
      if (at <= 1.3 && at >= 0.2) { k.giveBoost(1.1, 'start'); this.sfxFor(k, 'boost'); this.message('LARGADA TURBO!', 1.4, 'good', k); }
      else if (at > 1.9) { k.spinT = 0.7; this.sfxFor(k, 'stall'); this.message('Motor afogou!', 1.2, 'bad', k); }
    }
    // IA: chance de largada turbo conforme habilidade
    for (const k of this.karts) if (k.ai && !k.human && Math.random() < k.ai.skill * 0.7) k.giveBoost(0.8, 'start');
  }

  _kartCollisions() {
    const ks = this.karts;
    for (let i = 0; i < ks.length; i++) {
      const a = ks[i];
      if (a.respawnT > 0) continue;
      for (let j = i + 1; j < ks.length; j++) {
        const b = ks[j];
        if (b.respawnT > 0) continue;
        if (a.ghostT > 0 || b.ghostT > 0) continue; // fantasma atravessa
        const dx = b.x - a.x, dz = b.z - a.z;
        const min = KART_RADIUS * 2 + (a.forceT > 0 || b.forceT > 0 ? 1.2 : 0);
        const d2 = dx * dx + dz * dz;
        if (d2 >= min * min || Math.abs(a.y - b.y) > 2) continue;
        const d = Math.sqrt(d2) || 0.01;
        const nx = dx / d, nz = dz / d;
        const big = (k) => (k.hyperT > 0 || k.forceT > 0 ? 4 : 1);
        const wa = a.stats.weight * big(a), wb = b.stats.weight * big(b);
        const overlap = min - d;
        const ra = wb / (wa + wb), rb = wa / (wa + wb);
        a.x -= nx * overlap * ra; a.z -= nz * overlap * ra;
        b.x += nx * overlap * rb; b.z += nz * overlap * rb;
        const vax = Math.sin(a.heading) * a.speed + a.extX, vaz = Math.cos(a.heading) * a.speed + a.extZ;
        const vbx = Math.sin(b.heading) * b.speed + b.extX, vbz = Math.cos(b.heading) * b.speed + b.extZ;
        const rel = (vax - vbx) * nx + (vaz - vbz) * nz;
        // campo de força empurra quem encosta
        const push = BALANCE.forcefield.push;
        if (a.forceT > 0 && b.forceT <= 0) { b.extX += nx * push; b.extZ += nz * push; }
        if (b.forceT > 0 && a.forceT <= 0) { a.extX -= nx * push; a.extZ -= nz * push; }
        if (rel > 0) {
          const j2 = rel * 1.1 + 3;
          a.extX -= nx * j2 * ra; a.extZ -= nz * j2 * ra;
          b.extX += nx * j2 * rb; b.extZ += nz * j2 * rb;
          // quem bate de frente perde um pouco de velocidade; batida de lado gira um pouco
          const fa = Math.sin(a.heading) * nx + Math.cos(a.heading) * nz;
          if (fa > 0.5) a.speed *= 1 - 0.25 * fa * ra;
          const fb = -(Math.sin(b.heading) * nx + Math.cos(b.heading) * nz);
          if (fb > 0.5) b.speed *= 1 - 0.25 * fb * rb;
          const sideA = Math.sin(a.heading) * nz - Math.cos(a.heading) * nx;
          const sideB = Math.sin(b.heading) * nz - Math.cos(b.heading) * nx;
          a.yawRate -= sideA * Math.min(1.2, rel * 0.05) * ra;
          b.yawRate += sideB * Math.min(1.2, rel * 0.05) * rb;
          if (a.hyperT > 0 && b.hyperT <= 0) b.hit('spin');
          if (b.hyperT > 0 && a.hyperT <= 0) a.hit('spin');
          if (rel > 4) {
            this.sfxAt('bump', (a.x + b.x) / 2, (a.z + b.z) / 2, { volume: Math.min(1, rel / 15) });
            this.fx.sparks((a.x + b.x) / 2, a.y + 0.8, (a.z + b.z) / 2, 0xffffff, 5, 6);
            this.rumble(a, Math.min(1, rel / 15), 0.4, 100);
            this.rumble(b, Math.min(1, rel / 15), 0.4, 100);
            if (rel > 9) { this.shake(a, 0.25, 0.15); this.shake(b, 0.25, 0.15); }
          }
        }
      }
    }
  }

  _updatePlaces() {
    const arr = [...this.karts];
    arr.sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.progress - a.progress;
    });
    arr.forEach((k, i) => { k.place = i + 1; });
    this.standings = arr;
  }

  _rubberBand() {
    if (this.mode === 'training' || !this.running || !this.ais.length) return;
    // referência: o humano mais adiantado que ainda corre
    let ref = null;
    for (const h of this.humans) if (!h.finished && (!ref || h.progress > ref.progress)) ref = h;
    if (!ref) ref = this.player;
    for (const k of this.karts) {
      if (k.human || !k.baseMul) continue;
      const gap = ref.progress - k.progress; // >0: IA atrás do jogador
      k.speedMul = k.baseMul * (1 + clamp(gap * 2.2, -1, 1) * this.diff.rubber);
    }
  }

  _animateWorld(dt) {
    const a = this.trackAnim;
    const t = this.time;
    for (const tx of a.pads) tx.offset.y -= dt * 1.6;
    if (a.lava) { a.lava.offset.x += dt * 0.008; a.lava.offset.y += dt * 0.004; }
    for (const w of a.waterN) { w.tex.offset.x += w.sx * dt; w.tex.offset.y += w.sy * dt; }
    // bandeiras do pórtico tremulando
    for (const e of a.extra) if (e.flag) { e.flag.rotation.y = Math.sin(t * 6 + e.s) * 0.35; e.flag.rotation.x = Math.sin(t * 4.3) * 0.08; }
    // luzes de largada: vermelhas acendem uma a uma; verde no "JÁ"
    const lights = this.countLights;
    if (lights && lights.length) {
      let on = 0, green = false;
      if (this.state === 'countdown') on = clamp(Math.floor(COUNTDOWN - this.stateT) + 1, 0, 3);
      else if (this.state === 'running' && this.raceTime < 2) green = true;
      const key = green ? 'g' : on;
      if (key !== this._lightKey) {
        this._lightKey = key;
        lights.forEach((l, i) => {
          if (green) { l.material.color.set(0x22ff55); l.material.emissive.set(0x22ff55); }
          else if (i < on) { l.material.color.set(0xff2222); l.material.emissive.set(0xff2222); }
          else { l.material.color.set(0x222222); l.material.emissive.set(0x000000); }
        });
      }
    }
    const s = this.sceneryAnim;
    const lowFx = this.settings.quality === 'low';
    const nH = this.humans.length;
    if (s.volcanoTop && Math.random() < (lowFx ? 0.25 : 0.5)) {
      this.fx.smoke.emit({ x: s.volcanoTop.x + (Math.random() - 0.5) * 20, y: s.volcanoTop.y, z: s.volcanoTop.z + (Math.random() - 0.5) * 20, vx: 2 + Math.random() * 3, vy: 6 + Math.random() * 4, vz: (Math.random() - 0.5) * 3, life: 6, size: 12, size1: 40, color: 0x3a3030, color1: 0x1a1414, alpha: 0.5, alpha1: 0 });
      if (Math.random() < 0.3) this.fx.glow.emit({ x: s.volcanoTop.x, y: s.volcanoTop.y, z: s.volcanoTop.z, vx: (Math.random() - 0.5) * 20, vy: 20 + Math.random() * 15, vz: (Math.random() - 0.5) * 20, life: 2.5, size: 5, size1: 1, color: 0xffc060, color1: 0xff2000, gravity: 15 });
    }
    for (const o of s.spin) o.obj.rotation[o.axis] += dt * o.speed;
    for (const m of s.movers) {
      m.a += dt * m.speed;
      const x = m.cx + Math.cos(m.a) * m.r, z = m.cz + Math.sin(m.a) * m.r;
      m.obj.position.set(x, m.y, z);
      m.obj.rotation.y = -m.a + (m.speed > 0 ? 0 : Math.PI);
    }
    for (const f of s.falls) f.offset.y += dt * 1.4;
    for (const m of s.mist) if (Math.random() < (lowFx ? 0.2 : 0.5)) this.fx.smoke.emit({ x: m.x + (Math.random() - 0.5) * 10, y: 0.5, z: m.z + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 2, vz: (Math.random() - 0.5) * 3, life: 2, size: 4, size1: 10, color: 0xffffff, alpha: 0.3, alpha1: 0 });
    if (this.skyGroup.userData.aurora) this.skyGroup.userData.aurora.uniforms.time.value = t;
    // tempestade do raio global: céu escurece com clarões e volta aos poucos
    if (this.storm > 0) {
      this.storm = Math.max(0, this.storm - dt / 3.5);
      this.stormFlashT -= dt;
      let flash = 0;
      if (this.stormFlashT <= 0 && this.storm > 0.25) { this.stormFlashT = 0.25 + Math.random() * 0.6; flash = 1; if (Math.random() < 0.5) this.audio.sfx('thunder', { volume: 0.5 * this.storm }); }
      const k = this.storm;
      this.sun.intensity = this.baseLight.sun * (1 - 0.6 * k) + flash * 3;
      this.hemi.intensity = this.baseLight.hemi * (1 - 0.45 * k) + flash * 1.2;
      const su = this.skyGroup.children[0].material.uniforms;
      if (!this._skyBase) this._skyBase = { top: su.top.value.clone(), bottom: su.bottom.value.clone() };
      const dark = new THREE.Color(0x14162a);
      su.top.value.copy(this._skyBase.top).lerp(dark, k * 0.85);
      su.bottom.value.copy(this._skyBase.bottom).lerp(dark, k * 0.7);
      if (flash) for (const h of this.humans) this.flash(h, 0.25 * k, 0xe8ecff);
      if (this.storm === 0) { this.sun.intensity = this.baseLight.sun; this.hemi.intensity = this.baseLight.hemi; su.top.value.copy(this._skyBase.top); su.bottom.value.copy(this._skyBase.bottom); }
    }
    if (s.neonMat) s.neonMat.color.setScalar(0.85 + 0.15 * Math.sin(t * 3)); // néon pisca levemente
    // clima em volta de cada jogador
    const fxDef = this.track.def.fx || {};
    const theme = this.track.def.theme;
    for (const p of this.humans) {
      const r = lowFx ? 0.4 : 1;
      if (theme === 'volcano' && Math.random() < 0.6 * r / nH) this.fx.glow.emit({ x: p.x + (Math.random() - 0.5) * 80, y: 0.5, z: p.z + (Math.random() - 0.5) * 80, vx: (Math.random() - 0.5), vy: 2 + Math.random() * 2, vz: (Math.random() - 0.5), life: 3, size: 0.5, size1: 0.1, color: 0xffa040, color1: 0xff2000 });
      if (fxDef.embers && Math.random() < 0.3 * r / nH) this.fx.glow.emit({ x: p.x + (Math.random() - 0.5) * 60, y: 0.5, z: p.z + (Math.random() - 0.5) * 60, vx: 0, vy: 2, vz: 0, life: 2.5, size: 0.4, size1: 0.1, color: 0xffa040, color1: 0xff2000 });
      if (fxDef.snow) for (let i = 0; i < Math.ceil(3 * r); i++) this.fx.smoke.emit({ x: p.x + (Math.random() - 0.5) * 70 + Math.sin(p.heading) * 20, y: 14 + Math.random() * 6, z: p.z + (Math.random() - 0.5) * 70 + Math.cos(p.heading) * 20, vx: 1 + Math.random(), vy: -3 - Math.random() * 2, vz: (Math.random() - 0.5), life: 5, size: 0.35, size1: 0.35, color: 0xffffff, alpha: 0.95, alpha1: 0.6 });
      if (fxDef.rain) for (let i = 0; i < Math.ceil(3 * r); i++) this.fx.smoke.emit({ x: p.x + (Math.random() - 0.5) * 60 + Math.sin(p.heading) * 15, y: 16 + Math.random() * 4, z: p.z + (Math.random() - 0.5) * 60 + Math.cos(p.heading) * 15, vx: 0, vy: -38, vz: 0, life: 0.5, size: 0.18, size1: 0.18, color: 0xa8b8ff, alpha: 0.6, alpha1: 0.3 });
      if (fxDef.leaves && Math.random() < 0.5 * r) this.fx.smoke.emit({ x: p.x + (Math.random() - 0.5) * 60, y: 6 + Math.random() * 8, z: p.z + (Math.random() - 0.5) * 60, vx: 1.5 + Math.random(), vy: -1.5, vz: (Math.random() - 0.5) * 2, life: 6, size: 0.45, size1: 0.45, color: [0xd2a24c, 0xb5651d, 0x6b8e23][Math.floor(Math.random() * 3)], alpha: 1, alpha1: 0.4 });
      if (fxDef.fireflies && Math.random() < 0.25 * r) {
        // vagalumes nas margens (longe da câmera para não virarem bolhas grandes)
        const a = Math.random() * Math.PI * 2, d = 18 + Math.random() * 40;
        this.fx.glow.emit({ x: p.x + Math.cos(a) * d, y: 1 + Math.random() * 4, z: p.z + Math.sin(a) * d, vx: (Math.random() - 0.5) * 1.5, vy: (Math.random() - 0.5), vz: (Math.random() - 0.5) * 1.5, life: 3, size: 0.28, size1: 0.15, color: 0xd8ff6a, alpha: 0, alpha1: 1 });
      }
    }
  }

  _muteEngines() {
    for (const k of this.humans) this.audio.updateEngine(k.human.engine, 0, 0, false, 0);
    for (const e of this.aiEngines) this.audio.updateEngine(e, 0, 0, false, 0);
    if (this.ambience) this.audio.updateAmbience(this.ambience, 0);
  }

  _engineState(k) {
    return {
      profile: k.body && k.body.id,
      drift: k.drifting ? 1 : 0,
      tier: k.driftTier || 0,
      surface: k.surface,
      loose: isLoose(k.surface),
      offroad: isLoose(k.surface),
      ice: k.surface === 'ice',
      water: k.surface === 'puddle',
      slip: k.grounded ? Math.min(1, Math.max(0, k.slip - 0.12) * 2.2) : 0,
      wheelslip: k.wheelslip || 0,
      scrape: k.scrapeT > 0,
      air: !k.grounded,
      boostKind: k.boostKind,
      brake: k.input.brake,
      // antes da largada o jogador pode acelerar em ponto morto (o giro sobe)
      neutral: this.state === 'countdown' || this.state === 'intro',
    };
  }

  _audio() {
    const multi = this.humans.length > 1;
    this.humans.forEach((p, i) => {
      // em tela dividida o motor do J1 fica à esquerda e o do J2 à direita
      const pan = multi ? (i === 0 ? -0.45 : 0.45) : 0;
      let thr = p.input.throttle;
      if (this.state === 'countdown' && !p.ai) thr = p.human.input.value('accelerate');
      this.audio.updateEngine(p.human.engine, Math.abs(p.speed) / 40, thr, p.boosting, (p.respawnT > 0 ? 0.2 : 1) * (multi ? 0.75 : 1), pan, this._engineState(p));
    });
    // motores da IA mais próximos (de qualquer jogador)
    const near = [];
    for (const k of this.karts) {
      if (k.human) continue;
      let best = null;
      for (const h of this.humans) { const d = Math.hypot(k.x - h.x, k.z - h.z); if (!best || d < best.d) best = { d, h }; }
      if (best) near.push({ k, d: best.d, h: best.h });
    }
    near.sort((a, b) => a.d - b.d);
    this.aiEngines.forEach((e, i) => {
      const n = near[i];
      if (!n) { this.audio.updateEngine(e, 0, 0, false, 0); return; }
      const vol = clamp(1 - n.d / 60, 0, 1);
      const sp = this.spatial(n.k.x, n.k.z);
      this.audio.updateEngine(e, Math.abs(n.k.speed) / 40, n.k.input.throttle, n.k.boosting, vol, sp.pan, this._engineState(n.k));
    });
    if (this.ambience) {
      const storm = Math.max(...this.humans.map((h) => this.hazards.stormAt(h)));
      this.audio.updateAmbience(this.ambience, 1, { storm, speed: Math.abs(this.player.speed) / 40 });
    }
  }

  results() {
    return this.finishOrder.map((k) => ({
      name: k.name, character: k.character, isPlayer: !!k.human, playerIndex: k.human ? k.human.index : -1,
      label: k.human ? k.human.label : k.name,
      time: k.finishTime, estimated: !!k.estimated, bestLap: k.bestLap, place: k.place,
    }));
  }

  hudState(p = this.player) {
    const H = p.human;
    const effects = [];
    if (p.forceT > 0) effects.push({ id: 'forcefield', t: p.forceT, max: BALANCE.forcefield.time });
    if (p.shieldT > 0) effects.push({ id: 'shield', t: p.shieldT, max: BALANCE.shield.time });
    if (p.speedMultT > 0) effects.push({ id: 'speedMult', t: p.speedMultT, max: BALANCE.speedMult.time });
    if (p.hyperT > 0) effects.push({ id: 'hyper', t: p.hyperT, max: BALANCE.hyper.time });
    if (p.frozenT > 0) effects.push({ id: 'freeze', t: p.frozenT, max: BALANCE.freeze.time, bad: true });
    if (p.zapT > 0) effects.push({ id: 'lightning', t: p.zapT, max: BALANCE.lightning.slow, bad: true });
    if (p.ghostT > 0) effects.push({ id: 'ghost', t: p.ghostT, max: BALANCE.ghost.time });
    if (p.reflectT > 0) effects.push({ id: 'reflector', t: p.reflectT, max: BALANCE.reflector.time });
    if (p.magnetT > 0) effects.push({ id: 'magnet', t: p.magnetT, max: BALANCE.magnet.time });
    if (p.shrinkT > 0) effects.push({ id: 'globalLightning', t: p.shrinkT, max: BALANCE.globalLightning.time, bad: true });
    if (p.burnT > 0) effects.push({ id: 'fireball', t: p.burnT, max: 1.6, bad: true });
    return {
      place: p.place, n: this.karts.length, lap: clamp(p.lap, 1, this.laps), laps: this.laps,
      time: this.raceTime, speed: Math.abs(p.speed) * 3.6 * 0.9,
      item: p.item, itemCount: p.itemCount || 0, reserve: p.reserve, reserveCount: p.reserveCount || 0, roulette: p.rouletteT > 0 && !p.rollToReserve, rouletteReserve: p.rouletteT > 0 && !!p.rollToReserve,
      jumpReady: p.grounded && (p.jumpCool || 0) <= 0, driftTier: p.drifting ? p.driftTier : -1,
      boosting: p.boosting, hyper: p.hyperT > 0, shield: p.shieldT > 0, effects, surface: p.surface,
      wrongWay: p.wrongWayT > 1.2 && this.running && !p.finished,
      countdown: this.state === 'countdown' ? Math.ceil(this.stateT) : 0,
      state: this.state, lapTimes: p.lapTimes, bestLap: p.bestLap, lapTime: this.raceTime - p.lapStart,
      messages: H ? this.messages.concat(H.messages) : this.messages, mode: this.mode, standings: this.standings || this.karts,
      lookBack: H ? H.lookBack : false, finished: p.finished,
      timeLeft: (!p.finished && this.deadline !== null) ? Math.max(0, this.deadline - this.raceTime) : null,
      multi: this.humans.length > 1, playerIndex: H ? H.index : 0, kart: p,
      flash: H && !this.post ? H.flash || 0 : 0, flashColor: H ? H.flashColor || 0xffffff : 0xffffff,
    };
  }
}

export { ITEMS };
