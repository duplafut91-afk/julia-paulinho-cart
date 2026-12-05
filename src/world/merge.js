// Junta malhas estáticas que usam o mesmo material numa única malha.
// Reduz drasticamente as chamadas de desenho (o maior custo do WebGL em celulares).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function mergeStatic(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map();
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.visible || o.userData.noMerge) return;
    if (Array.isArray(o.material) || o.geometry.morphAttributes.position) return;
    const g = o.geometry;
    const attrs = Object.keys(g.attributes).sort().join(',');
    const key = `${o.material.uuid}|${attrs}|${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}|${o.renderOrder}`;
    let b = buckets.get(key);
    if (!b) { b = []; buckets.set(key, b); }
    b.push(o);
  });
  let removed = 0;
  for (const list of buckets.values()) {
    if (list.length < 2) continue;
    const geos = list.map((o) => {
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      g.clearGroups();
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
      return g;
    });
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) continue;
    const src = list[0];
    const m = new THREE.Mesh(merged, src.material);
    m.castShadow = src.castShadow; m.receiveShadow = src.receiveShadow; m.renderOrder = src.renderOrder;
    root.add(m);
    for (const o of list) { o.parent.remove(o); removed++; }
  }
  return removed;
}

// Troca materiais PBR (MeshStandard) por Lambert, bem mais baratos de sombrear em GPUs de celular.
const lambertCache = new Map();
export function simplifyMaterials(root) {
  const conv = (m) => {
    if (!m || !m.isMeshStandardMaterial) return m;
    let l = lambertCache.get(m.uuid);
    if (!l) {
      l = new THREE.MeshLambertMaterial({
        color: m.color, map: m.map, emissive: m.emissive, emissiveMap: m.emissiveMap, emissiveIntensity: m.emissiveIntensity,
        transparent: m.transparent, opacity: m.opacity, side: m.side, vertexColors: m.vertexColors, fog: m.fog,
        depthWrite: m.depthWrite, alphaTest: m.alphaTest, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor,
      });
      // mantém a referência ao original (o jogo pode alterar a cor/emissão do original)
      l.userData.src = m;
      lambertCache.set(m.uuid, l);
    }
    return l;
  };
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.material = Array.isArray(o.material) ? o.material.map(conv) : conv(o.material);
  });
}
