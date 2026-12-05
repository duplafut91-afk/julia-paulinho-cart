// Áudio procedural com WebAudio: efeitos, motor e música sequenciada.
// Tudo é sintetizado em tempo real (nenhum arquivo de áudio é necessário).

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12); // MIDI -> Hz

const THEMES = {
  menu: { bpm: 108, root: 60, scale: [0, 2, 4, 7, 9], prog: [0, 5, 3, 4], lead: 'triangle', bass: 'sine', swing: 0.1, drums: 'soft' },
  tropical: { bpm: 126, root: 62, scale: [0, 2, 4, 7, 9], prog: [0, 3, 4, 3], lead: 'triangle', bass: 'triangle', swing: 0.12, drums: 'reggae' },
  urban: { bpm: 132, root: 57, scale: [0, 3, 5, 7, 10], prog: [0, 5, 3, 6], lead: 'square', bass: 'sawtooth', swing: 0.05, drums: 'funk' },
  volcano: { bpm: 144, root: 50, scale: [0, 1, 3, 5, 7, 8, 10], prog: [0, 1, 0, 6], lead: 'sawtooth', bass: 'sawtooth', swing: 0, drums: 'rock' },
  results: { bpm: 116, root: 60, scale: [0, 2, 4, 5, 7, 9, 11], prog: [0, 3, 4, 0], lead: 'triangle', bass: 'sine', swing: 0.08, drums: 'soft' },
};

// Graus do acorde (tríade) por grau da escala maior/natural
const MAJOR = [0, 2, 4, 5, 7, 9, 11];

// Timbre do motor de cada carroceria
// w1/w2: formas de onda; ratio: 2º oscilador; base/range: Hz; gears: marchas; lope: "batida" do motor;
// whine: assobio; hiss: chiado de escape/jato; pops: chance de estouros no escape
const ENGINE_PROFILES = {
  faisca:  { w1: 'sawtooth', w2: 'square',   ratio: 0.5,  base: 52, range: 120, gearRise: 0.08, gears: 4, q: 3,  cut: 420, cutRange: 1500, lope: 4,  lopeRate: 14, whine: 0.15, whineF: 900,  hiss: 0.15, hissF: 1200, pops: 0.3,  vol: 1 },
  trovao:  { w1: 'sawtooth', w2: 'square',   ratio: 0.5,  base: 36, range: 92,  gearRise: 0.1,  gears: 4, q: 6,  cut: 300, cutRange: 1100, lope: 11, lopeRate: 7,  whine: 0,    whineF: 600,  hiss: 0.2,  hissF: 700,  pops: 0.8,  vol: 1.15 },
  bolha:   { w1: 'triangle', w2: 'square',   ratio: 1.5,  base: 95, range: 210, gearRise: 0.05, gears: 3, q: 2,  cut: 700, cutRange: 2200, lope: 2,  lopeRate: 25, whine: 0.5,  whineF: 1800, hiss: 0.05, hissF: 2500, pops: 0,    vol: 0.9 },
  cometa:  { w1: 'sawtooth', w2: 'sawtooth', ratio: 1.01, base: 70, range: 170, gearRise: 0.04, gears: 5, q: 4,  cut: 500, cutRange: 2400, lope: 1,  lopeRate: 30, whine: 0.35, whineF: 2600, hiss: 0.9,  hissF: 1600, pops: 0.15, vol: 0.95 },
  bug:     { w1: 'square',   w2: 'square',   ratio: 0.75, base: 64, range: 150, gearRise: 0.06, gears: 5, q: 5,  cut: 480, cutRange: 1700, lope: 7,  lopeRate: 26, whine: 0,    whineF: 800,  hiss: 0.25, hissF: 900,  pops: 0.5,  vol: 0.9 },
  monstro: { w1: 'square',   w2: 'sawtooth', ratio: 0.5,  base: 30, range: 78,  gearRise: 0.12, gears: 4, q: 7,  cut: 240, cutRange: 900,  lope: 13, lopeRate: 6,  whine: 0.2,  whineF: 500,  hiss: 0.35, hissF: 500,  pops: 0.6,  vol: 1.2 },
  fusca:    { w1: 'square',   w2: 'triangle', ratio: 0.5,  base: 42, range: 95,  gearRise: 0.08, gears: 4, q: 4,  cut: 320, cutRange: 1000, lope: 12, lopeRate: 9,  whine: 0,    whineF: 600,  hiss: 0.2,  hissF: 800,  pops: 0.5,  vol: 1.05 },
  cronos:   { w1: 'sawtooth', w2: 'square',   ratio: 0.5,  base: 55, range: 125, gearRise: 0.07, gears: 5, q: 3,  cut: 420, cutRange: 1500, lope: 3,  lopeRate: 16, whine: 0.1,  whineF: 900,  hiss: 0.12, hissF: 1200, pops: 0.15, vol: 0.95 },
  golf:     { w1: 'sawtooth', w2: 'square',   ratio: 0.5,  base: 58, range: 140, gearRise: 0.06, gears: 5, q: 4,  cut: 460, cutRange: 1800, lope: 3,  lopeRate: 20, whine: 0.45, whineF: 2200, hiss: 0.3,  hissF: 1500, pops: 0.55, vol: 1 },
  camaro:   { w1: 'sawtooth', w2: 'square',   ratio: 0.5,  base: 34, range: 100, gearRise: 0.1,  gears: 5, q: 6,  cut: 300, cutRange: 1300, lope: 12, lopeRate: 7,  whine: 0.15, whineF: 1400, hiss: 0.25, hissF: 650,  pops: 0.9,  vol: 1.2 },
  utv:      { w1: 'square',   w2: 'sawtooth', ratio: 0.75, base: 60, range: 140, gearRise: 0.05, gears: 4, q: 5,  cut: 450, cutRange: 1500, lope: 8,  lopeRate: 22, whine: 0.2,  whineF: 1100, hiss: 0.3,  hissF: 900,  pops: 0.4,  vol: 1 },
  bmw:      { w1: 'sawtooth', w2: 'sawtooth', ratio: 1.5,  base: 62, range: 170, gearRise: 0.05, gears: 6, q: 3,  cut: 520, cutRange: 2000, lope: 2,  lopeRate: 24, whine: 0.3,  whineF: 1900, hiss: 0.2,  hissF: 1300, pops: 0.5,  vol: 1 },
  ferrari:  { w1: 'sawtooth', w2: 'sawtooth', ratio: 2.0,  base: 85, range: 260, gearRise: 0.04, gears: 6, q: 4,  cut: 700, cutRange: 2800, lope: 2,  lopeRate: 32, whine: 0.2,  whineF: 2600, hiss: 0.3,  hissF: 2000, pops: 0.6,  vol: 1 },
  maserati: { w1: 'sawtooth', w2: 'square',   ratio: 0.5,  base: 48, range: 150, gearRise: 0.07, gears: 6, q: 5,  cut: 380, cutRange: 1700, lope: 7,  lopeRate: 12, whine: 0.1,  whineF: 1200, hiss: 0.3,  hissF: 900,  pops: 0.8,  vol: 1.1 },
  lambo:    { w1: 'sawtooth', w2: 'square',   ratio: 1.0,  base: 70, range: 230, gearRise: 0.05, gears: 7, q: 5,  cut: 600, cutRange: 2600, lope: 4,  lopeRate: 28, whine: 0.15, whineF: 2400, hiss: 0.4,  hissF: 1600, pops: 1.0,  vol: 1.15 },
};

// Buzina de cada piloto: [nota MIDI, duração, onda] em sequência
const HORNS = {
  paulinho: { notes: [[50, 0.18], [50, 0.12], [57, 0.4]], type: 'sawtooth', chord: [0, 4], vol: 0.1 },
  julia: { notes: [[79, 0.1], [84, 0.1], [88, 0.25]], type: 'triangle', chord: [0, 4], vol: 0.13 },
  rex:   { notes: [[43, 0.45]], type: 'sawtooth', chord: [0, 3], vol: 0.13 },
  kiko:  { notes: [[67, 0.1], [72, 0.1], [67, 0.1], [72, 0.15]], type: 'square', chord: [0], vol: 0.11 },
  nina:  { notes: [[76, 0.35]], type: 'triangle', chord: [0], glide: 0.7, vol: 0.14 },
  bolt:  { notes: [[84, 0.07], [79, 0.07], [88, 0.07], [84, 0.12]], type: 'square', chord: [0], vol: 0.08 },
  pepa:  { notes: [[79, 0.12], [83, 0.18]], type: 'triangle', chord: [0, 4], vol: 0.12 },
  flama: { notes: [[55, 0.15], [55, 0.1], [62, 0.35]], type: 'sawtooth', chord: [0, 7], vol: 0.09 },
  zulu:  { notes: [[60, 0.1], [60, 0.1], [60, 0.1], [65, 0.2], [69, 0.2]], type: 'square', chord: [0], vol: 0.09 },
  momo:  { notes: [[48, 0.5]], type: 'triangle', chord: [0, 4, 7], vol: 0.13 },
};

export class AudioEngine {
  constructor(settings) {
    this.settings = settings;
    this.ctx = null;
    this.enabled = true;
    this.music = null;
    this.engines = [];
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { this.enabled = false; return; }
    // iPhone: toca mesmo com a chave de silencioso ligada (e sai pela TV no AirPlay)
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* opcional */ }
    this.ctx = new AC({ latencyHint: 'interactive' });
    const c = this.ctx;
    this.master = c.createGain();
    this.comp = c.createDynamicsCompressor();
    this.comp.threshold.value = -14; this.comp.ratio.value = 4;
    this.master.connect(this.comp); this.comp.connect(c.destination);
    this.sfxBus = c.createGain(); this.sfxBus.connect(this.master);
    this.musicBus = c.createGain(); this.musicBus.connect(this.master);
    // ruído branco reutilizável
    const len = c.sampleRate * 2;
    this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.applyVolumes();
  }

  resume() {
    if (!this.ctx) this.init();
    // 'interrupted' acontece no iOS após ligações, Siri ou troca de saída de áudio
    if (this.ctx && this.ctx.state !== 'running' && this.ctx.state !== 'closed') this.ctx.resume().catch(() => {});
  }
  get running() { return this.ctx && this.ctx.state === 'running'; }

  applyVolumes() {
    if (!this.ctx) return;
    const s = this.settings;
    this.master.gain.value = s.masterVolume;
    this.sfxBus.gain.value = s.sfxVolume;
    this.musicBus.gain.value = s.musicVolume * 0.55;
  }

  // ---------- primitivas ----------
  _tone({ f = 440, f2 = null, dur = 0.15, type = 'square', vol = 0.2, at = 0, attack = 0.005, bus = null, pan = 0, curve = 'exp' }) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + at;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) {
      if (curve === 'exp') o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
      else o.frequency.linearRampToValueAtTime(f2, t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = g;
    if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
    o.connect(g); node.connect(bus || this.sfxBus);
    o.start(t); o.stop(t + dur + 0.05);
  }

  _noise({ dur = 0.3, vol = 0.3, at = 0, filter = 'lowpass', freq = 1200, freq2 = null, q = 1, bus = null, attack = 0.005 }) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + at;
    const s = c.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = c.createBiquadFilter();
    f.type = filter; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (freq2) f.frequency.exponentialRampToValueAtTime(freq2, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(bus || this.sfxBus);
    s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  }

  // ---------- vozes gravadas ----------
  loadVoice(name, url) {
    if (!this.ctx) return;
    this.voices = this.voices || {};
    if (this.voices[name] !== undefined) return;
    this.voices[name] = null;
    fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((ab) => new Promise((ok, fail) => { const p = this.ctx.decodeAudioData(ab, ok, fail); if (p && p.then) p.then(ok, fail); }))
      .then((buf) => { this.voices[name] = buf; })
      .catch(() => { delete this.voices[name]; });
  }

  playVoice(name, { volume = 1, pan = 0 } = {}) {
    const buf = this.voices && this.voices[name];
    if (!buf || !this.ctx || !this.enabled) return false;
    const now = this.ctx.currentTime;
    if (this._voiceEnd && now < this._voiceEnd) return false; // não sobrepõe falas
    const s = this.ctx.createBufferSource(); s.buffer = buf;
    const g = this.ctx.createGain(); g.gain.value = 1.6 * volume;
    let node = g;
    if (pan && this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
    s.connect(g); node.connect(this.sfxBus);
    s.start(now);
    this._voiceEnd = now + buf.duration + 1;
    return true;
  }

  // ---------- efeitos ----------
  sfx(name, opt = {}) {
    if (!this.ctx || !this.enabled) return;
    const v = opt.volume ?? 1;
    switch (name) {
      case 'menuMove': this._tone({ f: 660, dur: 0.05, type: 'square', vol: 0.06 * v }); break;
      case 'menuSelect': this._tone({ f: 523, dur: 0.07, type: 'square', vol: 0.08 * v }); this._tone({ f: 784, dur: 0.12, type: 'square', vol: 0.08 * v, at: 0.06 }); break;
      case 'menuBack': this._tone({ f: 500, f2: 300, dur: 0.12, type: 'square', vol: 0.07 * v }); break;
      case 'count': this._tone({ f: 440, dur: 0.35, type: 'square', vol: 0.15 }); break;
      case 'go': this._tone({ f: 880, dur: 0.7, type: 'square', vol: 0.16 }); this._tone({ f: 1320, dur: 0.7, type: 'triangle', vol: 0.1 }); break;
      case 'roulette': this._tone({ f: 1000 + Math.random() * 600, dur: 0.04, type: 'triangle', vol: 0.06 * v }); break;
      case 'itemGet': [0, 4, 7, 12].forEach((n, i) => this._tone({ f: NOTE(76 + n), dur: 0.1, type: 'triangle', vol: 0.12 * v, at: i * 0.05 })); break;
      case 'missile':
        this._noise({ dur: 0.6, vol: 0.25 * v, filter: 'bandpass', freq: 600, freq2: 2400, q: 2 });
        this._tone({ f: 200, f2: 900, dur: 0.5, type: 'sawtooth', vol: 0.06 * v });
        break;
      case 'explosion':
        this._noise({ dur: 0.9, vol: 0.55 * v, filter: 'lowpass', freq: 2200, freq2: 90 });
        this._tone({ f: 120, f2: 35, dur: 0.6, type: 'sine', vol: 0.5 * v });
        break;
      case 'throw': this._tone({ f: 300, f2: 700, dur: 0.15, type: 'triangle', vol: 0.12 * v }); this._noise({ dur: 0.15, vol: 0.08 * v, filter: 'highpass', freq: 2000 }); break;
      case 'drop': this._tone({ f: 500, f2: 180, dur: 0.18, type: 'square', vol: 0.09 * v }); break;
      case 'spin':
        for (let i = 0; i < 6; i++) this._tone({ f: 900 - i * 90, dur: 0.07, type: 'square', vol: 0.07 * v, at: i * 0.07 });
        this._noise({ dur: 0.5, vol: 0.15 * v, filter: 'bandpass', freq: 1500, freq2: 400 });
        break;
      case 'shield': this._tone({ f: 300, f2: 1200, dur: 0.4, type: 'sine', vol: 0.18 * v }); this._tone({ f: 600, f2: 1800, dur: 0.4, type: 'triangle', vol: 0.06 * v, at: 0.05 }); break;
      case 'shieldPop': this._noise({ dur: 0.25, vol: 0.25 * v, filter: 'highpass', freq: 1500 }); this._tone({ f: 1400, f2: 300, dur: 0.25, type: 'sine', vol: 0.15 * v }); break;
      case 'boost':
        this._noise({ dur: 0.7, vol: 0.28 * v, filter: 'bandpass', freq: 400, freq2: 3000, q: 1.5 });
        this._tone({ f: 220, f2: 660, dur: 0.4, type: 'sawtooth', vol: 0.06 * v });
        break;
      case 'miniTurbo': this._noise({ dur: 0.4, vol: 0.18 * v, filter: 'bandpass', freq: 800, freq2: 2500, q: 2 }); break;
      case 'super':
        [0, 4, 7, 11, 14, 19].forEach((n, i) => this._tone({ f: NOTE(72 + n), dur: 0.15, type: 'square', vol: 0.08 * v, at: i * 0.045 }));
        this._noise({ dur: 1.0, vol: 0.25 * v, filter: 'bandpass', freq: 500, freq2: 4000 });
        break;
      case 'mineArm': this._tone({ f: 1200, dur: 0.06, type: 'square', vol: 0.07 * v }); this._tone({ f: 1600, dur: 0.06, type: 'square', vol: 0.07 * v, at: 0.1 }); break;
      case 'horn': {
        const H = HORNS[opt.char];
        if (!H) {
          this._tone({ f: 392, dur: 0.38, type: 'square', vol: 0.14 * v, attack: 0.01 });
          this._tone({ f: 494, dur: 0.38, type: 'square', vol: 0.12 * v, attack: 0.01 });
          this._tone({ f: 196, dur: 0.38, type: 'sawtooth', vol: 0.05 * v, attack: 0.01 });
          break;
        }
        let at = 0;
        for (const [n, d] of H.notes) {
          for (const c of H.chord) this._tone({ f: NOTE(n + c), f2: H.glide ? NOTE(n + c) * H.glide : null, dur: d, type: H.type, vol: H.vol * v, attack: 0.01, at, pan: opt.pan || 0 });
          at += d + 0.02;
        }
        break;
      }
      case 'bump': this._noise({ dur: 0.05, vol: 0.18 * v, filter: 'highpass', freq: 2500 }); this._tone({ f: 120 + Math.random() * 50, f2: 60, dur: 0.18, type: 'sine', vol: 0.4 * v }); this._noise({ dur: 0.12, vol: 0.2 * v, filter: 'lowpass', freq: 900 }); break;
      case 'wall': this._tone({ f: 110, f2: 50, dur: 0.2, type: 'triangle', vol: 0.35 * v }); this._noise({ dur: 0.18, vol: 0.25 * v, filter: 'lowpass', freq: 600 }); break;
      case 'land': this._noise({ dur: 0.18, vol: 0.2 * v, filter: 'lowpass', freq: 500 }); this._tone({ f: 90, f2: 50, dur: 0.15, type: 'sine', vol: 0.3 * v }); break;
      case 'hop': this._tone({ f: 300, f2: 520, dur: 0.08, type: 'triangle', vol: 0.06 * v }); break;
      case 'sparkTier': this._tone({ f: opt.f || 1200, dur: 0.1, type: 'triangle', vol: 0.06 * v }); break;
      case 'skid': this._noise({ dur: 0.22, vol: 0.06 * v, filter: 'bandpass', freq: 2200 + Math.random() * 800, freq2: 1600, q: 4 }); break;
      case 'splash': this._noise({ dur: 0.8, vol: 0.35 * v, filter: 'lowpass', freq: 3000, freq2: 300 }); this._tone({ f: 300, f2: 80, dur: 0.4, type: 'sine', vol: 0.2 * v }); break;
      case 'lava': this._noise({ dur: 1.0, vol: 0.4 * v, filter: 'lowpass', freq: 1200, freq2: 100 }); this._tone({ f: 80, f2: 40, dur: 0.8, type: 'sawtooth', vol: 0.15 * v }); break;
      case 'geyser': this._noise({ dur: 1.4, vol: 0.25 * v, filter: 'bandpass', freq: 300, freq2: 1500, q: 0.8, attack: 0.2 }); break;
      case 'lap': [0, 7, 12].forEach((n, i) => this._tone({ f: NOTE(72 + n), dur: 0.14, type: 'square', vol: 0.1, at: i * 0.1 })); break;
      case 'finalLap': [0, 4, 7, 12, 16].forEach((n, i) => this._tone({ f: NOTE(67 + n), dur: 0.16, type: 'square', vol: 0.11, at: i * 0.09 })); break;
      case 'finish':
        [0, 4, 7, 12, 7, 12, 16, 19].forEach((n, i) => this._tone({ f: NOTE(72 + n), dur: 0.2, type: 'square', vol: 0.11, at: i * 0.12 }));
        this._tone({ f: NOTE(48), dur: 1.2, type: 'triangle', vol: 0.15, at: 0.9 });
        break;
      case 'wrongWay': this._tone({ f: 300, dur: 0.15, type: 'square', vol: 0.08 }); this._tone({ f: 250, dur: 0.2, type: 'square', vol: 0.08, at: 0.17 }); break;
      case 'respawn': this._tone({ f: 400, f2: 900, dur: 0.4, type: 'sine', vol: 0.12 }); break;
      case 'stall': this._tone({ f: 90, f2: 40, dur: 0.5, type: 'sawtooth', vol: 0.15 }); break;
      default: break;
    }
  }

  // ---------- motor ----------
  // Cada carroceria tem um "motor" com timbre próprio. Há troca de marchas simulada, estouros no escape,
  // assobio do turbo, chiado de pneu no drift, ronco de terra fora da pista e jato no turbo.
  createEngine(isPlayer = false) {
    if (!this.ctx) return null;
    const c = this.ctx;
    const loopNoise = () => { const n = c.createBufferSource(); n.buffer = this.noiseBuf; n.loop = true; n.start(0, Math.random() * 1.5); return n; };
    const o1 = c.createOscillator();
    const o2 = c.createOscillator();
    const lfo = c.createOscillator();
    const lfoG = c.createGain();
    lfo.connect(lfoG); lfoG.connect(o1.frequency); lfoG.connect(o2.frequency);
    const f = c.createBiquadFilter(); f.type = 'lowpass';
    const g = c.createGain(); g.gain.value = 0;
    o1.connect(f); o2.connect(f); f.connect(g);
    // assobio (turbo / motor elétrico)
    const whine = c.createOscillator(); whine.type = 'sine';
    const whineG = c.createGain(); whineG.gain.value = 0;
    whine.connect(whineG);
    // ruído: jato/escape, pneu cantando e terra
    const hissF = c.createBiquadFilter(); hissF.type = 'bandpass'; hissF.Q.value = 0.8;
    const hissG = c.createGain(); hissG.gain.value = 0;
    const sqF = c.createBiquadFilter(); sqF.type = 'bandpass'; sqF.Q.value = 9; sqF.frequency.value = 2400;
    const sqG = c.createGain(); sqG.gain.value = 0;
    const dirtF = c.createBiquadFilter(); dirtF.type = 'lowpass'; dirtF.frequency.value = 260;
    const dirtG = c.createGain(); dirtG.gain.value = 0;
    // o chiado do pneu "tremula" um pouco
    const sqLfo = c.createOscillator(); sqLfo.frequency.value = 13;
    const sqLfoG = c.createGain(); sqLfoG.gain.value = 160;
    sqLfo.connect(sqLfoG); sqLfoG.connect(sqF.frequency);
    loopNoise().connect(hissF); hissF.connect(hissG);
    loopNoise().connect(sqF); sqF.connect(sqG);
    loopNoise().connect(dirtF); dirtF.connect(dirtG);
    const mix = c.createGain();
    for (const n of [g, whineG, hissG, sqG, dirtG]) n.connect(mix);
    let out = mix;
    let pan = null;
    if (c.createStereoPanner) { pan = c.createStereoPanner(); mix.connect(pan); out = pan; }
    out.connect(this.sfxBus);
    for (const o of [o1, o2, lfo, whine, sqLfo]) o.start();
    const eng = { o1, o2, lfo, lfoG, f, g, whine, whineG, hissF, hissG, sqF, sqG, dirtG, mix, pan, isPlayer, stopped: false,
      profile: null, gear: 0, rpm: 0, lastThrottle: 0, popT: 0, shiftT: 0 };
    this._setProfile(eng, 'faisca');
    this.engines.push(eng);
    return eng;
  }

  _setProfile(eng, id) {
    const P = ENGINE_PROFILES[id] || ENGINE_PROFILES.faisca;
    if (eng.profile === P) return;
    eng.profile = P;
    eng.o1.type = P.w1; eng.o2.type = P.w2;
    eng.f.Q.value = P.q;
    eng.lfoG.gain.value = P.lope;
  }

  // st: { profile, drift (0..1), tier (0..3), offroad, air, character }
  updateEngine(eng, speedNorm, throttle, boost, volume = 1, pan = 0, st = {}) {
    if (!eng || !this.ctx || eng.stopped) return;
    const t = this.ctx.currentTime;
    if (st.profile) this._setProfile(eng, st.profile);
    const P = eng.profile;
    // marchas: a rotação sobe dentro de cada marcha e cai na troca
    const sp = Math.max(0, speedNorm);
    const pos = Math.min(P.gears - 0.001, (sp / 1.08) * P.gears);
    const gear = Math.floor(pos);
    const inGear = pos - gear;
    let rpm = gear === 0 ? 0.12 + inGear * 0.88 : 0.38 + inGear * 0.62;
    if (st.air) rpm = Math.min(1, rpm + 0.25 * throttle); // no ar o motor "solta"
    if (gear > eng.gear && volume > 0.05) {
      eng.shiftT = 0.09;
      if (P.pops && Math.random() < P.pops) this._pop(eng, volume, 1 + Math.floor(Math.random() * 2));
    }
    eng.gear = gear;
    if (eng.shiftT > 0) { eng.shiftT -= 1 / 60; rpm *= 0.82; }
    // estouros no escape ao tirar o pé em alta rotação
    eng.popT -= 1 / 60;
    if (eng.lastThrottle > 0.6 && throttle < 0.2 && rpm > 0.55 && P.pops && eng.popT <= 0 && volume > 0.05) {
      this._pop(eng, volume, 2 + Math.floor(Math.random() * 3)); eng.popT = 0.8;
    }
    eng.lastThrottle = throttle;
    eng.rpm += (rpm - eng.rpm) * 0.35;
    const r = eng.rpm;
    const base = P.base * (1 + gear * P.gearRise) + r * P.range + throttle * P.range * 0.12 + (boost ? P.range * 0.25 : 0);
    eng.o1.frequency.setTargetAtTime(base, t, 0.03);
    eng.o2.frequency.setTargetAtTime(base * P.ratio, t, 0.03);
    eng.lfo.frequency.setTargetAtTime(P.lopeRate + r * P.lopeRate * 1.5, t, 0.08);
    eng.f.frequency.setTargetAtTime(P.cut + r * P.cutRange + throttle * 350 + (boost ? 900 : 0), t, 0.04);
    const load = 0.45 + 0.55 * Math.max(throttle, Math.min(1, sp));
    const vol = (eng.isPlayer ? 0.07 : 0.05) * load * volume * P.vol;
    eng.g.gain.setTargetAtTime(vol, t, 0.06);
    // turbo / motor elétrico
    eng.whine.frequency.setTargetAtTime(P.whineF * (0.5 + r) * (boost ? 1.35 : 1), t, 0.05);
    eng.whineG.gain.setTargetAtTime(P.whine * vol * (0.3 + throttle * 0.7) * (boost ? 1.6 : 1), t, 0.06);
    // jato / ronco do escape (forte no turbo)
    eng.hissF.frequency.setTargetAtTime(P.hissF * (0.7 + r * 0.6) * (boost ? 1.6 : 1), t, 0.06);
    eng.hissG.gain.setTargetAtTime(vol * (P.hiss * (0.3 + throttle) + (boost ? 1.8 : 0)), t, boost ? 0.03 : 0.12);
    // pneu cantando: no drift (mais agudo a cada nível de faísca)
    const drift = st.air ? 0 : (st.drift || 0);
    eng.sqF.frequency.setTargetAtTime(1900 + (st.tier || 0) * 350 + sp * 400, t, 0.08);
    eng.sqG.gain.setTargetAtTime(drift * 0.05 * volume * (eng.isPlayer ? 1 : 0.6), t, drift ? 0.04 : 0.09);
    // terra/grama: ronco grave
    eng.dirtG.gain.setTargetAtTime(st.offroad && !st.air ? Math.min(1, sp * 1.5) * 0.16 * volume : 0, t, 0.08);
    if (eng.pan) eng.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, pan)), t, 0.1);
  }

  // estouros do escape (pá-pá-pá)
  _pop(eng, volume, n) {
    const c = this.ctx;
    for (let i = 0; i < n; i++) {
      const at = i * (0.05 + Math.random() * 0.05);
      const t = c.currentTime + at;
      const s = c.createBufferSource(); s.buffer = this.noiseBuf;
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500 + Math.random() * 700; f.Q.value = 1.2;
      const g = c.createGain();
      const v = (eng.isPlayer ? 0.35 : 0.2) * volume * (0.6 + Math.random() * 0.4);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      s.connect(f); f.connect(g); g.connect(eng.pan || eng.mix);
      s.start(t, Math.random() * 1.5); s.stop(t + 0.1);
    }
  }

  stopEngines() {
    for (const e of this.engines) {
      if (e.stopped) continue;
      e.stopped = true;
      try {
        const t = this.ctx.currentTime;
        e.mix.gain.setTargetAtTime(0, t, 0.05);
        setTimeout(() => { try { e.mix.disconnect(); for (const o of [e.o1, e.o2, e.lfo, e.whine]) o.stop(); } catch { /* */ } }, 400);
      } catch { /* */ }
    }
    this.engines = [];
  }


  // ---------- música ----------
  playMusic(themeName) {
    if (!this.ctx) return;
    if (this.music && this.music.name === themeName) return;
    this.stopMusic();
    const th = THEMES[themeName] || THEMES.menu;
    const bus = this.ctx.createGain();
    bus.gain.value = 0;
    bus.gain.setTargetAtTime(1, this.ctx.currentTime, 0.4);
    bus.connect(this.musicBus);
    const m = { name: themeName, th, bus, step: 0, nextTime: this.ctx.currentTime + 0.1, tempoMul: 1, seed: 7 };
    // padrão de melodia determinístico por tema
    let s = themeName.length * 97;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    m.melody = [];
    for (let bar = 0; bar < 4; bar++) {
      const row = [];
      for (let st = 0; st < 16; st++) {
        const play = rnd() < (st % 4 === 0 ? 0.85 : st % 2 === 0 ? 0.5 : 0.25);
        row.push(play ? Math.floor(rnd() * 5) : -1);
      }
      m.melody.push(row);
    }
    this.music = m;
    m.timer = setInterval(() => this._schedule(), 25);
  }

  setMusicTempo(mul) { if (this.music) this.music.tempoMul = mul; }

  stopMusic() {
    if (!this.music) return;
    clearInterval(this.music.timer);
    const bus = this.music.bus;
    try { bus.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2); } catch { /* */ }
    setTimeout(() => { try { bus.disconnect(); } catch { /* */ } }, 1500);
    this.music = null;
  }

  _schedule() {
    const m = this.music; if (!m) return;
    const c = this.ctx;
    const stepDur = 60 / (m.th.bpm * m.tempoMul) / 4;
    while (m.nextTime < c.currentTime + 0.12) {
      this._playStep(m, m.step, m.nextTime);
      const swing = (m.step % 2 === 0 ? 1 + m.th.swing : 1 - m.th.swing);
      m.nextTime += stepDur * swing;
      m.step++;
    }
  }

  _playStep(m, step, t) {
    const th = m.th;
    const st = step % 16;
    const bar = Math.floor(step / 16) % 4;
    const deg = th.prog[bar];
    const scale = th.scale.length === 7 ? th.scale : MAJOR;
    const chordRoot = th.root + (scale[deg % scale.length] || 0);
    const at = t - this.ctx.currentTime;
    const bus = m.bus;
    // Bateria
    const dr = th.drums;
    const kick = dr === 'rock' ? st % 4 === 0 || st === 10 : dr === 'reggae' ? st === 0 || st === 8 : dr === 'funk' ? st === 0 || st === 7 || st === 10 : st === 0 || st === 8;
    const snare = dr === 'reggae' ? st === 8 : st === 4 || st === 12;
    if (kick) this._tone({ f: 150, f2: 40, dur: 0.18, type: 'sine', vol: 0.45, at, bus });
    if (snare) this._noise({ dur: 0.14, vol: dr === 'soft' ? 0.08 : 0.16, filter: 'highpass', freq: 1500, at, bus });
    if (st % 2 === 0 || dr === 'rock') this._noise({ dur: 0.035, vol: 0.04, filter: 'highpass', freq: 7000, at, bus });
    // Baixo
    const bassPat = dr === 'reggae' ? [0, 3, 6, 10, 12] : dr === 'funk' ? [0, 3, 6, 8, 11, 14] : dr === 'rock' ? [0, 2, 4, 6, 8, 10, 12, 14] : [0, 6, 8, 14];
    if (bassPat.includes(st)) {
      const n = chordRoot - 24 + (st === 6 || st === 14 ? 7 : 0);
      this._tone({ f: NOTE(n), dur: 0.16, type: th.bass, vol: 0.16, at, bus, attack: 0.01 });
    }
    // Acordes (contratempo)
    if ((dr === 'reggae' && (st === 4 || st === 12)) || (dr !== 'reggae' && st === 0)) {
      const third = th.scale.includes(3) ? 3 : 4;
      [0, third, 7].forEach((iv) => this._tone({ f: NOTE(chordRoot + iv), dur: dr === 'reggae' ? 0.12 : 0.5, type: 'triangle', vol: 0.035, at, bus, attack: 0.01 }));
    }
    // Melodia
    const mi = m.melody[bar][st];
    if (mi >= 0) {
      const sc = th.scale;
      const n = th.root + 12 + sc[mi % sc.length] + (mi >= sc.length ? 12 : 0);
      this._tone({ f: NOTE(n), dur: 0.13, type: th.lead, vol: th.lead === 'sawtooth' ? 0.035 : 0.05, at, bus, attack: 0.008 });
    }
  }
}
