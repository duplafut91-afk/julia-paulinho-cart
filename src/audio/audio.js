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
      case 'horn':
        this._tone({ f: 392, dur: 0.38, type: 'square', vol: 0.14 * v, attack: 0.01 });
        this._tone({ f: 494, dur: 0.38, type: 'square', vol: 0.12 * v, attack: 0.01 });
        this._tone({ f: 196, dur: 0.38, type: 'sawtooth', vol: 0.05 * v, attack: 0.01 });
        break;
      case 'bump': this._tone({ f: 140, f2: 60, dur: 0.18, type: 'sine', vol: 0.4 * v }); this._noise({ dur: 0.12, vol: 0.2 * v, filter: 'lowpass', freq: 900 }); break;
      case 'wall': this._tone({ f: 110, f2: 50, dur: 0.2, type: 'triangle', vol: 0.35 * v }); this._noise({ dur: 0.18, vol: 0.25 * v, filter: 'lowpass', freq: 600 }); break;
      case 'land': this._noise({ dur: 0.18, vol: 0.2 * v, filter: 'lowpass', freq: 500 }); this._tone({ f: 90, f2: 50, dur: 0.15, type: 'sine', vol: 0.3 * v }); break;
      case 'hop': this._tone({ f: 300, f2: 520, dur: 0.08, type: 'triangle', vol: 0.06 * v }); break;
      case 'sparkTier': this._tone({ f: opt.f || 1200, dur: 0.1, type: 'triangle', vol: 0.06 * v }); break;
      case 'skid': this._noise({ dur: 0.2, vol: 0.05 * v, filter: 'bandpass', freq: 2500, q: 3 }); break;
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
  createEngine(isPlayer = false) {
    if (!this.ctx) return null;
    const c = this.ctx;
    const o1 = c.createOscillator(); o1.type = 'sawtooth';
    const o2 = c.createOscillator(); o2.type = 'square';
    const lfo = c.createOscillator(); lfo.frequency.value = 18;
    const lfoG = c.createGain(); lfoG.gain.value = 4;
    lfo.connect(lfoG); lfoG.connect(o1.frequency); lfoG.connect(o2.frequency);
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600; f.Q.value = 3;
    const g = c.createGain(); g.gain.value = 0;
    let out = g;
    let pan = null;
    if (c.createStereoPanner) { pan = c.createStereoPanner(); g.connect(pan); out = pan; }
    o1.connect(f); o2.connect(f); f.connect(g); out.connect(this.sfxBus);
    o1.start(); o2.start(); lfo.start();
    const eng = { o1, o2, lfo, f, g, pan, isPlayer, stopped: false };
    this.engines.push(eng);
    return eng;
  }

  updateEngine(eng, speedNorm, throttle, boost, volume = 1, pan = 0) {
    if (!eng || !this.ctx || eng.stopped) return;
    const t = this.ctx.currentTime;
    const base = 55 + speedNorm * 130 + throttle * 18 + (boost ? 35 : 0);
    eng.o1.frequency.setTargetAtTime(base, t, 0.05);
    eng.o2.frequency.setTargetAtTime(base * 0.5, t, 0.05);
    eng.lfo.frequency.setTargetAtTime(12 + speedNorm * 30, t, 0.1);
    eng.f.frequency.setTargetAtTime(400 + speedNorm * 1600 + throttle * 400 + (boost ? 900 : 0), t, 0.05);
    const vol = (eng.isPlayer ? 0.07 : 0.05) * (0.45 + 0.55 * Math.max(throttle, speedNorm)) * volume;
    eng.g.gain.setTargetAtTime(vol, t, 0.08);
    if (eng.pan) eng.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, pan)), t, 0.1);
  }

  stopEngines() {
    for (const e of this.engines) {
      if (e.stopped) continue;
      e.stopped = true;
      try {
        e.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
        e.o1.stop(this.ctx.currentTime + 0.3); e.o2.stop(this.ctx.currentTime + 0.3); e.lfo.stop(this.ctx.currentTime + 0.3);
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
