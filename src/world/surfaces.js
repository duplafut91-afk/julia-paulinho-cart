// Superfícies: cada uma muda aderência, velocidade, aceleração, resposta da direção,
// trepidação, partículas e som. Usado pela física, pelos efeitos e pelo áudio.
//  grip   : quão rápido o pneu "mata" o deslizamento lateral (maior = mais preso)
//  top    : multiplicador da velocidade máxima
//  accel  : multiplicador da aceleração (gelo patina)
//  drag   : resistência extra (desacelera sem acelerador)
//  steer  : resposta da direção
//  rough  : trepidação da suspensão
//  offroadAffected: o atributo "offroad" do kart reduz a perda de velocidade
export const SURFACES = {
  road:     { grip: 20, top: 1.0,  accel: 1.0,  drag: 0,    steer: 1.0,  rough: 0.05, fx: null,     color: 0x9a9aa4, offroadAffected: false },
  dirt:     { grip: 11, top: 0.86, accel: 0.9,  drag: 0.25, steer: 0.95, rough: 0.45, fx: 'dust',   color: 0xa87a4a, offroadAffected: true },
  grass:    { grip: 9,  top: 0.62, accel: 0.75, drag: 0.7,  steer: 0.88, rough: 0.55, fx: 'grass',  color: 0x6a9a3a, offroadAffected: true },
  sand:     { grip: 7,  top: 0.64, accel: 0.7,  drag: 0.9,  steer: 0.84, rough: 0.4,  fx: 'sand',   color: 0xe6cf98, offroadAffected: true },
  snow:     { grip: 5.5,top: 0.68, accel: 0.72, drag: 0.65, steer: 0.82, rough: 0.35, fx: 'snow',   color: 0xf4f8ff, offroadAffected: true },
  ice:      { grip: 1.7,top: 1.0,  accel: 0.55, drag: 0.02, steer: 0.72, rough: 0.02, fx: 'ice',    color: 0xd8f4ff, offroadAffected: false },
  puddle:   { grip: 8,top: 0.86, accel: 0.85, drag: 0.45, steer: 0.9,  rough: 0.2,  fx: 'splash', color: 0xbfe8ff, offroadAffected: false },
  rock:     { grip: 9,  top: 0.6,  accel: 0.75, drag: 0.6,  steer: 0.88, rough: 0.6,  fx: 'dust',   color: 0x5a4440, offroadAffected: true },
  pavement: { grip: 12, top: 0.62, accel: 0.8,  drag: 0.5,  steer: 0.92, rough: 0.3,  fx: 'dust',   color: 0x8a8a94, offroadAffected: true },
};

export const surf = (id) => SURFACES[id] || SURFACES.road;

// Superfícies que levantam poeira/neve/água (para o áudio e os efeitos)
export const isLoose = (id) => id === 'dirt' || id === 'grass' || id === 'sand' || id === 'snow' || id === 'rock' || id === 'pavement';
