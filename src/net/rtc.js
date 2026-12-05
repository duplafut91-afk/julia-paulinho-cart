// Canal WebRTC (DataChannel) entre os dois celulares, sinalizado pelo broker MQTT.
// Usa um canal não-confiável/não-ordenado: para controles, o pacote mais novo é o que importa.
import { ICE_SERVERS } from './protocol.js';

export class RtcLink {
  // role: 'offer' (controle) | 'answer' (jogo); sendSignal(obj) envia pela sinalização
  constructor(role, sendSignal, { onOpen = null, onMessage = null, onClose = null } = {}) {
    this.role = role; this.sendSignal = sendSignal;
    this.onOpen = onOpen; this.onMessage = onMessage; this.onClose = onClose;
    this.open = false;
    this.pendingIce = [];
    if (typeof RTCPeerConnection === 'undefined') { this.unsupported = true; return; }
    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    this.pc = pc;
    pc.onicecandidate = (e) => { if (e.candidate) this.sendSignal({ ice: e.candidate.toJSON ? e.candidate.toJSON() : e.candidate }); };
    pc.onconnectionstatechange = () => {
      if (['failed', 'closed', 'disconnected'].includes(pc.connectionState) && this.open) { this.open = false; if (this.onClose) this.onClose(); }
    };
    if (role === 'offer') {
      this._setupChannel(pc.createDataChannel('in', { ordered: false, maxRetransmits: 0 }));
      pc.createOffer().then((o) => pc.setLocalDescription(o)).then(() => this.sendSignal({ sdp: pc.localDescription.toJSON ? pc.localDescription.toJSON() : pc.localDescription })).catch(() => {});
    } else {
      pc.ondatachannel = (e) => this._setupChannel(e.channel);
    }
  }

  _setupChannel(ch) {
    this.ch = ch;
    ch.onopen = () => { this.open = true; if (this.onOpen) this.onOpen(); };
    ch.onclose = () => { if (this.open) { this.open = false; if (this.onClose) this.onClose(); } };
    ch.onmessage = (e) => { if (this.onMessage) { try { this.onMessage(JSON.parse(e.data)); } catch { /* ignora */ } } };
  }

  async handleSignal(sig) {
    if (!this.pc) return;
    const pc = this.pc;
    try {
      if (sig.sdp) {
        await pc.setRemoteDescription(sig.sdp);
        for (const c of this.pendingIce) await pc.addIceCandidate(c).catch(() => {});
        this.pendingIce = [];
        if (sig.sdp.type === 'offer') {
          const ans = await pc.createAnswer();
          await pc.setLocalDescription(ans);
          this.sendSignal({ sdp: pc.localDescription.toJSON ? pc.localDescription.toJSON() : pc.localDescription });
        }
      } else if (sig.ice) {
        if (pc.remoteDescription) await pc.addIceCandidate(sig.ice).catch(() => {});
        else this.pendingIce.push(sig.ice);
      }
    } catch { /* falha de negociação: segue pelo broker */ }
  }

  send(obj) {
    if (!this.open || !this.ch || this.ch.readyState !== 'open') return false;
    try { this.ch.send(JSON.stringify(obj)); return true; } catch { return false; }
  }

  close() { try { this.ch && this.ch.close(); this.pc && this.pc.close(); } catch { /* */ } this.open = false; }
}
