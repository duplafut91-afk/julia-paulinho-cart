// Corrida: monta a cena, controla karts, IA, itens, voltas, posições e eventos.
// Suporta 1 ou 2 jogadores humanos (tela dividida lado a lado) + karts da IA.
import * as THREE from 'three';
import { Track } from '../world/track.js';
import { buildTrackMeshes } from '../world/trackMesh.js';
import { buildScenery, buildObstacles, buildSky } from '../world/scenery.js';
import { Hazards } from '../world/hazards.js';
import { mergeStatic, simplifyMaterials } from '../world/merge.js';
import { Kart, KART_RADIUS, TIER_COLORS } from './kart.js';
import { AIDriver } from './ai.js';
import { ItemSystem } from './items.js';
import { Effects } from './particles.js';
import { CameraRig } from './camera.js';
import { CHARACTERS, BODIES, computeStats, DIFFICULTIES, ITEMS } from '../config.js';
import { clamp, rand, pick } from '../util.js';

const STEP = 1 / 120;
const INTRO_TIME = 3.0;
const COUNTDOWN = 3.0;
const FINISH_GRACE = 45; // 2 jogadores: segundos para o outro terminar depois que o 1º humano cruza

export const PLAYER_COLORS = [0xffd23f, 0x3ee0ff];

export class Race {
  constructor(opts) {
    this.opts = opts;
    const { renderer, audio, settings, trackDef, mode, difficulty, level = 0, players, rivalChar = null } = opts;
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
    const quality = settings.quality;
    const multi = players.length > 1;
    this.multi = multi;
    // sombras reais só em qualidade alta com 1 jogador; senão, sombra "blob" sob os karts
    this.realShadows = quality === 'high' && !multi;

    // ---------- cena ----------
    const scene = new THREE.Scene();
    this.scene = scene;
    const sky = trackDef.sky;
    const fogMul = quality === 'low' ? 0.7 : quality === 'medium' ? 0.85 : 1;
    scene.fog = new THREE.Fog(sky.fog, sky.fogNear * fogMul, sky.fogFar * fogMul);
    this.viewFar = Math.max(400, sky.fogFar * fogMul * 1.05);
    scene.add(buildSky(trackDef));
    const hemi = new THREE.HemisphereLight(sky.hemi[0], sky.hemi[1], sky.hemi[2]);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(sky.sun, sky.sunI);
    this.sunOffset = new THREE.Vector3(-60, 110, -40);
    sun.castShadow = this.realShadows;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -70; sc.right = 70; sc.top = 70; sc.bottom = -70; sc.near = 10; sc.far = 300;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.6;
    scene.add(sun); scene.add(sun.target);
    this.sun = sun;
    if (trackDef.night) scene.add(new THREE.AmbientLight(0x6060a0, 0.5));

    this.track = new Track(trackDef);
    const tm = buildTrackMeshes(this.track, quality);
    scene.add(tm.group);
    this.trackAnim = tm.anim;
    const scn = buildScenery(this.track, quality);
    scene.add(scn.group);
    this.sceneryAnim = scn.anim;
    const obs = buildObstacles(this.track);
    scene.add(obs.group);
    this.obstacles = obs.list;
    // junta malhas estáticas (menos chamadas de desenho)
    for (const g of [tm.group, scn.group, obs.group]) mergeStatic(g);

    this.fx = new Effects(scene, quality);
    this.hazards = new Hazards(scene, this.track, this.fx, this);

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
    ordered.forEach((k, s) => {
      const g = this.track.gridSlot(s);
      k.reset(g.x, g.z, g.heading);
      this.track.contact(k.x, k.z, k.q);
      k.t = k.q.t; k.prevT = k.t;
      k.place = s + 1;
      k.blobShadow = !this.realShadows;
      scene.add(k.object);
      this.karts.push(k);
    });
    this.items = new ItemSystem(scene, this.track, this.fx, this);

    // poeira com a cor do terreno
    const dustCol = trackDef.theme === 'tropical' ? 0xe0cc95 : trackDef.theme === 'volcano' ? 0x5a4440 : 0x9a9aa4;
    this.karts.forEach((k) => { k._dustColor = dustCol; });

    // materiais mais leves em qualidade baixa
    if (quality === 'low') simplifyMaterials(scene);

    // som: motor de cada humano + 2 motores para a IA mais próxima
    for (const k of this.humans) k.human.engine = audio.createEngine(true);
    this.aiEngines = [audio.createEngine(false), audio.createEngine(false)];
    const f0 = this.track.frameAt(0);
    this.introCenter = { x: f0.x, z: f0.z, h: f0.heading };
    this.countLights = tm.anim.lights;
    this.lastCountShown = 4;
    this.finishOrder = [];
    this.onFinish = null;
    this.deadline = null;
    for (const k of this.humans) k.human.camRig.update(0, k, { intro: INTRO_TIME, introCenter: this.introCenter });
    audio.loadVoice('julia', 'assets/voz-julia.m4a');
    audio.playMusic(trackDef.music);
    audio.setMusicTempo(1);
    this.message(trackDef.name, 2.6, 'big');
  }

  // Mensagem: sem `k` vai para todos; com `k` (kart humano) só para a tela dele
  message(text, dur = 1.6, kind = 'normal', k = null) {
    const m = { text, t: dur, kind, id: Math.random() };
    if (k && k.human) k.human.messages.push(m);
    else if (!k) this.messages.push(m);
  }

  dispose() {
    this.audio.stopEngines();
    this.items.dispose(); this.hazards.dispose();
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
  }

  isHuman(k) { return !!(k && k.human); }

  // volume de efeito conforme distância ao humano mais próximo
  volFor(x, z) {
    let d = Infinity;
    for (const h of this.humans) d = Math.min(d, Math.hypot(x - h.x, z - h.z));
    return clamp(1 - d / 90, 0, 1) * 0.85;
  }
  sfxAt(name, x, z, opt = {}) {
    const v = this.volFor(x, z);
    if (v > 0.03) this.audio.sfx(name, { ...opt, volume: (opt.volume ?? 1) * v });
  }
  rumble(k, s, w, ms) { if (k && k.human) k.human.input.rumble(s, w, ms); }
  shake(k, mag, t) { if (k && k.human) k.human.camRig.shake(mag, t); }

  // ---------- eventos de itens/perigos ----------
  onItemEvent(type, d) {
    const k = d.kart;
    const isP = this.isHuman(k);
    switch (type) {
      case 'boxPick': if (isP) this.audio.sfx('roulette'); break;
      case 'itemGet': if (isP) this.audio.sfx('itemGet'); break;
      case 'missile':
        this.sfxAt('missile', d.x, d.z, { volume: isP ? 1.2 : 1 });
        for (const h of this.humans) if (h !== k && this.items.isTargeted(h)) this.message('⚠ Foguete vindo atrás de você!', 1.6, 'warn', h);
        break;
      case 'throw': this.sfxAt('throw', d.x, d.z); break;
      case 'drop': this.sfxAt('drop', d.x, d.z); break;
      case 'mineArm': this.sfxAt('mineArm', d.x, d.z); break;
      case 'bounce': this.sfxAt('bump', d.x, d.z, { volume: 0.4 }); break;
      case 'nitro': this.sfxAt('boost', k.x, k.z, { volume: isP ? 1.2 : 1 }); this.shake(k, 0.2, 0.3); break;
      case 'hyper': this.sfxAt('super', k.x, k.z); this.fx.ring(k.x, 1, k.z, 0x06d6a0, 30, 12); break;
      case 'shield': this.sfxAt('shield', k.x, k.z); break;
      case 'explosion':
        this.sfxAt('explosion', d.x, d.z);
        for (const h of this.humans) if (Math.hypot(d.x - h.x, d.z - h.z) < 30) this.shake(h, 0.6, 0.4);
        break;
      case 'blocked': this.sfxAt('shieldPop', k.x, k.z); if (isP) this.message('Escudo bloqueou!', 1.2, 'good', k); break;
      case 'geyser': this.sfxAt('geyser', d.x, d.z); break;
      case 'bump': if (isP && d.impact > 4) { this.audio.sfx('bump'); this.rumble(k, 0.5, 0.3, 120); } break;
      case 'hitKart': {
        if (isP) {
          this.message(d.by && d.by !== k ? `Atingido por ${d.by.human ? d.by.human.label : d.by.name}!` : 'Ai!', 1.5, 'bad', k);
          this.rumble(k, 1, 0.8, 350); this.shake(k, 0.8, 0.5);
        }
        if (d.by && d.by.human && d.by !== k) this.message(`Acertou ${k.human ? k.human.label : k.name}! 🎯`, 1.4, 'good', d.by);
        // a Julia comemora com a própria voz quando acerta alguém
        if (d.by && d.by !== k && d.by.character.id === 'julia') {
          let vol = 1, pan = 0;
          if (!d.by.human) {
            const dist = Math.min(...this.humans.map((h) => Math.hypot(h.x - d.by.x, h.z - d.by.z)));
            vol = clamp(1 - dist / 70, 0, 1);
          } else if (this.humans.length > 1) pan = d.by.human.index ? 0.4 : -0.4;
          if (vol > 0.15) this.audio.playVoice('julia', { volume: vol, pan });
        }
        break;
      }
      case 'hazardHit': if (isP) { this.rumble(k, 0.9, 0.7, 300); this.shake(k, 0.6, 0.4); } break;
      default: break;
    }
  }

  // ---------- eventos dos karts ----------
  handleKartEvents(k) {
    const isP = this.isHuman(k);
    for (const e of k.events) {
      switch (e.type) {
        case 'hop': if (isP) this.audio.sfx('hop'); break;
        case 'driftStart': if (isP) this.audio.sfx('skid'); break;
        case 'driftTier': if (isP) { this.audio.sfx('sparkTier', { f: [0, 900, 1200, 1600][e.tier] }); this.rumble(k, 0.1, 0.3, 60); } break;
        case 'miniTurbo': this.sfxAt('miniTurbo', k.x, k.z); if (isP) this.fx.ring(k.x, 0.5, k.z, TIER_COLORS[e.tier], 16, 8); break;
        case 'boost': if (e.kind === 'pad') this.sfxAt('boost', k.x, k.z, { volume: 0.8 }); if (e.kind === 'trick' && isP) this.audio.sfx('miniTurbo'); break;
        case 'trick': if (isP) { this.audio.sfx('sparkTier', { f: 1500 }); this.message('Manobra!', 0.8, 'good', k); } break;
        case 'hit': this.sfxAt('spin', k.x, k.z); break;
        case 'shieldPop': this.sfxAt('shieldPop', k.x, k.z); break;
        case 'wall':
          if (e.impact > 9) { this.sfxAt('wall', k.x, k.z, { volume: Math.min(1, e.impact / 25) }); this.fx.sparks(k.x, k.y + 0.6, k.z, 0xffe08a, 8, 8); }
          if (isP && e.impact > 9) { this.rumble(k, 0.6, 0.4, 140); this.shake(k, 0.3, 0.2); }
          break;
        case 'bump': this.sfxAt('bump', k.x, k.z); if (isP) this.rumble(k, 0.6, 0.4, 120); break;
        case 'land': if (isP || this.volFor(k.x, k.z) > 0.3) { this.sfxAt('land', k.x, k.z); } this.fx.dust(k.x, k.y, k.z, k._dustColor, 6, 1.2); break;
        case 'fall':
          if (e.hazard === 'lava') { this.sfxAt('lava', k.x, k.z); this.fx.explosion(k.x, -1.5, k.z, 0.7); }
          else { this.sfxAt('splash', k.x, k.z); this.fx.splash(k.x, -1, k.z); }
          if (isP) { this.message(e.hazard === 'lava' ? 'Caiu na lava!' : 'Splash!', 1.4, 'bad', k); this.rumble(k, 0.8, 0.8, 300); }
          break;
        case 'respawn': if (isP) this.audio.sfx('respawn'); break;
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
      if (inp.justPressed('item')) pi.useItem = true;
      pi.throwForward = inp.pressed('throwForward');
      if (inp.justPressed('horn')) { this.audio.sfx('horn', { char: k.character.id, pan: this.humans.length > 1 ? (k.human.index ? 0.45 : -0.45) : 0 }); this._honk(k); }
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
        if (first) { k.input.driftPressed = false; }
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
    for (const k of this.karts) { k.object.updateMatrixWorld(); k.updateVisual(dt, this.fx, this.time); }
    this._animateWorld(dt);
    const intro = this.state === 'intro' ? this.stateT : 0;
    for (const k of this.humans) {
      const H = k.human;
      H.camRig.update(dt, k, { lookBack: H.lookBack, intro, introCenter: this.introCenter, finished: k.finished });
    }
    const p = this.player;
    this.sun.position.set(p.x + this.sunOffset.x, this.sunOffset.y, p.z + this.sunOffset.z);
    this.sun.target.position.set(p.x, 0, p.z);
    this.fx.update(dt, p.human.camera, this.renderer.domElement.height);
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
    const size = renderer.getSize(new THREE.Vector2());
    const vps = this.viewports(size.x, size.y);
    const multi = vps.length > 1;
    if (multi) {
      renderer.setScissorTest(false);
      renderer.setClearColor(0x000000);
      renderer.clear();
      renderer.setScissorTest(true);
    }
    this.humans.forEach((k, i) => {
      const vp = vps[i];
      const cam = k.human.camera;
      const aspect = vp.w / vp.h;
      if (Math.abs(cam.aspect - aspect) > 0.001) { cam.aspect = aspect; cam.updateProjectionMatrix(); }
      // vista muito larga e baixa (em cima/embaixo): fecha o FOV vertical para não distorcer
      k.human.camRig.fovScale = aspect > 2.6 ? 0.72 : 1;
      this._markersFor(k);
      this.fx.setView(cam, renderer.domElement.height);
      if (multi) { renderer.setViewport(vp.x, vp.y, vp.w, vp.h); renderer.setScissor(vp.x, vp.y, vp.w, vp.h); }
      renderer.render(this.scene, cam);
    });
    if (multi) {
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, size.x, size.y);
    }
  }

  // marcadores visíveis na vista de cada jogador: alvo dos foguetes dele e o outro jogador
  _markersFor(viewer) {
    for (const k of this.karts) {
      const m = k.model.marker;
      if (k === viewer) { m.visible = false; continue; }
      const targeted = this.items.entities.some((e) => e.type === 'missile' && e.target === k && e.owner === viewer);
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
      if (at <= 1.3 && at >= 0.2) { k.giveBoost(1.1, 'start'); this.audio.sfx('boost'); this.message('LARGADA TURBO!', 1.4, 'good', k); }
      else if (at > 1.9) { k.spinT = 0.7; this.audio.sfx('stall'); this.message('Motor afogou!', 1.2, 'bad', k); }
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
        const dx = b.x - a.x, dz = b.z - a.z;
        const min = KART_RADIUS * 2;
        const d2 = dx * dx + dz * dz;
        if (d2 >= min * min || Math.abs(a.y - b.y) > 2) continue;
        const d = Math.sqrt(d2) || 0.01;
        const nx = dx / d, nz = dz / d;
        const wa = a.stats.weight * (a.hyperT > 0 ? 4 : 1), wb = b.stats.weight * (b.hyperT > 0 ? 4 : 1);
        const overlap = min - d;
        const ra = wb / (wa + wb), rb = wa / (wa + wb);
        a.x -= nx * overlap * ra; a.z -= nz * overlap * ra;
        b.x += nx * overlap * rb; b.z += nz * overlap * rb;
        const vax = Math.sin(a.heading) * a.speed + a.extX, vaz = Math.cos(a.heading) * a.speed + a.extZ;
        const vbx = Math.sin(b.heading) * b.speed + b.extX, vbz = Math.cos(b.heading) * b.speed + b.extZ;
        const rel = (vax - vbx) * nx + (vaz - vbz) * nz;
        if (rel > 0) {
          const j2 = rel * 1.1 + 3;
          a.extX -= nx * j2 * ra; a.extZ -= nz * j2 * ra;
          b.extX += nx * j2 * rb; b.extZ += nz * j2 * rb;
          // quem bate de frente perde um pouco de velocidade
          const fa = Math.sin(a.heading) * nx + Math.cos(a.heading) * nz;
          if (fa > 0.5) a.speed *= 1 - 0.25 * fa * ra;
          const fb = -(Math.sin(b.heading) * nx + Math.cos(b.heading) * nz);
          if (fb > 0.5) b.speed *= 1 - 0.25 * fb * rb;
          if (a.hyperT > 0 && b.hyperT <= 0) b.hit('spin');
          if (b.hyperT > 0 && a.hyperT <= 0) a.hit('spin');
          if (rel > 4) {
            this.sfxAt('bump', (a.x + b.x) / 2, (a.z + b.z) / 2, { volume: Math.min(1, rel / 15) });
            this.fx.sparks((a.x + b.x) / 2, a.y + 0.8, (a.z + b.z) / 2, 0xffffff, 5, 6);
            this.rumble(a, Math.min(1, rel / 15), 0.4, 100);
            this.rumble(b, Math.min(1, rel / 15), 0.4, 100);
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
    for (const t of a.pads) t.offset.y -= dt * 1.6;
    if (a.water) { a.water.offset.x += dt * 0.01; a.water.offset.y += dt * 0.006; }
    if (a.lava) { a.lava.offset.x += dt * 0.008; a.lava.offset.y += dt * 0.004; }
    for (const e of a.extra) { e.tex.offset.x += e.speed[0] * dt; e.tex.offset.y += e.speed[1] * dt; }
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
    if (s.volcanoTop && Math.random() < (lowFx ? 0.25 : 0.5)) {
      this.fx.smoke.emit({ x: s.volcanoTop.x + (Math.random() - 0.5) * 20, y: s.volcanoTop.y, z: s.volcanoTop.z + (Math.random() - 0.5) * 20, vx: 2 + Math.random() * 3, vy: 6 + Math.random() * 4, vz: (Math.random() - 0.5) * 3, life: 6, size: 12, size1: 40, color: 0x3a3030, color1: 0x1a1414, alpha: 0.5, alpha1: 0 });
      if (Math.random() < 0.3) this.fx.glow.emit({ x: s.volcanoTop.x, y: s.volcanoTop.y, z: s.volcanoTop.z, vx: (Math.random() - 0.5) * 20, vy: 20 + Math.random() * 15, vz: (Math.random() - 0.5) * 20, life: 2.5, size: 5, size1: 1, color: 0xffc060, color1: 0xff2000, gravity: 15 });
    }
    // brasas no ar (vulcão), em volta de cada jogador
    if (this.track.def.theme === 'volcano') {
      for (const p of this.humans) {
        if (Math.random() > (lowFx ? 0.3 : 0.6) / this.humans.length) continue;
        this.fx.glow.emit({ x: p.x + (Math.random() - 0.5) * 80, y: 0.5, z: p.z + (Math.random() - 0.5) * 80, vx: (Math.random() - 0.5), vy: 2 + Math.random() * 2, vz: (Math.random() - 0.5), life: 3, size: 0.5, size1: 0.1, color: 0xffa040, color1: 0xff2000 });
      }
    }
    if (s.neonMat) s.neonMat.color.setScalar(0.85 + 0.15 * Math.sin(this.time * 3)); // néon pisca levemente
  }

  _muteEngines() {
    for (const k of this.humans) this.audio.updateEngine(k.human.engine, 0, 0, false, 0);
    for (const e of this.aiEngines) this.audio.updateEngine(e, 0, 0, false, 0);
  }

  _engineState(k) {
    return {
      profile: k.body && k.body.id,
      drift: k.drifting ? 1 : 0,
      tier: k.driftTier || 0,
      offroad: k.surface === 'offroad' || k.surface === 'dirt',
      air: !k.grounded,
    };
  }

  _audio() {
    const multi = this.humans.length > 1;
    this.humans.forEach((p, i) => {
      // em tela dividida o motor do J1 fica à esquerda e o do J2 à direita
      const pan = multi ? (i === 0 ? -0.45 : 0.45) : 0;
      this.audio.updateEngine(p.human.engine, Math.abs(p.speed) / 40, p.input.throttle, p.boosting, (p.respawnT > 0 ? 0.2 : 1) * (multi ? 0.75 : 1), pan, this._engineState(p));
    });
    // dois motores da IA mais próximos (de qualquer jogador)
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
      const p = n.h;
      const rx = -Math.cos(p.heading), rz = Math.sin(p.heading);
      let pan = clamp(((n.k.x - p.x) * rx + (n.k.z - p.z) * rz) / 20, -1, 1);
      if (multi) pan = clamp(pan * 0.5 + (p.human.index === 0 ? -0.4 : 0.4), -1, 1);
      this.audio.updateEngine(e, Math.abs(n.k.speed) / 40, n.k.input.throttle, n.k.boosting, vol, pan, this._engineState(n.k));
    });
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
    return {
      place: p.place, n: this.karts.length, lap: clamp(p.lap, 1, this.laps), laps: this.laps,
      time: this.raceTime, speed: Math.abs(p.speed) * 3.6 * 0.9,
      item: p.item, roulette: p.rouletteT > 0, driftTier: p.drifting ? p.driftTier : -1,
      boosting: p.boosting, hyper: p.hyperT > 0, shield: p.shieldT > 0,
      wrongWay: p.wrongWayT > 1.2 && this.running && !p.finished,
      countdown: this.state === 'countdown' ? Math.ceil(this.stateT) : 0,
      state: this.state, lapTimes: p.lapTimes, bestLap: p.bestLap, lapTime: this.raceTime - p.lapStart,
      messages: H ? this.messages.concat(H.messages) : this.messages, mode: this.mode, standings: this.standings || this.karts,
      lookBack: H ? H.lookBack : false, finished: p.finished,
      timeLeft: (!p.finished && this.deadline !== null) ? Math.max(0, this.deadline - this.raceTime) : null,
      multi: this.humans.length > 1, playerIndex: H ? H.index : 0, kart: p,
    };
  }
}

export { ITEMS };
