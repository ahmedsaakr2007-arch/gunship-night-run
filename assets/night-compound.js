/* Night Run: practical lighting for the enemy installation.
 *
 * The base is lit at night by instanced emissive pools and beacons held on
 * world.nightLights. The enemy compound had none of that, so from the air it
 * read as a black hole in the middle of the desert. This module re-uses the
 * same pool mesh and beacon material the apron lamps use and places them on
 * each target, so the installation reads at night without a second light pass
 * or any extra shader work.
 */
(() => {
  const LOG = [];
  const seen = new WeakSet();
  const report = () => {
    if (LOG.length) console.log('night-compound: ' + LOG.join('; '));
  };

  function placePool(scene, nl, x, z, groundY, scale) {
    const src = nl.airPool;
    if (!src) return false;
    const pool = src.clone();
    if (pool.isInstancedMesh) {
      pool.count = 1;
      const m = pool.instanceMatrix.array;
      m.fill(0);
      m[0] = 1; m[5] = 1; m[10] = 1; m[15] = 1;
      pool.instanceMatrix.needsUpdate = true;
      if (pool.computeBoundingSphere) pool.computeBoundingSphere();
    }
    pool.position.set(x, groundY + 0.06, z);
    pool.scale.multiplyScalar(scale);
    pool.visible = true;
    pool.renderOrder = 2;
    pool.frustumCulled = false;
    pool.userData.nightCompound = true;
    scene.add(pool);
    LOG.push('pool ' + (pool.isInstancedMesh?'inst':'mesh') + ' scale=' + pool.scale.x.toFixed(2) + ' mat=' + (pool.material && pool.material.type) + ' blend=' + (pool.material && pool.material.blending) + ' map=' + !!(pool.material && pool.material.map));
    return true;
  }

  function placeBeacon(scene, nl, x, y, z) {
    const src = nl.beaconInst || (nl.beacons && nl.beacons[0]);
    if (!src || typeof src.clone !== 'function') return false;
    const b = src.clone();
    if (b.isInstancedMesh) {
      b.count = 1;
      const m = b.instanceMatrix.array;
      m.fill(0);
      m[0] = 1; m[5] = 1; m[10] = 1; m[15] = 1;
      b.instanceMatrix.needsUpdate = true;
    }
    b.position.set(x, y, z);
    b.visible = true;
    b.frustumCulled = false;
    b.userData.nightCompound = true;
    scene.add(b);
    LOG.push('beacon ' + b.type + ' scale=' + b.scale.x.toFixed(2));
    return true;
  }

  function tuneLights(w) {
    if (!w || !w.hemi || !w.sun || w.__nightTuned) return;
    w.__nightTuned = true;
    w.hemi.intensity = Math.max(w.hemi.intensity, 0.52);
    w.sun.intensity = Math.max(w.sun.intensity, 1.02);
    LOG.push('lights hemi=' + w.hemi.intensity.toFixed(2) + ' moon=' + w.sun.intensity.toFixed(2));
  }

  function patch() {
    const api = window.GUNSHIP;
    if (!api || !api.game) return;
    const g = api.game;
    const w = g.world;
    const nl = w && w.nightLights;
    tuneLights(w);
    if (!nl || !g.targets || !g.targets.length || !g.scene) return;
    for (const t of g.targets) {
      if (seen.has(t)) continue;
      seen.add(t);
      const p = t.group.position;
      const gy = w.groundHeight ? w.groundHeight(p.x, p.z) : 0;
      const already = g.scene.children.some(
        (c) => c.userData.nightCompound && c.userData.tx === p.x && c.userData.tz === p.z
      );
      if (already) continue;
      let pools = 0;
      for (const [dx, dz, sc] of [[0, 0, 3.1], [17, 11, 2.1], [-15, -13, 2.1]]) {
        if (placePool(g.scene, nl, p.x + dx, p.z + dz, w.groundHeight ? w.groundHeight(p.x + dx, p.z + dz) : gy, sc)) pools++;
      }
      const okBeacon = placeBeacon(g.scene, nl, p.x, gy + 8.5, p.z);
      for (const c of g.scene.children) {
        if (c.userData.nightCompound && c.userData.tx === undefined) { c.userData.tx = p.x; c.userData.tz = p.z; }
      }
      LOG.push(`${t.type}@${p.x.toFixed(0)},${p.z.toFixed(0)} pools=${pools} beacon=${okBeacon}`);
      report();
    }
  }

  setInterval(patch, 400);
  window.addEventListener('load', patch);
})();
