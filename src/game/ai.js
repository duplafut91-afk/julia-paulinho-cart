// Inteligência artificial dos adversários
import { clamp, wrapAngle, rand } from '../util.js';
import { surf } from '../world/surfaces.js';

export class AIDriver {
  constructor(kart, track, diff, personality = {}) {
    this.kart = kart;
    this.track = track;
    this.diff = diff;
    this.skill = clamp(diff.skill + (personality.skill ?? rand(-0.08, 0.08)), 0.1, 1);
    this.aggro = clamp(diff.itemAggro + rand(-0.1, 0.1), 0.1, 1);
    this.lane = rand(-0.45, 0.45);
    this.laneTarget = this.lane;
    this.laneTimer = rand(2, 5);
    this.avoid = 0;
    this.followSc = null;
    this.scDecided = new Set();
    this.driftHold = false;
    this.itemHeld = 0;
    this.itemDelay = rand(0.5, 2);
    this.stuckT = 0; this.reverseT = 0;
    this.prevDrift = false;
    this.mistakeT = 0;
  }

  update(dt, race) {
    const k = this.kart;
    const tr = this.track;
    const q = k.q;
    if (q.index === undefined) return;
    const inp = k.input;
    const sp = Math.abs(k.speed);

    // troca de faixa ocasional
    this.laneTimer -= dt;
    if (this.laneTimer <= 0) { this.laneTarget = rand(-0.5, 0.5); this.laneTimer = rand(2, 6); }
    this.lane += (this.laneTarget - this.lane) * Math.min(1, dt * 0.8);

    // atalhos
    for (const sc of tr.shortcuts) {
      const key = sc.t0 + ':' + k.lap;
      const dist = ((sc.t0 - k.t + 1) % 1) * tr.length;
      if (dist < 60 && dist > 20 && !this.scDecided.has(key)) {
        this.scDecided.add(key);
        const hasBoost = k.item === 'nitro' || k.item === 'hyper';
        const risky = !!sc.bridge;
        const p = this.skill * (risky ? 0.45 : 0.6) + (hasBoost ? 0.3 : 0);
        if (Math.random() < p) this.followSc = sc;
      }
    }
    // reapareceu (resgate/queda): esquece o atalho
    if (k.respawnT > 0) this.followSc = null;
    let inSc = false;
    if (this.followSc) {
      const sc = this.followSc;
      inSc = q.sc === sc && q.scDist < sc.corridor + 2;
      if (inSc) this.enteredSc = true;
      const pastEntry = ((k.t - sc.t0 + 1) % 1) * tr.length;
      if (inSc && q.scIndex >= sc.m - 4) { this.followSc = null; inSc = false; }
      // saiu do atalho depois de entrar, ou passou da entrada sem entrar: volta para a pista
      else if (!inSc && this.enteredSc && q.scDist > sc.corridor + 6) { this.followSc = null; }
      else if (!inSc && !this.enteredSc && pastEntry > 30 && pastEntry < tr.length / 2) { this.followSc = null; }
    }
    if (!this.followSc) this.enteredSc = false;

    // ponto alvo
    const look = 9 + sp * 0.5;
    let tx, tz, curvAhead = 0, curvSign = 0;
    const segLen = tr.segLen;
    const baseIdx = q.index;
    for (let d = 12; d <= 12 + sp * 1.3; d += 6) {
      const i = (baseIdx + Math.round(d / segLen)) % tr.n;
      curvAhead = Math.max(curvAhead, Math.abs(tr.curv[i]));
      if (d < 50) curvSign += tr.curv[i];
    }
    let onBridge = tr.isBridge(k.t) || tr.isBridge((k.t + 40 / tr.length) % 1);
    // salto sobre um vão logo à frente: centraliza, acelera tudo e não derrapa
    const gapAhead = tr.gapRampAhead(k.t, 70 + sp);
    if (gapAhead) onBridge = true;
    // superfície escorregadia à frente (gelo, poças): reduz a velocidade de curva
    let gripAhead = 1;
    for (const z of tr.zones) {
      const S = surf(z.surface);
      if (S.grip >= 10) continue;
      const d0 = ((z.t0 - k.t + 1) % 1) * tr.length;
      if (d0 < 45 || tr.inRange(k.t, z.t0, z.t1)) gripAhead = Math.min(gripAhead, 0.55 + S.grip / 30);
    }
    if (this.followSc && inSc) {
      const sc = this.followSc;
      const j = Math.min(sc.m - 1, q.scIndex + Math.round(look / 2.5));
      tx = sc.px[j]; tz = sc.pz[j];
      onBridge = onBridge || !!sc.bridge;
    } else if (this.followSc) {
      // indo em direção à entrada do atalho
      const sc = this.followSc;
      const j = Math.min(sc.m - 1, 6);
      tx = sc.px[j]; tz = sc.pz[j];
    } else {
      const i = (baseIdx + Math.round(look / segLen)) % tr.n;
      let lane = onBridge ? this.lane * 0.2 : this.lane;
      // na curva, puxa para o lado de dentro (traçado ideal) conforme habilidade
      const inside = clamp(tr.curv[i] * 4, -0.5, 0.5) * this.skill;
      lane = clamp(lane + inside + this.avoid, -0.75, 0.75);
      tx = tr.px[i] - tr.tz[i] * lane * tr.halfW;
      tz = tr.pz[i] + tr.tx[i] * lane * tr.halfW;
    }

    // desvio de obstáculos, itens no chão e outros karts
    this.avoid *= Math.exp(-dt * 1.5);
    const fx = Math.sin(k.heading), fz = Math.cos(k.heading);
    const rx = -fz, rz = fx;
    const check = (ox, oz, r, weight) => {
      const dx = ox - k.x, dz = oz - k.z;
      const along = dx * fx + dz * fz;
      if (along < 2 || along > 30 + sp * 0.4) return;
      const lat = dx * rx + dz * rz;
      if (Math.abs(lat) < r + 2.2) {
        // desvia para o lado oposto (lat>0 => obstáculo à direita => vai para esquerda)
        this.avoid += (lat > 0 ? -1 : 1) * weight * dt * 3 * this.skill;
      }
    };
    for (const o of race.obstacles) check(o.x, o.z, o.r, 1.5);
    for (const it of race.items.groundHazards()) check(it.x, it.z, it.r || 3.6, 1.2);
    for (const h of race.hazards.list) if (h.dangerAt) { const p = h.dangerAt(); if (p) check(p.x, p.z, p.r, 1.4); }
    this.avoid = clamp(this.avoid, -0.7, 0.7);

    // direção
    const desired = Math.atan2(tx - k.x, tz - k.z);
    let diff = wrapAngle(desired - k.heading);
    let steer = clamp(-diff * 2.6, -1, 1);
    if (k.speed < -0.5) steer = -steer;

    // velocidade: freia antes de curvas fechadas (quanto mais hábil, menos freia)
    let throttle = 1, brake = 0;
    // velocidade máxima que o kart consegue fazer na curva à frente (raio mínimo = v / taxa de giro)
    const turnRate = k.stats.handling * 0.78;
    const maxForCurve = Math.min(60, Math.max(15, ((8 * turnRate) / Math.max(curvAhead, 0.01)) * (0.85 + this.skill * 0.35) * gripAhead));
    if (sp > maxForCurve && !k.drifting && !gapAhead) { throttle = 0.4; if (sp > maxForCurve + 6) brake = 0.5; }
    if (gapAhead) { this.avoid = 0; this.driftHold = false; }

    // erros ocasionais em dificuldades baixas
    this.mistakeT -= dt;
    if (this.mistakeT < -rand(6, 14)) this.mistakeT = rand(0.3, 0.9) * (1 - this.skill);
    // erro = tirar o pé (nunca sobre pontes)
    if (this.mistakeT > 0 && !onBridge) throttle *= 0.55;

    // drift: começa em curvas longas e segura até a curva acabar (ganha mini-turbo)
    let driftHeld = false, driftPressed = false;
    const curvNow = Math.abs(curvSign) / 6;
    const dirNow = Math.sign(curvSign);
    if (!this.driftHold && !onBridge && k.frozenT <= 0 && sp > 20 && curvNow > 0.07 && Math.abs(steer) > 0.35 && Math.sign(steer) === dirNow && Math.random() < 0.02 + this.skill * 0.12) {
      this.driftHold = true;
    }
    if (this.driftHold) {
      driftHeld = true;
      const lost = Math.abs(diff) > 1.2 || k.q.wallExcess > 0 || (k.drifting && dirNow !== 0 && dirNow !== k.driftDir && curvNow > 0.04);
      const curveOver = curvNow < 0.035;
      if (k.drifting && (curveOver || lost)) { this.driftHold = false; driftHeld = false; }
      else if (!k.drifting && (this.driftWait = (this.driftWait || 0) + dt) > 0.5) { this.driftHold = false; driftHeld = false; this.driftWait = 0; }
      if (k.drifting) this.driftWait = 0;
    }
    if (driftHeld && !this.prevDrift && !k.drifting) driftPressed = true;
    this.prevDrift = driftHeld;

    // preso? dá ré e tenta de novo
    if (race.running && !k.finished) {
      if (sp < 2.5 && k.spinT <= 0 && k.respawnT <= 0) this.stuckT += dt; else this.stuckT = Math.max(0, this.stuckT - dt);
      if (this.stuckT > 1.4 && this.reverseT <= 0) { this.reverseT = 1.1; }
      if (this.stuckT > 6) { this.stuckT = 0; k.startFallRespawn(); }
      // sem progresso real (ex.: raspando no muro): resgate
      this.progT = (this.progT || 0) + dt;
      if (this.progRef === undefined) this.progRef = k.progress;
      if (k.progress - this.progRef > 0.01 || k.respawnT > 0 || k.spinT > 0) { this.progRef = k.progress; this.progT = 0; }
      else if (this.progT > 4) { this.progT = 0; this.progRef = k.progress; k.startFallRespawn(); }
    }
    if (this.reverseT > 0) {
      this.reverseT -= dt;
      throttle = 0; brake = 1; steer = -steer; driftHeld = false; driftPressed = false;
    }

    inp.throttle = throttle; inp.brake = brake; inp.steer = steer;
    inp.driftHeld = driftHeld; inp.driftPressed = driftPressed;
    // pulo para desviar: projétil vindo de frente, mina/bomba/coco no caminho (conforme habilidade)
    inp.jumpPressed = false;
    this.jumpCheck = (this.jumpCheck || 0) - dt;
    if (this.jumpCheck <= 0 && k.grounded && !gapAhead && race.running) {
      this.jumpCheck = 0.12;
      let threat = false;
      for (const e of race.items.incoming(k, 22)) {
        const vx = e.vx ?? Math.sin(e.heading || 0) * (e.speed || 0), vz = e.vz ?? Math.cos(e.heading || 0) * (e.speed || 0);
        const dx = k.x - e.x, dz = k.z - e.z, d = Math.hypot(dx, dz);
        const rel = ((vx - fx * k.speed) * dx + (vz - fz * k.speed) * dz) / (d || 1);
        if (rel > 8 && d / rel < 0.45 && d / rel > 0.12) threat = true;
      }
      for (const it of race.items.groundHazards()) {
        if (it.type === 'tornado') continue;
        const dx = it.x - k.x, dz = it.z - k.z;
        const along = dx * fx + dz * fz, lat = Math.abs(dx * rx + dz * rz);
        const tt = along / Math.max(8, sp);
        if (along > 0 && lat < 2.6 && tt > 0.12 && tt < 0.32) threat = true;
      }
      if (threat && Math.random() < 0.35 + this.skill * 0.55) inp.jumpPressed = true;
    }

    // itens
    if (k.item && k.rouletteT <= 0) {
      this.itemHeld += dt;
      if (this.itemHeld > this.itemDelay / this.aggro) this._decideItem(race, curvAhead);
    } else this.itemHeld = 0;
  }

  _decideItem(race, curvAhead) {
    const k = this.kart;
    const inp = k.input;
    const it = k.item;
    let use = false;
    const others = race.karts.filter((o) => o !== k && !o.finished);
    const behindClose = others.some((o) => {
      const dx = o.x - k.x, dz = o.z - k.z;
      const along = dx * Math.sin(k.heading) + dz * Math.cos(k.heading);
      return along < -3 && along > -28 && Math.hypot(dx, dz) < 30;
    });
    const aheadClose = others.find((o) => {
      const dx = o.x - k.x, dz = o.z - k.z;
      const along = dx * Math.sin(k.heading) + dz * Math.cos(k.heading);
      const lat = Math.abs(dx * -Math.cos(k.heading) + dz * Math.sin(k.heading));
      return along > 5 && along < 45 && lat < 4;
    });
    inp.throwForward = false;
    switch (it) {
      case 'missile': use = k.place > 1 || this.itemHeld > 8; break;
      case 'coconut': if (aheadClose && Math.random() < 0.5) { use = true; inp.throwForward = true; } else use = behindClose || this.itemHeld > 9; break;
      case 'mine': use = behindClose || this.itemHeld > 7; break;
      case 'nitro': case 'hyper': use = (curvAhead < 0.05 && !this.track.isBridge(k.t)) || k.surface !== 'road' || this.itemHeld > 10; break;
      case 'shield': use = race.items.isTargeted(k) || this.itemHeld > 3; break;
      case 'forcefield': use = race.items.isTargeted(k) || behindClose || this.itemHeld > 5; break;
      case 'superTurbo': case 'speedMult': use = (curvAhead < 0.06 && !this.track.isBridge(k.t)) || k.surface !== 'road' || this.itemHeld > 4; break;
      case 'lightning': use = k.place > 2 || this.itemHeld > 5; break;
      case 'freeze': use = !!aheadClose || this.itemHeld > 6; break;
      case 'tornado': if (aheadClose && Math.random() < 0.6) { use = true; inp.throwForward = true; } else use = behindClose || this.itemHeld > 6; break;
      case 'teleport': use = (k.q.onMain && !this.track.gapRampAhead(k.t, 80)) && (this.itemHeld > 1.5); break;
      case 'tripleMissile': use = k.place > 1 || this.itemHeld > 6; break;
      case 'fireball': case 'energyCannon': use = !!aheadClose || this.itemHeld > 7; break;
      case 'boomerang': use = !!aheadClose || this.itemHeld > 6; break;
      case 'bomb': if (aheadClose && Math.random() < 0.6) { use = true; inp.throwForward = true; } else use = behindClose || this.itemHeld > 7; break;
      case 'shockwave': use = others.filter((o) => Math.hypot(o.x - k.x, o.z - k.z) < 12).length >= 1 || this.itemHeld > 8; break;
      case 'speedPortal': use = curvAhead < 0.05 && k.q.onMain && !this.track.gapRampAhead(k.t, 60) || this.itemHeld > 6; break;
      case 'magnet': use = !k.reserve || this.itemHeld > 4; break;
      case 'ghost': case 'reflector': use = race.items.isTargeted(k) || race.items.incoming(k, 25).length > 0 || behindClose || this.itemHeld > 6; break;
      case 'globalLightning': case 'meteors': use = this.itemHeld > 2; break;
      default: use = true;
    }
    inp.throwForward = inp.throwForward && use;
    if (use) { inp.useItem = true; this.itemHeld = 0; this.itemDelay = rand(0.6, 2.5); }
  }
}
