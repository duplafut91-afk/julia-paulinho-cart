// Pós-processamento por vista (tela dividida: cada jogador tem a própria cadeia).
//  leve:     bloom (brilhos) + tonemapping + correção de cor + borrão de velocidade + distorção dos poderes
//  completo: + oclusão de ambiente (GTAO) + antisserrilhado (MSAA) mais forte
// Tudo desligado na qualidade baixa (renderização direta, como antes).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';

// Correção de cor (depois do tonemapping), vinheta, borrão radial de velocidade e distorção
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    saturation: { value: 1.12 },
    contrast: { value: 1.06 },
    tint: { value: new THREE.Color(1, 1, 1) },
    lift: { value: new THREE.Color(0, 0, 0) },
    vignette: { value: 0.28 },
    speed: { value: 0 },       // 0..1 borrão radial nas bordas
    distort: { value: 0 },     // 0..1 onda + aberração cromática (poderes)
    time: { value: 0 },
    flash: { value: 0 },
    flashColor: { value: new THREE.Color(1, 1, 1) },
    darken: { value: 0 },      // tempestade do raio global
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float saturation, contrast, vignette, speed, distort, time, flash, darken;
    uniform vec3 tint, lift, flashColor; varying vec2 vUv;
    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r = length(c);
      if (distort > 0.001) {
        uv += c * sin(r * 28.0 - time * 14.0) * 0.012 * distort;
      }
      vec3 col;
      if (distort > 0.001) {
        vec2 o = c * 0.012 * distort;
        col = vec3(texture2D(tDiffuse, uv + o).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - o).b);
      } else col = texture2D(tDiffuse, uv).rgb;
      // borrão de movimento radial (só nas bordas, centro nítido)
      if (speed > 0.01) {
        float m = smoothstep(0.18, 0.62, r) * speed;
        vec3 acc = col;
        for (int i = 1; i <= 5; i++) acc += texture2D(tDiffuse, uv - c * float(i) * 0.012 * m).rgb;
        col = acc / 6.0;
      }
      col = col * tint + lift;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, saturation);
      col = (col - 0.5) * contrast + 0.5;
      col *= 1.0 - vignette * smoothstep(0.35, 0.85, r);
      col *= 1.0 - darken * 0.55;
      col = mix(col, flashColor, clamp(flash, 0.0, 1.0) * 0.75);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`,
};

// tom de cada tema (leve, para dar identidade sem exagerar)
const THEME_GRADE = {
  tropical: { tint: [1.02, 1.0, 0.97], sat: 1.15 },
  island: { tint: [1.04, 1.0, 0.95], sat: 1.15 },
  urban: { tint: [0.98, 0.97, 1.04], sat: 1.12 },
  metro: { tint: [1.0, 0.96, 1.06], sat: 1.18, lift: [0.01, 0.0, 0.025] },
  volcano: { tint: [1.05, 0.98, 0.94], sat: 1.1 },
  forest: { tint: [0.99, 1.02, 0.97], sat: 1.12 },
  desert: { tint: [1.05, 1.0, 0.92], sat: 1.08 },
  ice: { tint: [0.96, 1.0, 1.05], sat: 1.05 },
};

export function postMode(settings, multi, mobile) {
  const pref = settings.post || 'auto';
  if (pref !== 'auto') return pref;
  if (settings.quality === 'low') return 'off';
  if (settings.quality === 'medium') return 'light';
  return mobile && multi ? 'light' : 'full';
}

export class PostFX {
  constructor(renderer, scene, mode, theme, night) {
    this.renderer = renderer; this.scene = scene; this.mode = mode;
    this.views = [];
    this.grade = THEME_GRADE[theme] || {};
    this.night = night;
    this.enabled = mode !== 'off' && renderer.capabilities.isWebGL2;
  }

  _make(camera) {
    const r = this.renderer;
    const samples = this.mode === 'full' ? 4 : 2;
    const rt = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples });
    const comp = new EffectComposer(r, rt);
    comp.setPixelRatio(r.getPixelRatio());
    const rp = new RenderPass(this.scene, camera);
    comp.addPass(rp);
    let ao = null;
    if (this.mode === 'full') {
      ao = new GTAOPass(this.scene, camera, 16, 16);
      ao.output = GTAOPass.OUTPUT.Default;
      ao.blendIntensity = 0.85;
      ao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.5, thickness: 1, scale: 1, samples: 12 });
      ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
      comp.addPass(ao);
    }
    const bloom = new UnrealBloomPass(new THREE.Vector2(16, 16), this.night ? 0.55 : 0.28, 0.45, this.night ? 0.75 : 1.6);
    comp.addPass(bloom);
    comp.addPass(new OutputPass());
    const grade = new ShaderPass(GradeShader);
    const G = this.grade;
    if (G.tint) grade.uniforms.tint.value.setRGB(...G.tint);
    if (G.lift) grade.uniforms.lift.value.setRGB(...G.lift);
    grade.uniforms.saturation.value = G.sat || 1.12;
    comp.addPass(grade);
    return { comp, rp, ao, bloom, grade, w: 0, h: 0, pr: 0 };
  }

  // desenha a vista i (vp em pixels CSS, como o setViewport do renderer)
  render(i, camera, vp, params = {}) {
    let v = this.views[i];
    if (!v) v = this.views[i] = this._make(camera);
    const r = this.renderer;
    const pr = r.getPixelRatio();
    if (v.w !== vp.w || v.h !== vp.h || v.pr !== pr) {
      v.w = vp.w; v.h = vp.h; v.pr = pr;
      v.comp.setPixelRatio(pr);
      v.comp.setSize(vp.w, vp.h);
      if (v.ao) v.ao.setSize(Math.floor(vp.w * pr * 0.5), Math.floor(vp.h * pr * 0.5)); // AO em meia resolução
    }
    v.rp.camera = camera;
    if (v.ao) v.ao.camera = camera;
    const u = v.grade.uniforms;
    u.speed.value = params.speed || 0;
    u.distort.value = params.distort || 0;
    u.time.value = params.time || 0;
    u.flash.value = params.flash || 0;
    if (params.flashColor !== undefined) u.flashColor.value.setHex(params.flashColor);
    u.darken.value = params.darken || 0;
    r.setViewport(vp.x, vp.y, vp.w, vp.h);
    r.setScissor(vp.x, vp.y, vp.w, vp.h);
    r.setScissorTest(true);
    v.comp.render();
  }

  dispose() {
    for (const v of this.views) {
      v.comp.renderTarget1.dispose(); v.comp.renderTarget2.dispose();
      for (const p of v.comp.passes) if (p.dispose) p.dispose();
    }
    this.views = [];
  }
}
