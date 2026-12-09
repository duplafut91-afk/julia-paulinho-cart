// Kart: estado, física arcade e animação visual.
//
// Física (passo fixo de 1/120 s):
//  - aceleração progressiva (curva de torque: forte na saída, suave perto da máxima)
//  - desaceleração natural (rolamento + arrasto do ar + freio-motor) e resistência por superfície
//  - direção com resposta gradual e inércia de giro (yaw), mais lenta no gelo
//  - velocidade lateral real: o kart escorrega para fora na curva e os pneus "puxam" de volta conforme
//    a aderência da superfície (asfalto prende, terra/grama/areia menos, gelo quase nada)
//  - drift com 3 níveis de mini-turbo, saltos, aterrissagem, colisões com quique e atrito
// Visual (por quadro): suspensão com mola e amortecedor, inclinação da carroceria, rodas independentes.
import * as THREE from 'three';
import { buildKart } from './kartModel.js';
import { clamp, damp, wrapAngle } from '../util.js';
import { CHECKPOINTS } from '../world/track.js';
import { surf } from '../world/surfaces.js';
import { BALANCE } from '../config.js';

const GRAVITY = 32;
const JUMP_V = 10;          // pulo: ~1,6 m de altura, ~0,6 s no ar
const JUMP_COOLDOWN = 0.7;  // tempo no chão antes de poder pular de novo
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
    this.fxObj = {};
    this.reset(0, 0, 0);
  }

  reset(x, z, heading) {
    this.x = x; this.z = z; this.y = 0; this.vy = 0;
    this.heading = heading;
    this.speed = 0; this.lateral = 0; this.extX = 0; this.extZ = 0;
    this.yawRate = 0; this.longAccel = 0; this.slip = 0; this.wheelslip = 0;
    this.grounded = true; this.airT = 0; this.jumpCool = 0; this.manualJump = false;
    this.steerSmooth = 0;
    this.drifting = false; this.driftDir = 0; this.driftCharge = 0; this.driftTier = 0; this.driftVisual = 0;
    this.boostT = 0; this.boostKind = 'boost'; this.hyperT = 0; this.shieldT = 0; this.spinT = 0; this.spinAngle = 0; this.invulnT = 0;
    this.zapT = 0; this.frozenT = 0; this.forceT = 0; this.speedMultT = 0; this.tornadoT = 0;
    this.ghostT = 0; this.reflectT = 0; this.shrinkT = 0; this.burnT = 0; this.magnetT = 0; this.itemCool = 0;
    this.reserve = null; this.reserveCount = 0;
    this.launchT = 0; this.tumble = 0;
    this.trick = false; this.trickSpin = 0; this.airFromRamp = false;
    this.respawnT = 0; this.falling = false;
    this.item = null; this.itemCount = 0; this.rouletteT = 0; this.rouletteItem = null;
    this.scrapeT = 0; this.surface = 'road';
    // suspensão (visual)
    this.sus = { y: 0, vy: 0, p: 0, vp: 0, r: 0, vr: 0 };
    this.wheelOff = [0, 0, 0, 0];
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
  get protectedBy() { return this.forceT > 0 ? 'force' : this.reflectT > 0 ? 'reflect' : this.shieldT > 0 ? 'shield' : null; }
  // poderes de proteção/estado não se acumulam: ativar um cancela o outro
  clearGuards() { this.forceT = 0; this.ghostT = 0; this.reflectT = 0; this.magnetT = 0; }

  emit(type, data = {}) {
    this.events.push({ type, ...data });
    this.counters[type] = (this.counters[type] || 0) + 1;
  }

  giveBoost(sec, kind = 'boost') {
    this.boostT = Math.max(this.boostT, sec);
    this.boostKind = kind;
    this.speed = Math.max(this.speed, this.stats.maxSpeed * this.speedMul * (kind === 'super' ? 1.15 : 1.05));
    this.emit('boost', { kind });
  }

  // Atingido por item / perigo. Retorna 'blocked', 'ignored' ou 'hit'
  hit(kind) {
    if (this.respawnT > 0 || this.finished && !this.isPlayer) return 'ignored';
    if (this.hyperT > 0) return 'ignored';
    // fantasma atravessa tudo, menos o raio global
    if (this.ghostT > 0 && kind !== 'global') return 'ignored';
    if (this.forceT > 0) { this.emit('forceBlock'); return 'blocked'; }
    // escudo refletor: os projéteis são devolvidos antes (items.js); aqui ele segura o resto
    if (this.reflectT > 0) { if (kind === 'global') this.reflectT = 0; this.emit('forceBlock'); return 'blocked'; }
    if (this.invulnT > 0 && kind !== 'global') return 'ignored';
    // a bolha comum não segura o raio global (só o campo de força e o escudo refletor)
    if (this.shieldT > 0 && kind !== 'global') { this.shieldT = 0; this.invulnT = 0.6; this.emit('shieldPop'); return 'blocked'; }
    this.drifting = false; this.driftCharge = 0; this.driftTier = 0;
    this.boostT = 0;
    this.hitCount++;
    if (kind === 'launch') {
      this.vy = 11; this.grounded = false; this.spinT = 1.7; this.launchT = 1.7;
      this.speed *= 0.15; this.invulnT = 2.4;
    } else if (kind === 'tornado') {
      this.vy = 10; this.grounded = false; this.spinT = 1.5; this.tornadoT = 1.5;
      this.speed *= 0.4; this.invulnT = 2.2;
    } else if (kind === 'zap') {
      // choque: perde velocidade e fica mais lento por alguns segundos (sem rodar)
      this.zapT = BALANCE.lightning.slow; this.speed *= BALANCE.lightning.speedKeep;
      this.invulnT = 1.2; this.spinT = 0.25;
    } else if (kind === 'global') {
      // raio global: encolhe, perde velocidade e aderência por alguns segundos (controles seguem funcionando)
      this.shrinkT = BALANCE.globalLightning.time; this.speed *= 0.5; this.spinT = 0.3; this.invulnT = 0.8;
    } else if (kind === 'burn') {
      this.burnT = 1.6; this.speed *= 0.45; this.spinT = 0.55; this.invulnT = 1.4;
    } else if (kind === 'shock') {
      this.spinT = 0.7; this.speed *= 0.55; this.invulnT = 1.2;
    } else if (kind === 'freeze') {
      this.frozenT = BALANCE.freeze.time; this.speed *= 0.75; this.invulnT = BALANCE.freeze.time + 0.4;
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
    if (this.forceT > 0) this.forceT -= dt;
    if (this.invulnT > 0) this.invulnT -= dt;
    if (this.launchT > 0) this.launchT -= dt;
    if (this.tornadoT > 0) this.tornadoT -= dt;
    if (this.zapT > 0) this.zapT -= dt;
    if (this.frozenT > 0) { this.frozenT -= dt; if (this.frozenT <= 0) this.emit('unfreeze'); }
    if (this.speedMultT > 0) this.speedMultT -= dt;
    if (this.ghostT > 0) this.ghostT -= dt;
    if (this.reflectT > 0) this.reflectT -= dt;
    if (this.shrinkT > 0) this.shrinkT -= dt;
    if (this.burnT > 0) this.burnT -= dt;
    if (this.magnetT > 0) this.magnetT -= dt;
    if (this.itemCool > 0) this.itemCool -= dt;
    if (this.scrapeT > 0) this.scrapeT -= dt;
    if (this.spinT > 0) { this.spinT -= dt; this.spinAngle += dt * (this.launchT > 0 || this.tornadoT > 0 ? 9 : 13) * Math.min(1, this.spinT + 0.3) * (this.zapT > 0 && this.launchT <= 0 ? 0.25 : 1); }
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
    const S = surf(c.surface);
    this.surface = c.surface;
    this.surfDef = S;

    // ---- velocidade máxima conforme superfície e efeitos
    let topMul = S.top;
    if (S.offroadAffected) topMul = 1 - (1 - S.top) * (1 - Math.min(0.75, st.offroad * 1.6));
    if (this.boostT > 0) topMul = Math.max(topMul, 0.95);
    if (this.hyperT > 0) topMul = 1;
    let top = st.maxSpeed * this.speedMul * topMul;
    if (this.boostT > 0) top *= this.boostKind === 'super' ? BALANCE.superTurbo.topMul : 1.3;
    if (this.hyperT > 0) top *= 1.42;
    if (this.speedMultT > 0) top *= BALANCE.speedMult.topMul;
    if (this.zapT > 0) top *= 0.62;
    if (this.frozenT > 0) top *= BALANCE.freeze.topMul;
    if (this.shrinkT > 0) top *= BALANCE.globalLightning.topMul;
    if (this.burnT > 0) top *= 0.8;
    this.top = top;

    let throttle = inp.throttle, brake = inp.brake, steer = inp.steer;
    const control = raceRunning && this.spinT <= 0;
    if (!control) { throttle = 0; brake = 0; steer = 0; }

    // ---- longitudinal
    const prevSpeed = this.speed;
    this.wheelslip = 0;
    if (this.grounded) {
      if (this.boostT > 0 || this.hyperT > 0) {
        this.speed = Math.min(top, this.speed + (this.boostKind === 'super' ? 110 : 75) * dt);
      } else if (throttle > 0.05 && this.speed < top) {
        // curva de torque: forte na arrancada, diminui perto da máxima
        const f = Math.max(0, this.speed) / top;
        const curve = f < 0.12 ? 1.25 : 1 - 0.62 * Math.pow(f, 1.5);
        let a = st.accel * S.accel * curve * throttle * (this.speedMultT > 0 ? BALANCE.speedMult.accelMul : 1);
        if (this.speed < 0) a += 30;
        this.speed = Math.min(this.speed + a * dt, top);
        // no gelo (pouca tração) a roda patina: o motor sobe de giro e a roda gira mais que o kart
        if (S.accel < 0.8) this.wheelslip = throttle * (1 - f) * (1 - S.accel);
      }
      if (this.speed > top) this.speed = Math.max(top, this.speed - (this.speed - top) * 2.2 * dt - 4 * dt);
      if (brake > 0.05) {
        if (this.speed > 0.5) this.speed -= 40 * brake * dt * (0.6 + 0.4 * Math.min(1, S.grip / 10));
        else this.speed = Math.max(-11, this.speed - 20 * brake * dt);
      }
      if (throttle <= 0.05 && brake <= 0.05 && !this.boosting) {
        // rolamento + arrasto do ar (cresce com v²) + resistência do terreno
        const dec = (this.spinT > 0 ? 30 : 2.6 + 0.0045 * this.speed * this.speed + S.drag * 9) * dt;
        this.speed -= Math.sign(this.speed) * Math.min(Math.abs(this.speed), dec);
      } else if (S.drag > 0 && !this.boosting && this.speed > top * 0.9) {
        this.speed -= S.drag * 2 * dt;
      }
    } else {
      this.speed *= 1 - 0.05 * dt;
    }
    this.longAccel = damp(this.longAccel, (this.speed - prevSpeed) / dt, 10, dt);

    // ---- direção (resposta gradual) e inércia de giro
    const sp = Math.abs(this.speed);
    const sn = clamp(sp / st.maxSpeed, 0, 1.3);
    this.steerSmooth = damp(this.steerSmooth, steer, 13 - 5 * Math.min(1, sn), dt);
    const speedFactor = clamp(sp / 7, 0, 1);
    const hiDamp = 1 - 0.28 * sn;
    const steerMul = S.steer * (this.frozenT > 0 ? BALANCE.freeze.steerMul : 1);
    let targetYaw;
    if (this.drifting) {
      targetYaw = st.handling * this.driftDir * (0.6 + 0.5 * this.steerSmooth * this.driftDir) * 1.12 * Math.max(0.75, steerMul);
    } else {
      targetYaw = st.handling * this.steerSmooth * speedFactor * hiDamp * steerMul;
    }
    if (!this.grounded) targetYaw *= 0.45;
    if (this.spinT > 0) targetYaw = 0;
    if (this.speed < -0.5) targetYaw = -targetYaw;
    const yawResp = this.grounded ? 6 + Math.min(20, S.grip) * 0.9 : 3;
    this.yawRate = damp(this.yawRate, targetYaw, yawResp, dt);
    const d = -this.yawRate * dt;
    this.heading = wrapAngle(this.heading + d);

    // a velocidade "fica para trás" quando o kart gira: vira deslizamento lateral
    {
      const cs = Math.cos(d), sn2 = Math.sin(d);
      const s0 = this.speed, l0 = this.lateral;
      this.speed = s0 * cs - l0 * sn2;
      this.lateral = s0 * sn2 + l0 * cs;
    }

    // ---- pulo (botão A): impulso real; só no chão, com intervalo entre pulos (sem pulo infinito)
    if (this.jumpCool > 0 && this.grounded) this.jumpCool -= dt;
    if (inp.jumpPressed && control) {
      if (this.grounded && this.jumpCool <= 0 && this.frozenT <= 0) {
        // numa rampa o pulo soma com a subida (salto mais alto e longo)
        const onRamp = this.q.onRamp;
        this.vy = JUMP_V + (onRamp ? 3.5 : 0);
        this.grounded = false; this.airT = 0;
        this.airFromRamp = !!onRamp;
        this.manualJump = true;
        this.jumpCool = JUMP_COOLDOWN;
        this.sus.vy += 2.2; // estica a suspensão na saída
        this.emit('jump', { manual: true, big: !!onRamp });
      } else if (!this.grounded && this.airFromRamp && !this.trick) {
        this.trick = true; this.trickSpin = 0; this.emit('trick');
      }
    }
    // ---- drift (botão Y): pequeno quique ao começar
    if (inp.driftPressed && this.grounded && control && sp > 3 && this.frozenT <= 0) {
      this.vy = 3.2; this.grounded = false; this.emit('hop');
    }
    if (inp.driftPressed && !this.grounded && this.airFromRamp && !this.trick && control) {
      this.trick = true; this.trickSpin = 0; this.emit('trick');
    }
    if (control && inp.driftHeld && !this.drifting && sp > 13 && Math.abs(steer) > 0.3 && this.y - (this.groundY || 0) < 1.2 && this.frozenT <= 0) {
      this.drifting = true; this.driftDir = Math.sign(steer); this.driftCharge = 0; this.driftTier = 0;
      this.emit('driftStart');
    }
    if (this.drifting) {
      if (!inp.driftHeld || sp < 9 || !control || this.frozenT > 0) {
        if (this.driftTier > 0 && control) { this.giveBoost(DRIFT_BOOST[this.driftTier], 'mini'); this.emit('miniTurbo', { tier: this.driftTier }); }
        this.drifting = false; this.driftCharge = 0; this.driftTier = 0;
      } else if (this.grounded) {
        const tight = Math.max(0, this.steerSmooth * this.driftDir);
        // no gelo e na terra o drift carrega um pouco mais rápido (recompensa o controle)
        this.driftCharge += dt * (0.8 + 0.8 * tight) * (S.grip < 8 ? 1.15 : 1);
        const tier = this.driftCharge >= DRIFT_TIERS[2] ? 3 : this.driftCharge >= DRIFT_TIERS[1] ? 2 : this.driftCharge >= DRIFT_TIERS[0] ? 1 : 0;
        if (tier > this.driftTier) { this.driftTier = tier; this.emit('driftTier', { tier }); }
      }
    }

    // ---- aderência lateral: os pneus puxam o deslizamento para o alvo (0, ou o ângulo do drift)
    if (this.grounded) {
      const targetLat = this.drifting ? -this.driftDir * sp * 0.12 : 0;
      const grip = (this.drifting ? Math.min(9, S.grip * 0.5 + 2) : S.grip * (this.frozenT > 0 ? 0.5 : 1)) * (this.shrinkT > 0 ? BALANCE.globalLightning.gripMul : 1);
      const before = this.lateral;
      this.lateral = targetLat + (this.lateral - targetLat) * Math.exp(-grip * dt);
      // parte da energia do deslizamento volta para a frente (o pneu redireciona; o resto é "arrasto")
      const lost = before * before - this.lateral * this.lateral;
      if (lost > 0 && this.speed > 0) {
        const keep = this.drifting ? 0.95 : clamp(0.8 + 0.0085 * S.grip, 0.8, 0.97);
        this.speed = Math.sqrt(this.speed * this.speed + keep * lost);
      }
    } else {
      this.lateral *= 1 - 0.4 * dt;
    }
    this.slip = Math.abs(this.lateral) / Math.max(6, sp);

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
        this.airT = 0;
        if (this.airFromRamp) {
          // rampa de salto sobre um vão: garante impulso mínimo (arcade)
          if (this._lastRamp && this._lastRamp.gap) { this.speed = Math.max(this.speed, 31); this.vy = Math.max(this.vy, 8.5); }
          this.emit('jump', { big: !!(this._lastRamp && this._lastRamp.gap) });
        }
      } else {
        this.vy = clamp((ground - this.y) / dt, -5, 14);
        this.y = ground;
      }
    }
    this._lastRamp = c2.onRamp || null;
    if (!this.grounded) {
      this.airT += dt;
      this.vy -= GRAVITY * dt;
      this.y += this.vy * dt;
      if (this.trick) this.trickSpin = Math.min(Math.PI * 2, this.trickSpin + dt * 14);
      if (this.y <= ground && this.vy <= 0) {
        const impact = -this.vy;
        this.y = ground; this.vy = 0; this.grounded = true;
        if (this.trick) { this.giveBoost(0.8, 'trick'); this.emit('trickBoost'); }
        this.trick = false; this.trickSpin = 0; this.airFromRamp = false;
        if (this.manualJump) { this.manualJump = false; this.emit('jumpLand', { impact }); }
        // aterrissar torto custa velocidade
        const mis = Math.abs(this.lateral) / Math.max(5, sp);
        if (mis > 0.35 && this.speed > 0) this.speed *= 0.88;
        this.sus.vy -= Math.min(6, impact * 0.32);
        this.sus.vp += Math.min(2, impact * 0.05);
        if (impact > 7) this.emit('land', { impact });
      }
    }
    // queda em água/lava/vão
    if (this.y < -2.5 && c2.hazard) {
      this.emit('fall', { hazard: c2.hazard });
      this.falling = true; this.respawnT = 1.8; this.drifting = false; this.speed = 0;
      return;
    }
    if (this.y < -8) { this.falling = true; this.respawnT = 1.6; this.speed = 0; return; }

    // ---- muros: quique + atrito ao raspar
    if (c2.wallExcess > 0) {
      const nx = c2.wallNx, nz = c2.wallNz;
      this.x += nx * c2.wallExcess; this.z += nz * c2.wallExcess;
      this._bounce(nx, nz, 0.28, 0.12, true);
    }

    // ---- obstáculos estáticos
    for (const o of obstacles) {
      const dx = this.x - o.x, dz = this.z - o.z;
      const min = o.r + KART_RADIUS;
      const d2 = dx * dx + dz * dz;
      if (d2 < min * min && Math.abs(this.y) < 3) {
        const dd = Math.sqrt(d2) || 0.01;
        const nx = dx / dd, nz = dz / dd;
        this.x = o.x + nx * min; this.z = o.z + nz * min;
        if (this.hyperT > 0) { this.extX += nx * 6; this.extZ += nz * 6; continue; }
        const into = this._bounce(nx, nz, 0.45, 0.2, false);
        if (into > 3) {
          // batida de lado gira o kart
          const side = fx * nz - fz * nx;
          this.yawRate += side * Math.min(3, into * 0.12);
          this.drifting = false;
          if (into > 5) this.emit('bump', { impact: into, obstacle: true });
        }
      }
    }

    // ---- pad de turbo
    if (c2.boostPad && this.grounded && this.boostT < 0.7 && this.respawnT <= 0) this.giveBoost(1.1, 'pad');

    this._updateRaceProgress(track, c2, dt);
  }

  // Reflete a velocidade contra uma normal (muro/obstáculo). Retorna a velocidade de impacto.
  _bounce(nx, nz, restitution, friction, isWall) {
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    const rx = -fz, rz = fx;
    let vx = fx * this.speed + rx * this.lateral, vz = fz * this.speed + rz * this.lateral;
    const vn = vx * nx + vz * nz;
    if (vn >= 0) return 0;
    const into = -vn;
    const sp = Math.hypot(vx, vz);
    const impact = clamp(into / Math.max(4, sp), 0, 1);
    // componente normal: quica; tangencial: perde um pouco (atrito)
    vx += (1 + restitution) * into * nx; vz += (1 + restitution) * into * nz;
    const tfr = 1 - friction - 0.25 * impact;
    const vn2 = vx * nx + vz * nz;
    vx = nx * vn2 + (vx - nx * vn2) * tfr; vz = nz * vn2 + (vz - nz * vn2) * tfr;
    this.speed = vx * fx + vz * fz;
    this.lateral = vx * rx + vz * rz;
    if (isWall) {
      // alinha com o muro
      const tx = -nz, tz = nx;
      const dot = fx * tx + fz * tz;
      const target = Math.atan2(dot >= 0 ? tx : -tx, dot >= 0 ? tz : -tz);
      this.heading = wrapAngle(this.heading + wrapAngle(target - this.heading) * 0.3 * impact);
      if (into > 6) this.emit('wall', { impact: into });
      else if (sp > 10) this.scrapeT = 0.15; // raspando no muro
      if (impact > 0.55) { this.drifting = false; this.driftCharge = 0; this.driftTier = 0; }
    }
    this.sus.vr += (Math.random() - 0.5) * into * 0.05;
    return into;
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
    // volta para a linha central um pouco atrás (nunca dentro do vão de um salto)
    const t = track.safeRespawnT(this.t - 8 / track.length);
    const f = track.frameAt(t);
    this.x = f.x; this.z = f.z; this.heading = f.heading;
    this.y = 4; this.vy = 0; this.grounded = false;
    this.speed = 0; this.lateral = 0; this.extX = 0; this.extZ = 0; this.yawRate = 0;
    this.invulnT = 2.0; this.spinT = 0; this.frozenT = 0; this.zapT = 0; this.burnT = 0;
    this.q.index = f.index;
    // não conta como "passou a linha" se reapareceu antes da largada
    this.t = t; this.prevT = t;
    this.emit('respawn');
  }

  // ---------------- visual (por frame) ----------------
  updateVisual(dt, fxSys, time) {
    const m = this.model;
    const o = this.object;
    const hidden = this.respawnT > 0 && this.falling && this.respawnT < 1.2;
    o.visible = !hidden;
    if (this.invulnT > 0 && !this.falling && this.respawnT <= 0 && this.spinT <= 0 && this.frozenT <= 0) o.visible = Math.floor(time * 16) % 2 === 0 || this.invulnT < 0.2;
    o.position.set(this.x, this.y, this.z);
    this.driftVisual = damp(this.driftVisual, this.drifting ? this.driftDir * 0.42 : 0, 8, dt);
    // (o ângulo de derrapagem aparece naturalmente: o kart aponta para 'heading' e anda na direção da velocidade)
    o.rotation.y = this.heading - this.driftVisual + this.spinAngle;

    // ---- suspensão: mola + amortecedor em altura, arfagem (frente/trás) e rolagem (lados)
    const sus = this.sus;
    const S = this.surfDef || surf('road');
    const sp = Math.abs(this.speed);
    const k = 230, cdamp = 17;
    const pitchT = this.grounded ? clamp(-this.longAccel * 0.0042, -0.085, 0.1) : clamp(-this.vy * 0.025, -0.35, 0.35);
    const rollT = this.grounded ? clamp(-this.yawRate * sp * 0.0021, -0.14, 0.14) + (this.drifting ? -this.driftDir * 0.05 : 0) : 0;
    const h = Math.min(dt, 1 / 30);
    sus.vy += (k * (0 - sus.y) - cdamp * sus.vy) * h; sus.y += sus.vy * h;
    sus.vp += (k * (pitchT - sus.p) - cdamp * sus.vp) * h; sus.p += sus.vp * h;
    sus.vr += (k * 0.8 * (rollT - sus.r) - cdamp * sus.vr) * h; sus.r += sus.vr * h;
    // trepidação do terreno
    if (this.grounded && sp > 3) {
      const rough = S.rough * Math.min(1, sp / 25);
      sus.vy += (Math.random() - 0.5) * rough * 2.4;
      sus.vr += (Math.random() - 0.5) * rough * 0.6;
    }
    sus.y = clamp(sus.y, -0.35, 0.25);
    const ch = m.chassis;
    ch.position.y = sus.y + (this.grounded && sp < 1 ? Math.sin(time * 40 + this.id) * 0.006 : 0);
    ch.rotation.x = sus.p;
    ch.rotation.z = sus.r;
    if (this.trick) ch.rotation.z = this.trickSpin;
    if (this.launchT > 0) ch.rotation.x = this.launchT * 6;
    if (this.tornadoT > 0) ch.rotation.z = Math.sin(time * 20) * 0.4;

    // ---- rodas: giram com a velocidade (ou mais, patinando), esterçam e sobem/descem sozinhas
    const slipSpin = this.wheelslip * 25;
    this.wheelSpin += ((this.speed + Math.sign(this.speed || 1) * slipSpin) / m.wheelRadius) * dt;
    for (const w of m.wheels) w.rotation.x = this.wheelSpin;
    for (const p of m.steerPivots) p.rotation.y = -this.steerSmooth * 0.45 * (this.frozenT > 0 ? 0.3 : 1);
    if (m.pivots) {
      for (let i = 0; i < m.pivots.length; i++) {
        const side = i % 2 ? 1 : -1, front = i < 2 ? 1 : -1;
        // a roda acompanha o terreno: compensa rolagem/arfagem e recebe pequenos solavancos
        let target = 0;
        if (this.grounded && sp > 3) target = (Math.random() - 0.5) * S.rough * 0.14 * Math.min(1, sp / 20);
        if (!this.grounded) target = -0.12; // suspensão estendida no ar
        this.wheelOff[i] = damp(this.wheelOff[i], target + side * sus.r * 0.25 + front * sus.p * 0.3, 18, dt);
        m.pivots[i].position.y = m.pivotY[i] + clamp(this.wheelOff[i], -0.15, 0.12);
      }
    }
    if (m.head) m.head.rotation.y = damp(m.head.rotation.y, -this.steerSmooth * 0.35, 8, dt);
    // sombra simples (encolhe e clareia durante o salto)
    if (m.blob && this.blobShadow) {
      const gy = this.groundY ?? 0;
      const hh = this.y - gy;
      m.blob.visible = gy > -5 && hh < 14;
      m.blob.position.y = 0.06 - hh;
      const sc = Math.max(0.4, 1 - hh * 0.06);
      m.blob.scale.x = m.blob.userData.sx * sc; m.blob.scale.z = m.blob.userData.sz * sc;
    }
    // escudo e efeitos de estado
    m.shield.visible = this.shieldT > 0;
    if (m.shield.visible) { m.shield.rotation.y += dt * 2; m.shield.scale.setScalar(1 + Math.sin(time * 6) * 0.03); }
    this._statusVisuals(dt, time, fxSys);

    if (!fxSys || hidden) return;
    // ---- partículas
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    const tmp = this._tmpV || (this._tmpV = new THREE.Vector3());
    const lowFx = fxSys.quality === 'low';
    if (this.drifting && this.grounded) {
      const col = TIER_COLORS[this.driftTier];
      for (const rw of m.rearWheels) {
        tmp.copy(rw).applyMatrix4(o.matrixWorld);
        fxSys.sparks(tmp.x, tmp.y + 0.2, tmp.z, col, this.driftTier > 0 ? 2 : 1, 5);
        if (S.fx === null || S.fx === 'ice') { if (Math.random() < (lowFx ? 0.15 : 0.32)) fxSys.tireSmoke(tmp.x, tmp.y, tmp.z, 1); }
      }
    } else if (this.grounded && sp > 14 && this.slip > 0.22 && (S.fx === null || S.fx === 'ice') && Math.random() < 0.3) {
      // pneu cantando numa curva forte ou freada
      for (const rw of m.rearWheels) { tmp.copy(rw).applyMatrix4(o.matrixWorld); fxSys.tireSmoke(tmp.x, tmp.y, tmp.z, 0.6); }
    }
    if (this.grounded && this.input.brake > 0.5 && sp > 18 && S.fx === null && Math.random() < 0.4) {
      for (const rw of m.rearWheels) { tmp.copy(rw).applyMatrix4(o.matrixWorld); fxSys.tireSmoke(tmp.x, tmp.y, tmp.z, 0.5); }
    }
    if (this.boosting) {
      for (const e of m.exhaust) {
        tmp.copy(e).applyMatrix4(o.matrixWorld);
        const hyper = this.hyperT > 0;
        const sup = this.boostKind === 'super';
        fxSys.glow.emit({ x: tmp.x, y: tmp.y, z: tmp.z, vx: -fx * 8 + (Math.random() - 0.5) * 2, vy: Math.random() * 1.5, vz: -fz * 8 + (Math.random() - 0.5) * 2, life: 0.22, size: sup ? 2 : 1.5, size1: 0.3, color: hyper ? 0x7fffd4 : sup ? 0xffffff : 0xfff0a0, color1: hyper ? 0x8a5cff : sup ? 0xff3d00 : 0xff4500, alpha: 1, alpha1: 0 });
      }
    } else if (sp > 2 && Math.random() < 0.15) {
      const e = m.exhaust[0]; tmp.copy(e).applyMatrix4(o.matrixWorld);
      fxSys.dust(tmp.x, tmp.y, tmp.z, 0x888888, 1, 0.4);
    }
    // terreno: poeira, grama, areia, neve, água
    if (this.grounded && S.fx && sp > 7) {
      const chance = (lowFx ? 0.35 : 0.7) * Math.min(1, sp / 25);
      for (const rw of m.rearWheels) {
        if (Math.random() > chance) continue;
        tmp.copy(rw).applyMatrix4(o.matrixWorld);
        fxSys.surface(S.fx, tmp.x, tmp.y, tmp.z, -fx * sp * 0.15, -fz * sp * 0.15, this._dustColor);
      }
    }
    if (this.scrapeT > 0) { tmp.set(this.x, this.y + 0.5, this.z); fxSys.sparks(tmp.x, tmp.y, tmp.z, 0xffd27a, 2, 6); }
    if (this.spinT > 0 && Math.random() < 0.4) fxSys.sparks(this.x, this.y + 1.5, this.z, this.zapT > 0 ? 0x9ad7ff : 0xffff66, 1, 3);
  }

  // malhas dos efeitos (criadas só quando usadas)
  _statusVisuals(dt, time, fxSys) {
    const F = this.fxObj;
    const root = this.object;
    // encolhido pelo raio global (volta ao tamanho com um "pop")
    const sc = this.shrinkT > 0 ? (this.shrinkT < 0.3 ? 0.6 + (0.3 - this.shrinkT) / 0.3 * 0.4 : 0.6) : 1;
    if (Math.abs(root.scale.x - sc) > 0.001) root.scale.setScalar(damp(root.scale.x, sc, 12, dt));
    if (this.shrinkT > 0 && fxSys && Math.random() < 0.5) {
      const a = Math.random() * Math.PI * 2;
      fxSys.glow.emit({ x: this.x + Math.cos(a) * 1.2, y: this.y + 0.3 + Math.random(), z: this.z + Math.sin(a) * 1.2, vx: (Math.random() - 0.5) * 3, vy: Math.random() * 2, vz: (Math.random() - 0.5) * 3, life: 0.15, size: 0.7, size1: 0.1, color: 0xffffff, color1: 0xffe14d });
    }
    // fantasma: troca os materiais por um material translúcido (por kart, sem afetar os outros)
    const ghost = this.ghostT > 0;
    if (ghost !== !!F.ghostOn) {
      F.ghostOn = ghost;
      if (!F.ghostMat) F.ghostMat = new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending });
      root.traverse((o) => {
        if (!o.isMesh || o === this.model.blob || o === this.model.marker) return;
        if (ghost) { o.userData.realMat = o.material; o.material = F.ghostMat; o.userData.realCast = o.castShadow; o.castShadow = false; }
        else if (o.userData.realMat) { o.material = o.userData.realMat; o.castShadow = !!o.userData.realCast; delete o.userData.realMat; }
      });
    }
    if (ghost) F.ghostMat.opacity = this.ghostT < 1 ? (Math.floor(time * 10) % 2 ? 0.15 : 0.4) : 0.22 + Math.sin(time * 8) * 0.06;
    // escudo refletor: esfera espelhada
    if (this.reflectT > 0) {
      if (!F.reflect) {
        F.reflect = new THREE.Mesh(new THREE.SphereGeometry(2.5, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.05, transparent: true, opacity: 0.35, envMapIntensity: 2.2, depthWrite: false }));
        F.reflect.position.y = 1.1;
        F.reflectRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.08, 6, 40), new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
        F.reflect.add(F.reflectRing);
        root.add(F.reflect);
      }
      F.reflect.visible = true;
      F.reflectRing.rotation.x = time * 2.1; F.reflectRing.rotation.y = time * 1.3;
      F.reflect.material.opacity = this.reflectT < 1 && Math.floor(time * 10) % 2 ? 0.12 : 0.35;
    } else if (F.reflect) F.reflect.visible = false;
    // queimado: chamas e fumaça saindo do kart
    if (this.burnT > 0 && fxSys) {
      fxSys.glow.emit({ x: this.x + (Math.random() - 0.5) * 1.5, y: this.y + 0.8, z: this.z + (Math.random() - 0.5) * 1.5, vx: 0, vy: 3 + Math.random() * 2, vz: 0, life: 0.35, size: 1.2, size1: 0.2, color: 0xffd080, color1: 0xff3000 });
      if (Math.random() < 0.3) fxSys.dust(this.x, this.y + 1, this.z, 0x333333, 1, 0.8);
    }
    // ímã: anéis magnéticos girando
    if (this.magnetT > 0) {
      if (!F.magnet) {
        F.magnet = new THREE.Group();
        for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(3 + i * 1.2, 0.07, 5, 36), new THREE.MeshBasicMaterial({ color: i ? 0xff4d6d : 0x4d8dff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })); r.rotation.x = Math.PI / 2; F.magnet.add(r); }
        F.magnet.position.y = 0.6; root.add(F.magnet);
      }
      F.magnet.visible = true; F.magnet.rotation.y += dt * 3;
      F.magnet.children.forEach((r, i) => { r.scale.setScalar(1 + ((time * 1.5 + i * 0.5) % 1) * 0.3); });
    } else if (F.magnet) F.magnet.visible = false;
    // campo de força: esfera hexagonal pulsante
    if (this.forceT > 0) {
      if (!F.force) {
        const geo = new THREE.IcosahedronGeometry(2.7, 1);
        F.force = new THREE.Group();
        F.force.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x7cf5ff, wireframe: true, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false })));
        F.force.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x3ee0ff, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false })));
        F.force.position.y = 1.1;
        root.add(F.force);
      }
      F.force.visible = true;
      F.force.rotation.y += dt * 1.5; F.force.rotation.x = Math.sin(time * 1.3) * 0.3;
      const fade = this.forceT < 1 ? (Math.floor(time * 10) % 2 ? 0.6 : 1) : 1;
      F.force.scale.setScalar((1 + Math.sin(time * 9) * 0.04) * fade);
    } else if (F.force) F.force.visible = false;
    // congelado: bloco de gelo
    if (this.frozenT > 0) {
      if (!F.ice) {
        F.ice = new THREE.Mesh(new THREE.IcosahedronGeometry(2.3, 0), new THREE.MeshStandardMaterial({ color: 0xbff0ff, transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.1, flatShading: true, emissive: 0x3aa8e0, emissiveIntensity: 0.25, depthWrite: false }));
        F.ice.position.y = 1.1; F.ice.scale.set(1.2, 0.85, 1.5);
        root.add(F.ice);
      }
      F.ice.visible = true;
      F.ice.rotation.y = Math.sin(time * 2) * 0.05;
      if (fxSys && Math.random() < 0.3) fxSys.glow.emit({ x: this.x + (Math.random() - 0.5) * 3, y: this.y + Math.random() * 2.5, z: this.z + (Math.random() - 0.5) * 3, vy: 0.5, life: 0.6, size: 0.6, size1: 0.1, color: 0xe8faff });
    } else if (F.ice) F.ice.visible = false;
    // eletrocutado: faíscas azuis em volta
    if (this.zapT > 0 && fxSys && Math.random() < 0.6) {
      const a = Math.random() * Math.PI * 2;
      fxSys.glow.emit({ x: this.x + Math.cos(a) * 1.6, y: this.y + 0.5 + Math.random() * 1.5, z: this.z + Math.sin(a) * 1.6, vx: (Math.random() - 0.5) * 4, vy: Math.random() * 3, vz: (Math.random() - 0.5) * 4, life: 0.18, size: 0.9, size1: 0.1, color: 0xffffff, color1: 0x5ab0ff });
    }
    // multiplicador de velocidade: aura dourada
    if (this.speedMultT > 0) {
      if (!F.aura) {
        F.aura = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.12, 6, 28), new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
        F.aura.rotation.x = Math.PI / 2;
        root.add(F.aura);
      }
      F.aura.visible = true;
      F.aura.position.y = 0.3 + (time * 2 % 1) * 1.8;
      F.aura.material.opacity = 0.9 * (1 - (time * 2 % 1));
    } else if (F.aura) F.aura.visible = false;
  }
}
