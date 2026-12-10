// Player weapons: 30mm chaingun (heat limited), unguided rockets, laser guided
// missiles, flares. Owns hit detection against targets and the world.

import * as THREE from 'three';
import { GUN, ROCKETS, MISSILES, FLARES, AIM } from './config.js';

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();

function segmentSphere(origin, dir, center, radius) {
  // returns distance along dir to first hit, or -1
  _v.subVectors(center, origin);
  const tca = _v.dot(dir);
  if (tca < 0) return -1;
  const d2 = _v.lengthSq() - tca * tca;
  const r2 = radius * radius;
  if (d2 > r2) return -1;
  const thc = Math.sqrt(r2 - d2);
  return tca - thc;
}

// Air-to-air round for the jets. Kept here, not in config.js, so the scoring
// layer's config stays untouched. Reported to scoring as weapon 'missile'.
export const AAM = {
  count: 4,
  speed: 330,
  turnRate: 4.6,
  damage: 150,
  splash: 12,
  cooldown: 1.4,
  range: 900,
  cone: 0.5,                // radians off the aim ray that still acquires a jet
};

export const SELECTABLE = ['rockets', 'missiles', 'aam'];

export class Weapons {
  constructor({ scene, fx, world, heli, camera, audio }) {
    this.scene = scene;
    this.fx = fx;
    this.world = world;
    this.heli = heli;
    this.camera = camera;
    this.audio = audio;

    this.gunHeat = 0;
    this.overheated = false;
    this.gunCooldown = 0;
    this.ammo = GUN.ammo;
    this.rockets = ROCKETS.count;
    this.missiles = MISSILES.count;
    this.flares = FLARES.count;
    this.aam = AAM.count;
    this.aamCooldown = 0;
    this.selected = 'rockets';
    this.rocketCooldown = 0;
    this.rocketSalvoLeft = 0;
    this.rocketSalvoTimer = 0;
    this.missileCooldown = 0;
    this.flareCooldown = 0;
    this.laseProgress = 0;
    this.lockTarget = null;
    this.projectiles = [];
    this.activeFlares = [];
    this.onEvent = () => {};
    this.onHitFeedback = () => {};
    this.shotsThisFrame = 0;
    this.hitsThisFrame = 0;
    this.tracerFrom = new THREE.Vector3();
    this.buildProjectileMeshes();
  }

  buildProjectileMeshes() {
    const rocketGeo = new THREE.CylinderGeometry(0.13, 0.13, 1.5, 6);
    rocketGeo.rotateX(Math.PI / 2);
    const rocketMat = new THREE.MeshBasicMaterial({ color: 0xffb066, toneMapped: false });
    const missileGeo = new THREE.CylinderGeometry(0.16, 0.2, 2.4, 8);
    missileGeo.rotateX(Math.PI / 2);
    const missileMat = new THREE.MeshStandardMaterial({
      color: 0x2a2f38, roughness: 0.6, metalness: 0.5, emissive: 0x331100, emissiveIntensity: 1,
    });
    this.rocketGeo = rocketGeo;
    this.rocketMat = rocketMat;
    this.missileGeo = missileGeo;
    this.missileMat = missileMat;
  }

  reset() {
    this.gunHeat = 0;
    this.overheated = false;
    this.ammo = GUN.ammo;
    this.rockets = ROCKETS.count;
    this.missiles = MISSILES.count;
    this.flares = FLARES.count;
    this.aam = AAM.count;
    this.aamCooldown = 0;
    this.selected = 'rockets';
    this.laseProgress = 0;
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles.length = 0;
    this.activeFlares.length = 0;
  }

  // show a round on the aircraft for every round still in the magazine
  syncRacks() {
    const h = this.heli;
    if (h.rocketRounds) for (let i = 0; i < h.rocketRounds.length; i++) h.rocketRounds[i].mesh.visible = i < this.rockets;
    if (h.aamRounds) for (let i = 0; i < h.aamRounds.length; i++) h.aamRounds[i].mesh.visible = i < this.aam;
    if (h.missileRounds) for (let i = 0; i < h.missileRounds.length; i++) h.missileRounds[i].mesh.visible = i < this.missiles;
  }

  get gunReady() { return !this.overheated && this.gunCooldown <= 0 && this.ammo > 0; }

  /* --------------------------------------------------------------- aiming */

  aimRay(aimNdc) {
    // Build a world ray from the camera through the reticle position.
    const cam = this.camera;
    const origin = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld);
    const dir = new THREE.Vector3(aimNdc.x, aimNdc.y, 0.5).unproject(cam).sub(origin).normalize();
    return { origin, dir };
  }

  resolveAimPoint(aimNdc) {
    const { origin, dir } = this.aimRay(aimNdc);
    const hit = this.world.raycast(origin, dir, 1200);
    const dist = hit ? hit.distance : 700;
    return origin.clone().addScaledVector(dir, dist);
  }

  /* ------------------------------------------------------------------ gun */

  fireGun(dt, aimNdc, targets, ctx) {
    this.gunCooldown -= dt;
    if (!this.gunReady) return;
    const rate = 1 / GUN.rate;
    let shots = 0;
    while (this.gunCooldown <= 0 && this.ammo > 0 && !this.overheated && shots < 6) {
      this.gunCooldown += rate;
      this.shootOne(aimNdc, targets, ctx);
      this.ammo -= 1;
      shots += 1;
      this.gunHeat = Math.min(GUN.overheatLock, this.gunHeat + GUN.heatPerShot);
      if (this.gunHeat >= GUN.overheatLock) {
        this.overheated = true;
        this.audio?.overheat();
      }
    }
    if (this.gunCooldown < -rate * 3) this.gunCooldown = -rate * 3;
  }

  shootOne(aimNdc, targets, ctx) {
    const muzzle = this.heli.muzzleWorld(this.tracerFrom);
    const aim = this.resolveAimPoint(aimNdc);

    // aim assist: if a target is locked, bias the shot onto it
    if (this.lockTarget && this.lockTarget.alive) {
      const lp = this.lockTarget.lockPoint(_v3);
      aim.lerp(lp, 0.9);
    }
    const dir = _v.subVectors(aim, muzzle).normalize().clone();
    // spread
    dir.x += (Math.random() - 0.5) * GUN.spread * 2;
    dir.y += (Math.random() - 0.5) * GUN.spread * 2;
    dir.z += (Math.random() - 0.5) * GUN.spread * 2;
    dir.normalize();

    // nearest target hit
    let best = null;
    let bestDist = GUN.range;
    for (const t of targets) {
      if (!t.alive) continue;
      const d = segmentSphere(muzzle, dir, t.lockPoint(_v2), t.radius);
      if (d >= 0 && d < bestDist) { bestDist = d; best = t; }
    }
    const worldHit = this.world.raycast(muzzle, dir, best ? Math.min(bestDist, GUN.range) : GUN.range);

    let endPoint;
    if (best) {
      endPoint = muzzle.clone().addScaledVector(dir, bestDist);
      const res = best.damage(GUN.damage, endPoint, 'gun');
      this.fx.impact(endPoint, dir.clone().negate(), 0.7);
      this.fx.playerTracers.fire(muzzle, endPoint, { color: 0xffe0a0, life: 0.06, width: 1 });
      this.onEvent({ type: 'shotHit', weapon: 'gun', target: best, damage: GUN.damage, killed: res.killed });
      this.onHitFeedback(best, res);
      if (res.killed) best.destroy('gun', ctx);
    } else if (worldHit) {
      endPoint = worldHit.point;
      this.fx.impact(endPoint, worldHit.normal, 0.8);
      this.fx.playerTracers.fire(muzzle, endPoint, { color: 0xffe0a0, life: 0.06, width: 1 });
    } else {
      endPoint = muzzle.clone().addScaledVector(dir, GUN.range);
      this.fx.playerTracers.fire(muzzle, endPoint, { color: 0xffe0a0, life: 0.06, width: 1 });
    }
    this.fx.muzzleFlash(muzzle, dir);
    this.audio?.gun();
    this.onEvent({ type: 'shotFired', weapon: 'gun', rounds: 1 });
  }

  /* --------------------------------------------------------------- rockets */

  fireRockets(aimNdc, targets, ctx) {
    if (this.rockets <= 0 || this.rocketCooldown > 0) return false;
    const salvo = Math.min(ROCKETS.salvo, this.rockets);
    this.rocketSalvoLeft = salvo;
    this.rocketSalvoTimer = 0;
    this.rocketCooldown = ROCKETS.cooldown;
    this._lastAim = aimNdc.clone ? aimNdc.clone() : { ...aimNdc };
    this.audio?.rocket();
    return true;
  }

  spawnRocket(aimNdc, ctx) {
    const aim = this.resolveAimPoint(aimNdc);
    // launch from the tube that is actually loaded, so the pod empties visibly
    const rack = this.heli.rocketRounds?.[this.rockets - 1];
    const from = this.heli.group.localToWorld(rack ? rack.local.clone() : new THREE.Vector3(2.4, -0.5, 1.4));
    const dir = new THREE.Vector3().subVectors(aim, from).normalize();
    dir.x += (Math.random() - 0.5) * 0.05;
    dir.y += (Math.random() - 0.5) * 0.05;
    const mesh = new THREE.Mesh(this.rocketGeo, this.rocketMat);
    mesh.position.copy(from);
    mesh.lookAt(from.clone().add(dir));
    this.scene.add(mesh);
    this.projectiles.push({
      kind: 'rocket', mesh, pos: from.clone(), vel: dir.multiplyScalar(ROCKETS.speed),
      life: 6, damage: ROCKETS.damage, splash: ROCKETS.splash,
    });
    this.rockets -= 1;
    this.fx.muzzleFlash(from, dir.clone());
    this.onEvent({ type: 'shotFired', weapon: 'rocket', rounds: 1 });
  }

  /* --------------------------------------------------------------- missiles */

  fireMissile(target, ctx) {
    if (this.missiles <= 0 || this.missileCooldown > 0 || !target || !target.alive) return false;
    if (this.laseProgress < 1) return false;
    const rail = this.heli.missileRounds?.[this.missiles - 1];
    const from = this.heli.group.localToWorld(rail ? rail.local.clone() : new THREE.Vector3(2.4, -0.4, 0.4));
    const dir = new THREE.Vector3(0, 0, 1).applyQuaternion(this.heli.group.quaternion).normalize();
    const mesh = new THREE.Mesh(this.missileGeo, this.missileMat);
    mesh.position.copy(from);
    this.scene.add(mesh);
    this.projectiles.push({
      kind: 'missile', mesh, pos: from.clone(), vel: dir.multiplyScalar(MISSILES.speed * 0.4),
      life: 9, damage: MISSILES.damage, splash: MISSILES.splash, target,
    });
    this.missiles -= 1;
    this.missileCooldown = MISSILES.cooldown;
    this.laseProgress = 0;
    this.audio?.missile();
    this.onEvent({ type: 'shotFired', weapon: 'missile', rounds: 1 });
    return true;
  }

  /* ------------------------------------------------------------ air-to-air */

  // nearest jet or drone inside a cone around the aim ray
  airTarget(aimNdc, targets) {
    const aim = this.aimRay(aimNdc);
    let best = null;
    let bestAngle = AAM.cone;
    for (const t of targets) {
      if (!t.alive || (t.type !== 'jet' && t.type !== 'drone')) continue;
      const to = _v.subVectors(t.lockPoint(_v2), aim.origin);
      const dist = to.length();
      if (dist > AAM.range) continue;
      const ang = Math.acos(Math.min(1, to.normalize().dot(aim.dir)));
      if (ang < bestAngle) { bestAngle = ang; best = t; }
    }
    if (best) return best;
    // nothing under the reticle (a mouse sits on a button, a thumb is off the
    // aim area): fall back to the nearest air target in front of the nose
    const fwd = this.heli.forward(_v3);
    const o = this.heli.group.position;
    let bestD = AAM.range;
    for (const t of targets) {
      if (!t.alive || (t.type !== 'jet' && t.type !== 'drone')) continue;
      const to = _v.subVectors(t.lockPoint(_v2), o);
      const dist = to.length();
      if (dist > bestD) continue;
      const flat = Math.hypot(to.x, to.z) || 1;
      const cos = (to.x * fwd.x + to.z * fwd.z) / flat;
      if (cos > Math.cos(0.75)) { bestD = dist; best = t; }
    }
    return best;
  }

  fireAam(aimNdc, targets) {
    if (this.aam <= 0 || this.aamCooldown > 0) return false;
    const target = this.airTarget(aimNdc, targets);
    if (!target) return false;
    const rail = this.heli.aamRounds?.[this.aam - 1];
    const from = this.heli.group.localToWorld(rail ? rail.local.clone() : new THREE.Vector3(3.2, 0, 1.4));
    const dir = new THREE.Vector3().subVectors(target.lockPoint(new THREE.Vector3()), from).normalize();
    const mesh = new THREE.Mesh(this.missileGeo, this.missileMat);
    mesh.scale.set(0.6, 0.6, 0.8);
    mesh.position.copy(from);
    this.scene.add(mesh);
    this.projectiles.push({
      kind: 'missile', air: true, mesh, pos: from.clone(), vel: dir.multiplyScalar(AAM.speed * 0.6),
      life: 6, damage: AAM.damage, splash: AAM.splash, target,
    });
    this.aam -= 1;
    this.aamCooldown = AAM.cooldown;
    this.audio?.missile();
    this.onEvent({ type: 'shotFired', weapon: 'missile', rounds: 1 });
    return true;
  }

  /* ----------------------------------------------------------------- flares */

  dropFlares() {
    if (this.flares <= 0 || this.flareCooldown > 0) return false;
    this.flares -= 1;
    this.flareCooldown = FLARES.cooldown;
    const p = this.heli.group.position.clone();
    p.y -= 2;
    this.fx.flareBurst(p);
    this.activeFlares.push({ pos: p, life: FLARES.duration });
    this.audio?.flare();
    this.onEvent({ type: 'flareUsed', remaining: this.flares });
    return true;
  }

  decoyPoint() {
    let best = null;
    for (const f of this.activeFlares) {
      if (!best || f.life > best.life) best = f;
    }
    return best ? best.pos : null;
  }

  /* ---------------------------------------------------------------- update */

  update(dt, targets, ctx) {
    // heat
    if (this.gunHeat > 0) {
      this.gunHeat = Math.max(0, this.gunHeat - GUN.coolRate * dt);
    }
    if (this.overheated && this.gunHeat <= GUN.resumeHeat) this.overheated = false;

    this.syncRacks();
    if (this.rocketCooldown > 0) this.rocketCooldown -= dt;
    if (this.missileCooldown > 0) this.missileCooldown -= dt;
    if (this.aamCooldown > 0) this.aamCooldown -= dt;
    if (this.flareCooldown > 0) this.flareCooldown -= dt;

    // rocket salvo drip
    if (this.rocketSalvoLeft > 0) {
      this.rocketSalvoTimer -= dt;
      if (this.rocketSalvoTimer <= 0) {
        this.rocketSalvoTimer = ROCKETS.interval;
        this.rocketSalvoLeft -= 1;
        this.spawnRocket(this._lastAim, ctx);
      }
    }

    // laser designator progress
    if (this.lockTarget && this.lockTarget.alive) {
      this.laseProgress = Math.min(1, this.laseProgress + dt / MISSILES.laseTime);
    } else {
      this.laseProgress = 0;
    }

    // flares
    for (const f of this.activeFlares) f.life -= dt;
    this.activeFlares = this.activeFlares.filter((f) => f.life > 0);

    // projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.kind === 'missile') {
        if (p.target && p.target.alive) {
          // lofted profile: glide down onto the target instead of diving at it,
          // so the missile clears the skyline and still converges on impact
          const aim = p.target.lockPoint(_v2).clone();
          const dist = aim.distanceTo(p.pos);
          if (!p.air) aim.y = Math.max(aim.y, Math.min(70, dist * 0.35));
          const want = aim.sub(p.pos).normalize();
          const cur = p.vel.clone().normalize();
          const angle = cur.angleTo(want);
          const maxStep = (p.air ? AAM.turnRate : MISSILES.turnRate) * dt;
          const t = angle > 1e-5 ? Math.min(1, maxStep / angle) : 1;
          cur.lerp(want, t).normalize().multiplyScalar(p.air ? AAM.speed : MISSILES.speed);
          p.vel.copy(cur);
        } else {
          p.vel.multiplyScalar(1 + dt * 0.6);
        }
      } else {
        p.vel.y -= ROCKETS.gravity * dt;
      }
      const prev = p.pos.clone();
      const step = _v3.copy(p.vel).multiplyScalar(dt);
      const next = prev.clone().add(step);
      p.pos.copy(next);
      p.mesh.position.copy(next);
      p.mesh.lookAt(next.clone().add(p.vel));
      if (p.kind === 'missile') {
        this.fx.fire.spawn({
          position: next, velocity: { x: 0, y: 0, z: 0 },
          color: { r: 1, g: 0.72, b: 0.4 }, size: 1.9, life: 0.18, drag: 3,
        });
        this.fx.smoke.spawn({
          position: next, velocity: { x: 0, y: 0.6, z: 0 }, color: { r: 0.22, g: 0.21, b: 0.2 },
          size: 2.4, alpha: 0.4, life: 0.9, drag: 1.5, grow: 2.4,
        });
      } else {
        this.fx.fire.spawn({
          position: next, velocity: { x: 0, y: 0, z: 0 },
          color: { r: 1, g: 0.6, b: 0.28 }, size: 1.5, life: 0.12, drag: 4,
        });
      }

      // swept hit test: a 260 m/s missile covers ~9 m per frame and would
      // tunnel straight through a 4 m target with a point check
      const segLen = step.length();
      const segDir = segLen > 1e-5 ? step.clone().normalize() : _v2.set(0, 0, 1).clone();
      let hitTarget = null;
      let hitDist = Infinity;
      for (const t of targets) {
        if (!t.alive) continue;
        const d = segmentSphere(prev, segDir, t.lockPoint(_v2), t.radius + 2.2);
        if (d >= 0 && d <= segLen && d < hitDist) { hitDist = d; hitTarget = t; }
      }
      // proximity fuze: a guided missile detonates on a close pass, not only
      // on a direct sphere intersection
      if (!hitTarget && p.kind === 'missile') {
        let closest = Infinity;
        let closestT = null;
        for (const t of targets) {
          if (!t.alive) continue;
          const d = next.distanceTo(t.lockPoint(_v2));
          if (d < 20 && d < closest) { closest = d; closestT = t; }
        }
        if (closestT) { hitTarget = closestT; hitDist = segLen; }
      }
      const groundT = segDir.y < -1e-4 ? (0.4 - prev.y) / segDir.y : -1;
      const ground = groundT >= 0 && groundT <= segLen;
      const worldHit = !ground && !hitTarget
        ? this.world.raycast(prev, segDir, segLen)
        : null;

      if (hitTarget || ground || worldHit || p.life <= 0) {
        const impact = hitTarget
          ? prev.clone().addScaledVector(segDir, Math.max(0, hitDist))
          : (ground ? prev.clone().addScaledVector(segDir, Math.max(0, groundT))
            : (worldHit ? worldHit.point : next));
        this.fx.explosion(impact, p.kind === 'missile' ? 1.9 : 1.25);
        this.audio?.explosion(p.kind === 'missile' ? 0.8 : 0.5);
        if (hitTarget) {
          const res = hitTarget.damage(p.damage, impact, p.kind);
          this.onEvent({ type: 'shotHit', weapon: p.kind, target: hitTarget, damage: p.damage, killed: res.killed });
          this.onHitFeedback(hitTarget, res);
          if (res.killed) hitTarget.destroy(p.kind, ctx);
        }
        this.splash(impact, p.splash, p.kind === 'missile' ? 60 : 40, targets, ctx, hitTarget);
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }
  }

  splash(point, radius, damage, targets, ctx, exclude) {
    for (const t of targets) {
      if (!t.alive || t === exclude) continue;
      const d = t.lockPoint(_v2).distanceTo(point);
      if (d < radius) {
        const falloff = 1 - d / radius;
        const res = t.damage(damage * falloff, point, 'splash');
        if (res.killed) t.destroy('splash', ctx);
      }
    }
  }
}
