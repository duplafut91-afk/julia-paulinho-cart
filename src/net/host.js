// Lado do JOGO (celular principal): recebe os celulares-controle.
import { MqttClient } from './mqtt.js';
import { RtcLink } from './rtc.js';
import { BROKERS, hostTopic, clientTopic, randomId, decodeInput } from './protocol.js';

const ROOM_KEY = 'jpcart.room';
const MAX_PEERS = 2;
const TIMEOUT_MS = 5000;

export class ControllerHost {
  constructor({ onJoin, onLeave, onInput, onStatus }) {
    this.cb = { onJoin, onLeave, onInput, onStatus };
    this.peers = new Map();
    this.status = 'idle'; // idle | connecting | ready | error
    this.error = '';
    this.mqtt = null;
    this.brokerIndex = -1;
    this.started = false;
    const params = new URLSearchParams(location.search);
    this.brokerOverride = params.get('broker'); // para testes/rede própria
    try { this.room = localStorage.getItem(ROOM_KEY); } catch { this.room = null; }
    if (!this.room) this.newRoomId();
    this.hostId = 'h' + randomId(8);
    this.sweep = setInterval(() => this._sweep(), 1000);
  }

  newRoomId() {
    this.room = randomId(10);
    try { localStorage.setItem(ROOM_KEY, this.room); } catch { /* */ }
  }

  _status(s, err = '') { this.status = s; this.error = err; if (this.cb.onStatus) this.cb.onStatus(s); }

  brokers() { return this.brokerOverride ? [this.brokerOverride] : BROKERS; }

  // conecta ao broker (tenta os servidores públicos em ordem)
  async start() {
    if (this.started) return;
    this.started = true;
    await this._connect();
  }

  async _connect() {
    this._status('connecting');
    const list = this.brokers();
    for (let i = 0; i < list.length; i++) {
      const c = new MqttClient(list[i], this.hostId + randomId(3), {
        onMessage: (topic, payload) => this._onMqtt(topic, payload),
        onClose: () => this._lost(),
      });
      try {
        await c.connect(6000);
        this.mqtt = c;
        this.brokerIndex = i;
        c.subscribe(hostTopic(this.room));
        this._status('ready');
        this.retry = 0;
        return;
      } catch { /* tenta o próximo */ }
    }
    this.mqtt = null;
    this._status('error', 'Sem acesso ao servidor de pareamento. Verifique a internet do celular.');
    this._scheduleRetry();
  }

  _lost() {
    this.mqtt = null;
    // os canais WebRTC já abertos continuam funcionando mesmo sem o broker
    this._status('connecting');
    this._scheduleRetry();
  }

  _scheduleRetry() {
    clearTimeout(this.retryTimer);
    this.retry = Math.min(5, (this.retry || 0) + 1);
    this.retryTimer = setTimeout(() => this._connect(), 1500 * this.retry);
  }

  // novo código de sala (desconecta os controles atuais)
  async renewRoom() {
    for (const id of Array.from(this.peers.keys())) this._leave(id, true);
    const old = this.mqtt;
    this.newRoomId();
    if (old) { old.close(); this.mqtt = null; }
    clearTimeout(this.retryTimer);
    if (this.started) await this._connect();
  }

  joinUrl() {
    const u = new URL('controller.html', location.href);
    u.search = '';
    u.hash = '';
    u.searchParams.set('r', this.room);
    if (this.brokerOverride) u.searchParams.set('bu', this.brokerOverride);
    else if (this.brokerIndex >= 0) u.searchParams.set('b', String(this.brokerIndex));
    return u.toString();
  }

  _onMqtt(topic, payload) {
    let msg;
    try { msg = JSON.parse(payload); } catch { return; }
    if (!msg || typeof msg.from !== 'string' || msg.from.length > 32) return;
    this._handle(msg.from, msg, 'mqtt');
  }

  _handle(id, msg, via) {
    let p = this.peers.get(id);
    if (msg.t === 'hello') {
      if (!p) {
        if (this.peers.size >= MAX_PEERS) { this._publish(id, { t: 'full' }); return; }
        p = { id, name: String(msg.name || 'Celular').slice(0, 24), lastSeen: performance.now(), rtc: null, via: 'mqtt', lat: null };
        this.peers.set(id, p);
        this.send(id, { t: 'welcome' });
        if (this.cb.onJoin) this.cb.onJoin(id, p);
      } else this.send(id, { t: 'welcome' });
      p.lastSeen = performance.now();
      return;
    }
    if (!p) { if (msg.t !== 'bye') this._publish(id, { t: 'who' }); return; } // pede para se apresentar de novo
    p.lastSeen = performance.now();
    switch (msg.t) {
      case 'in': {
        if (typeof msg.s === 'number') { if (p.seq !== undefined && msg.s <= p.seq && p.seq - msg.s < 1000) return; p.seq = msg.s; }
        const d = decodeInput(msg);
        if (this.cb.onInput) this.cb.onInput(id, d.buttons, d.axes);
        break;
      }
      case 'sig':
        if (!p.rtc) {
          p.rtc = new RtcLink('answer', (s) => this._publish(id, { t: 'sig', ...s }), {
            onOpen: () => { p.via = 'rtc'; if (this.cb.onStatus) this.cb.onStatus(this.status); },
            onMessage: (m) => this._handle(id, m, 'rtc'),
            onClose: () => { p.via = 'mqtt'; if (this.cb.onStatus) this.cb.onStatus(this.status); },
          });
        }
        p.rtc.handleSignal(msg);
        break;
      case 'ping': this.send(id, { t: 'pong', ts: msg.ts }); break;
      case 'lat': p.lat = Math.round(msg.v); break;
      case 'bye': this._leave(id); break;
      default: break;
    }
  }

  _publish(id, msg) {
    if (this.mqtt && this.mqtt.connected) this.mqtt.publish(clientTopic(this.room, id), { ...msg, from: this.hostId });
  }

  send(id, msg) {
    const p = this.peers.get(id);
    if (p && p.rtc && p.rtc.send(msg)) return;
    this._publish(id, msg);
  }

  _leave(id, notify = false) {
    const p = this.peers.get(id);
    if (!p) return;
    if (notify) this._publish(id, { t: 'kicked' });
    if (p.rtc) p.rtc.close();
    this.peers.delete(id);
    if (this.cb.onLeave) this.cb.onLeave(id);
  }

  _sweep() {
    const now = performance.now();
    for (const p of Array.from(this.peers.values())) if (now - p.lastSeen > TIMEOUT_MS) this._leave(p.id);
  }

  peerList() { return Array.from(this.peers.values()).map((p) => ({ id: p.id, name: p.name, via: p.via, lat: p.lat })); }
}
