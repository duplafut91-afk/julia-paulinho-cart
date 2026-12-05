// Cliente MQTT 3.1.1 mínimo sobre WebSocket (somente QoS 0).
// Usado apenas como "ponto de encontro" (sinalização) e como canal reserva entre o
// celular que roda o jogo e o celular-controle. Não depende de nenhuma biblioteca.

const enc = new TextEncoder();
const dec = new TextDecoder();

function str(s) {
  const b = enc.encode(s);
  return [b.length >> 8, b.length & 255, ...b];
}
function remLen(n) {
  const out = [];
  do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; out.push(d); } while (n > 0);
  return out;
}
function packet(type, body) { return new Uint8Array([type, ...remLen(body.length), ...body]); }

export class MqttClient {
  constructor(url, clientId, { keepAlive = 30, onMessage = null, onClose = null } = {}) {
    this.url = url; this.clientId = clientId; this.keepAlive = keepAlive;
    this.onMessage = onMessage; this.onClose = onClose;
    this.ws = null; this.buf = new Uint8Array(0); this.packetId = 1;
    this.connected = false; this.subs = new Set();
  }

  // resolve quando o broker aceita a conexão (CONNACK)
  connect(timeoutMs = 7000) {
    return new Promise((resolve, reject) => {
      let done = false;
      const fail = (e) => { if (!done) { done = true; try { this.ws && this.ws.close(); } catch { /* */ } reject(e); } };
      const timer = setTimeout(() => fail(new Error('timeout')), timeoutMs);
      let ws;
      try { ws = new WebSocket(this.url, ['mqtt']); } catch (e) { clearTimeout(timer); fail(e); return; }
      this.ws = ws;
      ws.binaryType = 'arraybuffer';
      ws.onopen = () => {
        const body = [...str('MQTT'), 4, 0x02, this.keepAlive >> 8, this.keepAlive & 255, ...str(this.clientId)];
        ws.send(packet(0x10, body));
      };
      ws.onerror = () => { clearTimeout(timer); fail(new Error('ws error')); };
      ws.onclose = () => {
        clearTimeout(timer);
        const was = this.connected;
        this.connected = false;
        clearInterval(this.pingTimer);
        if (!done) fail(new Error('closed'));
        else if (was && this.onClose) this.onClose();
      };
      ws.onmessage = (ev) => {
        const chunk = new Uint8Array(ev.data);
        const b = new Uint8Array(this.buf.length + chunk.length);
        b.set(this.buf); b.set(chunk, this.buf.length);
        this.buf = b;
        this._parse((type, body) => {
          if (type === 2) { // CONNACK
            clearTimeout(timer);
            if (body[1] === 0) {
              this.connected = true; done = true;
              this.pingTimer = setInterval(() => this._send(new Uint8Array([0xc0, 0])), (this.keepAlive * 1000) / 2);
              resolve(this);
            } else fail(new Error('connack ' + body[1]));
          }
        });
      };
    });
  }

  _parse(onCtrl) {
    for (;;) {
      const b = this.buf;
      if (b.length < 2) return;
      let mult = 1, len = 0, i = 1, byte;
      do {
        if (i >= b.length) return; // tamanho ainda incompleto
        byte = b[i++]; len += (byte & 127) * mult; mult *= 128;
      } while (byte & 128);
      if (b.length < i + len) return; // pacote incompleto
      const type = b[0] >> 4;
      const body = b.subarray(i, i + len);
      if (type === 3) { // PUBLISH
        const tl = (body[0] << 8) | body[1];
        const topic = dec.decode(body.subarray(2, 2 + tl));
        const qos = (b[0] >> 1) & 3;
        const start = 2 + tl + (qos > 0 ? 2 : 0);
        const payload = dec.decode(body.subarray(start));
        if (this.onMessage) { try { this.onMessage(topic, payload); } catch (e) { console.error(e); } }
      } else onCtrl(type, body);
      this.buf = b.slice(i + len);
    }
  }

  _send(bytes) { if (this.ws && this.ws.readyState === 1) this.ws.send(bytes); }

  subscribe(topic) {
    this.subs.add(topic);
    const id = this.packetId++ & 0xffff || 1;
    this._send(packet(0x82, [id >> 8, id & 255, ...str(topic), 0]));
  }

  publish(topic, message) {
    const payload = enc.encode(typeof message === 'string' ? message : JSON.stringify(message));
    const t = str(topic);
    const body = new Uint8Array(t.length + payload.length);
    body.set(t); body.set(payload, t.length);
    this._send(packet(0x30, Array.from(body)));
  }

  close() {
    clearInterval(this.pingTimer);
    this.connected = false;
    try { this._send(new Uint8Array([0xe0, 0])); this.ws && this.ws.close(); } catch { /* */ }
  }
}
