// Kart: estado, física arcade e animação visual
import * as THREE from 'three';
import { buildKart } from './kartModel.js';
import { clamp, damp, wrapAngle } from '../util.js';
import { CHECKPOINTS } from '../world/track.js';

const GRAVITY = 32;
export const KART_RADIUS = 1.45;
const DRIFT_TIERS = [0.8, 1.7, 2.7];
const DRIFT_BOOST = [0, 0.7, 1.25, 1.9];
export const TIER_COLORS = [0xffffff, 0x3ea8ff, 0xff9d2e, 0xd65cff];

export class Kart {
  constructor({ id, character, body, stats, isPlayer = false, name }) {
    this.id = id;
    this.character = character;
    this.body = body;
    this.stats = stats;
    this.isPlayer = isPlayer;
    this.name = name || character.name;
    this.model = buildKart(character, body);
    this.object = this.model.root;
    this.speedMul = 1;   // multiplicador de dificuldade / rubber band
    this.input = { throttle: 0, brake: 0, steer: 0, driftHeld: false, driftPressed: false };
    this.q = {};
    this.reset(0, 0, 0);
  }

  reset(x, z, heading) {
    this.x = x; this.z = z; this.y = 0; this.vy = 0;
    this.heading = heading;
    this.speed = 0; this.lateral = 0; this.extX = 0; this.extZ = 0;
    this.grounded = true;
    this.steerSmooth = 0;
    this.drifting = false; this.driftDir = 0; this.driftCharge = 0; this.driftTier = 0; this.driftVisual = 0;
    this.boostT = 0; this.hyperT = 0; this.shieldT = 0; this.spinT = 0; this.spinAngle = 0; this.invulnT = 0;
    this.launchT = 0; this.tumble = 0;
    this.trick = false; this.trickSpin = 0; this.airFromRamp = false;
    this.respawnT = 0; this.falling = false;
    this.item = null; this.itemCount = 0; this.rouletteT = 0; this.rouletteItem = null;
    // corrida
    this.lap = 0; this.lastCp = CHECKPOINTS - 1; this.t = 0.99; this.prevT = 0.99;
    this.progress = 0; this.finished = false; this.finishTime = 0; this.place = 1;
    this.lapStart = 0; this.lapTimes = []; this.bestLap = Infinity;
    this.wrongWayT = 0; this.stuckT = 0;
    this.events = [];
    this.counters = {};
    this.wheelSpin = 0;
    this.hitCount = 0;
  }

  get fx() { return Math.sin(this.heading); }
  get fz() { return Math.cos(this.heading); }
  get boosting() { return this.boostT > 0 || this.hyperT > 0; }

  emit(type, data = {}) {
    this.events.push({ type, ...data });
    this.counters[type] = (this.counters[type] || 0) + 1;
  }

  giveBoost(sec, kind = 'boost') {
    this.boostT = Math.max(this.boostT, sec);
    this.speed = Math.max(this.speed, this.stats.maxSpeed * this.speedMul * 1.05);
    this.emit('boost', { kind });
  }

  // Atingido por item / perigo. Retorna 'blocked', 'ignored' ou 'hit'
  hit(kind) {
    if (this.respawnT > 0 || this.finished && !this.isPlayer) return 'ignored';
    if (this.hyperT > 0) return 'ignored';
    if (this.invulnT > 0) return 'ignored';
    if (this.shieldT > 0) { this.shieldT = 0; this.invulnT = 0.6; this.emit('shieldPop'); return 'blocked'; }
    this.drifting = false; this.driftCharge = 0; this.driftTier = 0;
    this.boostT = 0;
    this.hitCount++;
    if (kind === 'launch') {
      this.vy = 11; this.grounded = false; this.spinT = 1.7; this.launchT = 1.7;
      this.speed *= 0.15; this.invulnT = 2.4;
    } else {
      this.spinT = 1.15; this.speed *= 0.35; this.invulnT = 1.9;
    }
    this.emit('hit', { kind });
    return 'hit';
  }

  // ---------------- física (passo fixo) ----------------
  step(dt, track, obstacles, raceRunning) {
    const st = this.stats;
    const inp = this.input;
    // timers
    if (this.boostT > 0) this.boostT -= dt;
    if (this.hyperT > 0) this.hyperT -= dt;
    if (this.shieldT > 0) this.shieldT -= dt;
    if (this.invulnT > 0) this.invulnT -= dt;
    if (this.launchT > 0) this.launchT -= dt;
    if (this.spinT > 0) { this.spinT -= dt; this.spinAngle += dt * (this.launchT > 0 ? 9 : 13) * Math.min(1, this.spinT + 0.3); }
    else this.spinAngle = damp(this.spinAngle, Math.round(this.spinAngle / (Math.PI * 2)) * Math.PI * 2, 8, dt);

    if (this.respawnT > 0) {
      this.respawnT -= dt;
      if (this.respawnT <= 0.8 && this.falling) this._doRespawn(track);
      if (this.respawnT <= 0) { this.respawnT = 0; }
      if (!this.falling) {
        // descendo até o chão após reaparecer
        this.vy -= GRAVITY * 0.4 * dt; this.y = Math.max(0, this.y + this.vy * dt);
        if (this.y <= 0) { this.y = 0; this.vy = 0; this.grounded = true; }
      }
      return;
    }

    const c = track.contact(this.x, this.z, this.q, this.q.index ?? -1);
    let surfMul = 1;
    if (c.surface === 'offroad') surfMul = 0.5 + st.offroad;
    else if (c.surface === 'dirt') surfMul = 0.8 + st.offroad * 0.6;
    surfMul = Math.min(1, surfMul);
    if (this.boostT > 0) surfMul = Math.max(surfMul, 0.95);
    if (this.hyperT > 0) surfMul = 1;
    this.surface = c.surface;

    let top = st.maxSpeed * this.speedMul * surfMul;
    if (this.boostT > 0) top *= 1.3;
    if (this.hyperT > 0) top *= 1.42;

    let throttle = inp.throttle, brake = inp.brake, steer = inp.steer;
    const control = raceRunning && this.spinT <= 0;
    if (!control) { throttle = 0; brake = 0; steer = this.spinT > 0 ? 0 : steer * 0; }
    if (this.finished && this.isPlayer && this.autoDrive) { /* controlado externamente */ }

    // ---- longitudinal
    if (this.grounded) {
      if (this.boostT > 0 || this.hyperT > 0) {
        this.speed = Math.min(top, this.speed + 70 * dt);
      } else if (throttle > 0.05 && this.speed < top) {
        this.speed += st.accel * throttle * dt * (1 - 0.6 * Math.max(0, this.speed) / top) + (this.speed < 0 ? 30 * dt : 0);
        this.speed = Math.min(this.speed, top);
      }
      if (this.speed > top) this.speed = Math.max(top, this.speed - (this.speed - top) * 2.2 * dt - 4 * dt);
      if (brake > 0.05) {
        if (this.speed > 0.5) this.speed -= 42 * brake * dt;
        else this.speed = Math.max(-11, this.speed - 20 * brake * dt);
      }
      if (throttle <= 0.05 && brake <= 0.05 && !this.boosting) {
        const dec = Math.min(Math.abs(this.speed), (this.spinT > 0 ? 30 : 9) * dt);
        this.speed -= Math.sign(this.speed) * dec;
      }
    } else {
      this.speed *= 1 - 0.05 * dt;
    }

    // ---- direção
    this.steerSmooth = damp(this.steerSmooth, steer, 11, dt);
    const sp = Math.abs(this.speed);
    const speedFactor = clamp(sp / 7, 0, 1);
    const hiDamp = 1 - 0.28 * clamp(sp / st.maxSpeed, 0, 1.3);
    let turn;
    if (this.drifting) {
      turn = st.handling * this.driftDir * (0.6 + 0.5 * this.steerSmooth * this.driftDir) * 1.12;
    } else {
      turn = st.handling * this.steerSmooth * speedFactor * hiDamp;
    }
    if (!this.grounded) turn *= 0.45;
    if (this.spinT > 0) turn = 0;
    this.heading = wrapAngle(this.heading - turn * dt * (this.speed < -0.5 ? -1 : 1));

    // ---- drift
    if (inp.driftPressed && this.grounded && control && sp > 3) {
      this.vy = 4.2; this.grounded = false; this.emit('hop');
    }
    if (inp.driftPressed && !this.grounded && this.airFromRamp && !this.trick && control) {
      this.trick = true; this.trickSpin = 0; this.emit('trick');
    }
    if (control && inp.driftHeld && !this.drifting && sp > 13 && Math.abs(steer) > 0.3 && this.y < 1.2) {
      this.drifting = true; this.driftDir = Math.sign(steer); this.driftCharge = 0; this.driftTier = 0;
      this.emit('driftStart');
    }
    if (this.drifting) {
      if (!inp.driftHeld || sp < 9 || !control) {
        if (this.driftTier > 0 && control) { this.giveBoost(DRIFT_BOOST[this.driftTier], 'mini'); this.emit('miniTurbo', { tier: this.driftTier }); }
        this.drifting = false; this.driftCharge = 0; this.driftTier = 0;
      } else if (this.grounded) {
        const tight = Math.max(0, this.steerSmooth * this.driftDir);
        this.driftCharge += dt * (0.8 + 0.8 * tight);
        const tier = this.driftCharge >= DRIFT_TIERS[2] ? 3 : this.driftCharge >= DRIFT_TIERS[1] ? 2 : this.driftCharge >= DRIFT_TIERS[0] ? 1 : 0;
        if (tier > this.driftTier) { this.driftTier = tier; this.emit('driftTier', { tier }); }
      }
    }

    // ---- deslizamento lateral
    const targetLat = this.drifting ? -this.driftDir * sp * 0.17 : 0;
    this.lateral = damp(this.lateral, targetLat, this.drifting ? 4 : 9, dt);

    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    const rx = -fz, rz = fx;
    let vx = fx * this.speed + rx * this.lateral + this.extX;
    let vz = fz * this.speed + rz * this.lateral + this.extZ;
    this.extX = damp(this.extX, 0, 4, dt); this.extZ = damp(this.extZ, 0, 4, dt);
    this.x += vx * dt; this.z += vz * dt;

    // ---- vertical
    const c2 = track.contact(this.x, this.z, this.q, this.q.index);
    const ground = c2.ground;
    this.groundY = ground;
    if (this.grounded) {
      if (ground < this.y - 0.35) {
        this.grounded = false;
        this.airFromRamp = this.vy > 4;
      } else {
        this.vy = clamp((ground - this.y) / dt, -5, 14);
        this.y = ground;
      }
    }
    if (!this.grounded) {
      this.vy -= GRAVITY * dt;
      this.y += this.vy * dt;
      if (this.trick) this.trickSpin = Math.min(Math.PI * 2, this.trickSpin + dt * 14);
      if (this.y <= ground && this.vy <= 0) {
        const impact = -this.vy;
        this.y = ground; this.vy = 0; this.grounded = true;
        if (this.trick) { this.giveBoost(0.8, 'trick'); this.emit('trickBoost'); }
        this.trick = false; this.trickSpin = 0; this.airFromRamp = false;
        if (impact > 7) this.emit('land', { impact });
      }
    }
    // queda em água/lava
    if (this.y < -2.5 && c2.hazard) {
      this.emit('fall', { hazard: c2.hazard });
      this.falling = true; this.respawnT = 1.8; this.drifting = false; this.speed = 0;
      return;
    }
    if (this.y < -8) { this.falling = true; this.respawnT = 1.6; this.speed = 0; return; }

    // ---- muros
    if (c2.wallExcess > 0) {
      const nx = c2.wallNx, nz = c2.wallNz;
      this.x += nx * c2.wallExcess; this.z += nz * c2.wallExcess;
      vx = fx * this.speed + rx * this.lateral; vz = fz * this.speed + rz * this.lateral;
      const into = -(vx * nx + vz * nz);
      if (into > 0) {
        const impact = clamp(into / Math.max(4, Math.abs(this.speed)), 0, 1);
        this.speed *= 1 - 0.6 * impact;
        this.lateral *= 0.3;
        this.extX += nx * into * 0.5; this.extZ += nz * into * 0.5;
        // alinha com o muro
        const tx = -nz, tz = nx;
        const dot = fx * tx + fz * tz;
        const target = Math.atan2(dot >= 0 ? tx : -tx, dot >= 0 ? tz : -tz);
        this.heading = wrapAngle(this.heading + wrapAngle(target - this.heading) * 0.3 * impact);
        if (into > 6) this.emit('wall', { impact: into });
        if (impact > 0.55) { this.drifting = false; this.driftCharge = 0; this.driftTier = 0; }
      }
    }

    // ---- obstáculos estáticos
    for (const o of obstacles) {
      const dx = this.x - o.x, dz = this.z - o.z;
      const min = o.r + KART_RADIUS;
      const d2 = dx * dx + dz * dz;
      if (d2 < min * min && Math.abs(this.y) < 3) {
        const d = Math.sqrt(d2) || 0.01;
        const nx = dx / d, nz = dz / d;
        this.x = o.x + nx * min; this.z = o.z + nz * min;
        const into = -(fx * this.speed * nx + fz * this.speed * nz);
        if (into > 0) {
          if (this.hyperT > 0) { this.extX += nx * 6; this.extZ += nz * 6; }
          else {
            this.speed *= into > 12 ? 0.25 : 0.6;
            this.extX += nx * Math.min(14, into * 0.6); this.extZ += nz * Math.min(14, into * 0.6);
            this.drifting = false;
            if (into > 5) this.emit('bump', { impact: into, obstacle: true });
          }
        }
      }
    }

    // ---- pad de turbo
    if (c2.boostPad && this.grounded && this.boostT < 0.7 && this.respawnT <= 0) this.giveBoost(1.1, 'pad');

    this._updateRaceProgress(track, c2, dt);
  }

  _updateRaceProgress(track, c, dt = 1 / 120) {
    const t = c.t;
    const prev = this.t;
    this.prevT = prev;
    this.t = t;
    // Checkpoints em ordem: só avançam 1..6 por vez (atalhos pulam alguns).
    // Logo, chegar aos últimos checkpoints exige ter percorrido a volta.
    const cp = c.cp;
    if (prev > 0.85 && t < 0.15) {
      if (this.lap === 0 || this.lastCp >= CHECKPOINTS - 6) {
        this.lap++;
        this.lastCp = 0;
        this.emit('lap', { lap: this.lap });
      }
    } else if (prev < 0.15 && t > 0.85 && this.lap > 0) {
      // atravessou a linha de ré: desfaz a volta
      this.lap--;
      this.lastCp = CHECKPOINTS - 1;
    } else {
      // (só depois da verificação da linha) avança checkpoints em ordem
      const ahead = (cp - this.lastCp + CHECKPOINTS) % CHECKPOINTS;
      if (ahead >= 1 && ahead <= 6) this.lastCp = cp;
    }
    this.progress = this.lap + t;
    // contramão
    const dot = Math.sin(this.heading) * c.tangentX + Math.cos(this.heading) * c.tangentZ;
    if (dot < -0.4 && Math.abs(this.speed) > 6) this.wrongWayT += dt; else this.wrongWayT = Math.max(0, this.wrongWayT - dt * 2);
  }

  startFallRespawn() { this.falling = true; this.respawnT = 1.6; this.speed = 0; }

  _doRespawn(track) {
    this.falling = false;
    // volta para a linha central um pouco atrás
    const t = this.t - 8 / track.length;
    const f = track.frameAt(t);
    this.x = f.x; this.z = f.z; this.heading = f.heading;
    this.y = 4; this.vy = 0; this.grounded = false;
    this.speed = 0; this.lateral = 0; this.extX = 0; this.extZ = 0;
    this.invulnT = 2.0; this.spinT = 0;
    this.q.index = f.index;
    this.emit('respawn');
  }

  // ---------------- visual (por frame) ----------------
  updateVisual(dt, fxSys, time) {
    const m = this.model;
    const o = this.object;
    const hidden = this.respawnT > 0 && this.falling && this.respawnT < 1.2;
    o.visible = !hidden;
    if (this.invulnT > 0 && !this.falling && this.respawnT <= 0 && this.spinT <= 0) o.visible = Math.floor(time * 16) % 2 === 0 || this.invulnT < 0.2;
    o.position.set(this.x, this.y, this.z);
    this.driftVisual = damp(this.driftVisual, this.drifting ? this.driftDir * 0.42 : 0, 8, dt);
    o.rotation.y = this.heading - this.driftVisual + this.spinAngle;
    // inclinações
    const ch = m.chassis;
    const pitch = this.grounded ? 0 : clamp(-this.vy * 0.025, -0.35, 0.35);
    ch.rotation.x = damp(ch.rotation.x, pitch + (this.trick ? -this.trickSpin * 0 : 0), 10, dt);
    ch.rotation.z = damp(ch.rotation.z, -this.steerSmooth * 0.06 * clamp(this.speed / 20, 0, 1) + (this.drifting ? -this.driftDir * 0.08 : 0), 8, dt);
    ch.position.y = this.grounded ? Math.sin(time * 30 + this.id) * 0.02 * clamp(Math.abs(this.speed) / 30, 0, 1) : 0;
    if (this.trick) { ch.rotation.z = this.trickSpin; }
    if (this.launchT > 0) { ch.rotation.x = this.launchT * 6; }
    // rodas
    this.wheelSpin += (this.speed / m.wheelRadius) * dt;
    for (const w of m.wheels) w.rotation.x = this.wheelSpin;
    for (const p of m.steerPivots) p.rotation.y = -this.steerSmooth * 0.45;
    if (m.head) m.head.rotation.y = damp(m.head.rotation.y, -this.steerSmooth * 0.35, 8, dt);
    // sombra simples
    if (m.blob && this.blobShadow) {
      const gy = this.groundY ?? 0;
      const h = this.y - gy;
      m.blob.visible = gy > -5 && h < 14;
      m.blob.position.y = 0.06 - h;
      const sc = Math.max(0.4, 1 - h * 0.06);
      m.blob.scale.x = m.blob.userData.sx * sc; m.blob.scale.z = m.blob.userData.sz * sc;
    }
    // escudo
    m.shield.visible = this.shieldT > 0;
    if (m.shield.visible) { m.shield.rotation.y += dt * 2; m.shield.scale.setScalar(1 + Math.sin(time * 6) * 0.03); }

    if (!fxSys || hidden) return;
    // efeitos
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    const tmp = this._tmpV || (this._tmpV = new THREE.Vector3());
    if (this.drifting && this.grounded) {
      const col = TIER_COLORS[this.driftTier];
      for (const rw of m.rearWheels) {
        tmp.copy(rw).applyMatrix4(o.matrixWorld);
        fxSys.sparks(tmp.x, tmp.y + 0.2, tmp.z, col, this.driftTier > 0 ? 2 : 1, 5);
        if (Math.random() < 0.3) fxSys.dust(tmp.x, tmp.y, tmp.z, 0xdddddd, 1, 0.8);
      }
    }
    if (this.boosting) {
      for (const e of m.exhaust) {
        tmp.copy(e).applyMatrix4(o.matrixWorld);
        const hyper = this.hyperT > 0;
        fxSys.glow.emit({ x: tmp.x, y: tmp.y, z: tmp.z, vx: -fx * 8 + (Math.random() - 0.5) * 2, vy: Math.random() * 1.5, vz: -fz * 8 + (Math.random() - 0.5) * 2, life: 0.22, size: 1.5, size1: 0.3, color: hyper ? 0x7fffd4 : 0xfff0a0, color1: hyper ? 0x8a5cff : 0xff4500, alpha: 1, alpha1: 0 });
      }
    } else if (Math.abs(this.speed) > 2 && Math.random() < 0.15) {
      const e = m.exhaust[0]; tmp.copy(e).applyMatrix4(o.matrixWorld);
      fxSys.dust(tmp.x, tmp.y, tmp.z, 0x888888, 1, 0.4);
    }
    if (this.grounded && (this.surface === 'offroad' || this.surface === 'dirt') && Math.abs(this.speed) > 8) {
      const col = this._dustColor || 0xc8b28a;
      for (const rw of m.rearWheels) { tmp.copy(rw).applyMatrix4(o.matrixWorld); if (Math.random() < 0.6) fxSys.dust(tmp.x, tmp.y, tmp.z, col, 1, 1); }
    }
    if (this.spinT > 0 && Math.random() < 0.4) fxSys.sparks(this.x, this.y + 1.5, this.z, 0xffff66, 1, 3);
  }
}
