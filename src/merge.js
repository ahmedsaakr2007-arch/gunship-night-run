// Draw-call reduction for procedural models. Static opaque meshes under a root
// are baked into one vertex-coloured mesh (colour comes from each source
// material). Animated parts, glass, additive glows and anything with its own
// emissive look are left alone via `keep`, or because they are not plain
// opaque standard materials. Faceted parts keep flat normals, smooth lofts keep
// smooth ones, so the look is unchanged and only the draw count drops.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function eligible(m) {
  const mat = m.material;
  return m.isMesh && !Array.isArray(mat) && mat.isMeshStandardMaterial && !mat.transparent
    && mat.emissive.getHex() === 0 && !m.userData.keep;
}

export function mergeVC(root, { keep = [], rough = 0.6, metal = 0.3 } = {}) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const keepSet = new Set(keep);
  const inKept = (o) => { for (let n = o; n && n !== root; n = n.parent) if (keepSet.has(n)) return true; return false; };
  const list = [];
  root.traverse((o) => { if (o !== root && eligible(o) && !inKept(o)) list.push(o); });
  if (list.length < 2) return null;
  const geos = [];
  for (const m of list) {
    let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    if (m.material.flatShading) g.computeVertexNormals();
    g.deleteAttribute('uv'); g.deleteAttribute('uv1');
    g.clearGroups();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
    const n = g.attributes.position.count;
    const c = m.material.color;
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geos.push(g);
  }
  const merged = new THREE.Mesh(
    mergeGeometries(geos, false),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal })
  );
  for (const m of list) { m.parent.remove(m); m.geometry.dispose(); }
  root.add(merged);
  return merged;
}
