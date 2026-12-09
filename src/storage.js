// Persistência de configurações e recordes (localStorage)
const KEY = 'turbokart.settings.v1';
const REC_KEY = 'turbokart.records.v1';

export const DEFAULT_SETTINGS = {
  masterVolume: 0.8,
  musicVolume: 0.55,
  sfxVolume: 0.9,
  quality: null,            // low | medium | high (null = escolhido automaticamente pelo aparelho)
  shadows: 'auto',
  post: 'auto',             // efeitos de tela: auto | off | light (bloom, cor) | full (+ oclusão de ambiente)          // auto | off (sombra simples) | low (reais) | high (reais suaves)
  splitLayout: 'auto',      // tela dividida: auto | side (lado a lado) | stack (em cima/embaixo)
  dynamicResolution: true,  // ajusta a resolução para manter a fluidez
  showFps: false,
  cameraDistance: 1.0,      // multiplicador
  deadzone: 0.15,
  steerCurve: 1.3,          // expoente da curva de resposta do analógico
  vibration: true,
  difficulty: 'normal',     // easy | normal | hard
  laps: 3,
  bindings: {},             // por id de controle: { profile, actions }
  keyboard: null,
  lastCharacter: 0,
  lastBody: 0,
  players: 1,               // 1 ou 2 jogadores
  p2Character: 1,
  p2Body: 2,
};

// Celular/tablet? (iPhone, iPad, Android) — usado para escolher padrões leves
export function isMobileDevice() {
  const ua = navigator.userAgent || '';
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return /iPhone|iPad|iPod|Android|Mobile/i.test(ua) || iPadOS;
}

function deepMerge(base, extra) {
  const out = Array.isArray(base) ? [...base] : { ...base };
  if (!extra || typeof extra !== 'object') return out;
  for (const k of Object.keys(extra)) {
    const v = extra[k];
    if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
      out[k] = deepMerge(base[k], v);
    } else out[k] = v;
  }
  return out;
}

export function loadSettings() {
  let s;
  try {
    const raw = localStorage.getItem(KEY);
    s = deepMerge(DEFAULT_SETTINGS, raw ? JSON.parse(raw) : {});
  } catch (e) {
    console.warn('Falha ao carregar configurações', e);
    s = deepMerge(DEFAULT_SETTINGS, {});
  }
  if (!s.quality) s.quality = isMobileDevice() ? 'medium' : 'high';
  return s;
}

export function saveSettings(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { console.warn(e); }
}

export function loadRecords() {
  try { return JSON.parse(localStorage.getItem(REC_KEY) || '{}'); } catch { return {}; }
}
export function saveRecords(r) {
  try { localStorage.setItem(REC_KEY, JSON.stringify(r)); } catch (e) { console.warn(e); }
}
