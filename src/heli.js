// Attack helicopter: procedural model, arcade flight model, chase camera.

import * as THREE from 'three';
import { HELI, CAMERA, WORLD } from './config.js';

const DEG = Math.PI / 180;

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color, roughness: opts.rough == null ? 0.72 : opts.rough,
    metalness: opts.metal == null ? 0.35 : opts.metal,
    emissive: opts.emissive == null ? 0x000000 : opts.emissive,
    emissiveIntensity: opts.emissiveIntensity == null ? 1 : opts.emissiveIntensity,
  });
}

export class Helicopter {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.rotation.order = 'YXZ';
    scene.add(this.group);

    this.state = {
      x: HELI.start.x, y: HELI.start.y, z: HELI.start.z,
      heading: HELI.startHeading * DEG,
      speed: HELI.cruiseSpeed,
      vy: 0,
      yawRate: 0,
      roll: 0,
      pitch: 0,
      hull: HELI.hull,
      fuel: HELI.fuel,
      alive: true,
      outsideAO: false,
      altitude: HELI.start.y,
    };
    this.assist = true;
    this.shake = 0;
    this.rotorSpin = 0;
    this._tmp = new THREE.Vector3();
    this._build();
  }

  _build() {
    const g = this.group;
    const hullMat = mat(0x2b3138, { rough: 0.65, metal: 0.45 });
    const darkMat = mat(0x1b1f24, { rough: 0.8, metal: 0.3 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0a1620, roughness: 0.18, metalness: 0.85,
      emissive: 0x16324a, emissiveIntensity: 0.55,
    });

    // fuselage
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), hullMat);
    body.scale.set(1.05, 0.95, 2.7);
    body.position.set(0, 0, 0.1);
    g.add(body);

    // spine / engine deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 2.6), darkMat);
    deck.position.set(0, 0.82, -0.5);
    g.add(deck);

    // canopy
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.86, 16, 12), glassMat);
    canopy.scale.set(0.95, 0.85, 1.45);
    canopy.position.set(0, 0.22, 1.35);
    g.add(canopy);

    // nose
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.78, 1.5, 14), hullMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, -0.08, 2.5);
    g.add(nose);

    // tail boom
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.4, 5.6, 12), hullMat);
    boom.rotation.x = Math.PI / 2;
    boom.position.set(0, 0.32, -4.1);
    g.add(boom);

    // tail fin + stabilisers
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.7, 1.3), hullMat);
    fin.position.set(0, 0.95, -6.7);
    g.add(fin);
    const tailplane = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 0.72), hullMat);
    tailplane.position.set(0, 0.5, -5.9);
    g.add(tailplane);

    // tail rotor
    this.tailRotor = new THREE.Group();
    this.tailRotor.position.set(0.22, 0.95, -7.1);
    const tb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.4, 0.16), darkMat);
    const tb2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 2.4), darkMat);
    this.tailRotor.add(tb, tb2);
    g.add(this.tailRotor);

    // main rotor
    this.rotor = new THREE.Group();
    this.rotor.position.set(0, 1.15, -0.1);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.8, 8), darkMat);
    mast.position.y = -0.4;
    this.rotor.add(mast);
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.055, 7.8), darkMat);
      blade.position.set(0, 0.05, 0);
      blade.rotation.y = (i * Math.PI) / 2;
      // offset blade so it sweeps from the hub
      const holder = new THREE.Group();
      holder.rotation.y = (i * Math.PI) / 2;
      blade.position.set(0, 0, 3.9);
      holder.add(blade);
      this.rotor.add(holder);
    }
    const discTex = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const ctx = c.getContext('2d');
      const grd = ctx.createRadialGradient(64, 64, 6, 64, 64, 64);
      grd.addColorStop(0, 'rgba(200,215,235,0.30)');
      grd.addColorStop(0.6, 'rgba(160,180,210,0.10)');
      grd.addColorStop(1, 'rgba(120,140,170,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();
    this.rotorDisc = new THREE.Mesh(
      new THREE.CircleGeometry(7.9, 32),
      new THREE.MeshBasicMaterial({
        map: discTex, transparent: true, opacity: 0.55, depthWrite: false,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
      })
    );
    this.rotorDisc.rotation.x = -Math.PI / 2;
    this.rotorDisc.position.y = 0.1;
    this.rotor.add(this.rotorDisc);
    g.add(this.rotor);

    // stub wings + weapon pods
    const wing = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.2, 1.05), hullMat);
    wing.position.set(0, -0.12, 0.5);
    g.add(wing);
    for (const side of [-1, 1]) {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.7, 12), darkMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(side * 2.4, -0.42, 0.55);
      g.add(pod);
      for (let i = 0; i < 4; i++) {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 8), mat(0x0d0f12, { rough: 1 }));
        tube.rotation.x = Math.PI / 2;
        tube.position.set(side * 2.4 + (i % 2 ? 0.17 : -0.17), -0.42 + (i < 2 ? 0.17 : -0.17), 1.4);
        g.add(tube);
      }
      // pylon
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.35, 0.7), darkMat);
      pylon.position.set(side * 1.5, -0.28, 0.5);
      g.add(pylon);
      // nav light
      const nav = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 8, 6),
        new THREE.MeshBasicMaterial({ color: side < 0 ? 0xff2a1a : 0x22ff5a, toneMapped: false })
      );
      nav.position.set(side * 3.2, -0.08, 0.9);
      g.add(nav);
    }

    // chin turret (aims with the reticle)
    this.turret = new THREE.Group();
    this.turret.position.set(0, -0.85, 1.95);
    const turretBase = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), darkMat);
    this.turret.add(turretBase);
    this.turretBarrel = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 1.5, 8), mat(0x14171b, { rough: 0.9, metal: 0.6 }));
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0, 0.75);
    this.turretBarrel.add(barrel);
    this.turret.add(this.turretBarrel);
    g.add(this.turret);
    this.muzzleLocal = new THREE.Vector3(0, -0.85, 3.6);

    // skids
    for (const side of [-1, 1]) {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 3.6), darkMat);
      skid.position.set(side * 1.0, -1.35, 0.2);
      g.add(skid);
      for (const zz of [-0.9, 1.0]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.7, 0.1), darkMat);
        strut.position.set(side * 0.75, -1.0, zz);
        strut.rotation.z = side * 0.35;
        g.add(strut);
      }
    }

    // engine exhaust glow
    this.exhaust = new THREE.Mesh(
      new THREE.CircleGeometry(0.3, 10),
      new THREE.MeshBasicMaterial({ color: 0xff6a2a, transparent: true, opacity: 0.7, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    this.exhaust.position.set(0, 0.55, -2.2);
    this.exhaust.rotation.y = Math.PI;
    g.add(this.exhaust);

    // searchlight cone under the nose
    const coneGeo = new THREE.ConeGeometry(9, 60, 12, 1, true);
    coneGeo.translate(0, -30, 0);
    const cone = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({
      color: 0xbfd4ff, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    }));
    cone.position.set(0, -0.9, 2.6);
    cone.rotation.x = 0.5;
    g.add(cone);

    // strobe
    this.strobe = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 6, 5),
      new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })
    );
    this.strobe.position.set(0, 1.5, -6.6);
    g.add(this.strobe);
  }

  forward(out) {
    const s = this.state;
    return (out || new THREE.Vector3()).set(Math.sin(s.heading), 0, Math.cos(s.heading));
  }

  muzzleWorld(out) {
    const v = out || new THREE.Vector3();
    v.copy(this.muzzleLocal);
    this.group.localToWorld(v);
    return v;
  }

  applyDamage(amount) {
    if (!this.state.alive) return 0;
    const before = this.state.hull;
    this.state.hull = Math.max(0, this.state.hull - amount);
    this.shake = Math.min(1.4, this.shake + amount * 0.045);
    if (this.state.hull <= 0) this.state.alive = false;
    return before - this.state.hull;
  }

  update(dt, input, world) {
    const s = this.state;
    if (!s.alive) {
      // falling wreck
      s.y = Math.max(2, s.y - 26 * dt);
      s.heading += 1.4 * dt;
      this.group.position.set(s.x, s.y, s.z);
      this.group.rotation.z = Math.min(1.5, this.group.rotation.z + dt);
      return;
    }

    const yawInput = input.yaw || 0;
    const climbInput = input.climb || 0;

    // yaw with inertia
    const targetYawRate = yawInput * HELI.maxYawRate;
    const yawDelta = targetYawRate - s.yawRate;
    const maxDelta = HELI.yawAccel * dt;
    s.yawRate += Math.max(-maxDelta, Math.min(maxDelta, yawDelta));
    s.heading += s.yawRate * DEG * dt;

    // forward speed
    const targetSpeed = Math.max(HELI.minSpeed, Math.min(HELI.maxSpeed,
      HELI.cruiseSpeed - climbInput * 7 + (s.speed < HELI.cruiseSpeed ? 0 : 0)));
    s.speed += Math.max(-HELI.accel * dt, Math.min(HELI.accel * dt, targetSpeed - s.speed));

    // vertical
    const targetVy = climbInput * HELI.maxClimb;
    s.vy += Math.max(-HELI.climbAccel * dt, Math.min(HELI.climbAccel * dt, targetVy - s.vy));
    if (s.y <= HELI.minAltitude && s.vy < 0) s.vy *= 0.2;
    if (s.y >= HELI.maxAltitude && s.vy > 0) s.vy = 0;

    // attitude (visual)
    const targetRoll = -yawInput * HELI.bankAngle;
    const targetPitch = -((s.speed - HELI.cruiseSpeed) / (HELI.maxSpeed - HELI.cruiseSpeed)) * HELI.pitchAngle
      + (s.vy / HELI.maxClimb) * -4;
    const k = 1 - Math.exp(-6 * dt);
    if (this.assist && Math.abs(yawInput) < 0.08) {
      s.roll += (0 - s.roll) * Math.min(1, (HELI.assistLevelRate / 90) * dt);
    } else {
      s.roll += (targetRoll - s.roll) * k;
    }
    s.pitch += (targetPitch - s.pitch) * k;

    // integrate
    const fwd = this.forward(this._tmp);
    s.x += fwd.x * s.speed * dt;
    s.z += fwd.z * s.speed * dt;
    s.y += s.vy * dt;
    s.y = Math.max(HELI.minAltitude, Math.min(HELI.maxAltitude, s.y));

    const lim = WORLD.size / 2 - 40;
    s.outsideAO = false;
    if (s.x > lim || s.x < -lim || s.z > lim || s.z < -lim) {
      s.outsideAO = true;
      s.x = Math.max(-lim, Math.min(lim, s.x));
      s.z = Math.max(-lim, Math.min(lim, s.z));
    }

    // building collision
    const push = world ? world.collideSphere(new THREE.Vector3(s.x, s.y, s.z), 6.5) : null;
    if (push) {
      s.x += push.x * 1.05;
      s.z += push.z * 1.05;
      this.applyDamage(4 * dt * 10);
      s.speed *= 0.94;
    }

    s.altitude = s.y;

    this.group.position.set(s.x, s.y, s.z);
    this.group.rotation.set(s.pitch * DEG, s.heading, s.roll * DEG);

    // rotor spin + effects
    this.rotorSpin += dt * (18 + s.speed * 0.25);
    this.rotor.rotation.y = this.rotorSpin;
    this.tailRotor.rotation.x = this.rotorSpin * 1.8;
    this.rotorDisc.material.opacity = 0.32 + Math.min(0.3, s.speed / 200);
    this.exhaust.material.opacity = 0.45 + Math.sin(this.rotorSpin * 3) * 0.12;
    this.strobe.visible = Math.sin(this.rotorSpin * 4) > 0.9;
    this.shake = Math.max(0, this.shake - CAMERA.shakeDecay * dt);
  }

  aimTurret(worldPoint) {
    if (!worldPoint) return;
    const local = this.group.worldToLocal(worldPoint.clone());
    const dx = local.x;
    const dy = local.y - this.turret.position.y;
    const dz = local.z - this.turret.position.z;
    const yaw = Math.atan2(dx, dz);
    const pitch = -Math.atan2(dy, Math.hypot(dx, dz));
    this.turret.rotation.y = Math.max(-1.1, Math.min(1.1, yaw));
    this.turretBarrel.rotation.x = Math.max(-0.9, Math.min(0.5, pitch));
  }
}

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.initialised = false;
    this.orbitAngle = 0;
    this.mode = 'chase';
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
  }

  update(dt, heli, aimPoint, shakeAmp, orbitTarget) {
    const cam = this.camera;
    const s = heli.state;
    const target = this._v2;

    if (this.mode === 'orbit' && orbitTarget) {
      this.orbitAngle += dt * 0.22;
      target.set(
        orbitTarget.x + Math.cos(this.orbitAngle) * CAMERA.orbitRadius,
        Math.max(70, orbitTarget.y + CAMERA.orbitHeight),
        orbitTarget.z + Math.sin(this.orbitAngle) * CAMERA.orbitRadius
      );
      this.look.lerp(orbitTarget, 1 - Math.exp(-4 * dt));
    } else {
      const heading = s.heading;
      const back = CAMERA.distance;
      target.set(
        s.x - Math.sin(heading) * back,
        s.y + CAMERA.height,
        s.z - Math.cos(heading) * back
      );
      // keep the camera above the rooftops
      target.y = Math.max(target.y, 12);
      this.look.lerp(this._v.set(
        s.x + Math.sin(heading) * CAMERA.lookAhead,
        s.y + CAMERA.lookUp,
        s.z + Math.cos(heading) * CAMERA.lookAhead
      ), 1 - Math.exp(-6 * dt));
    }

    if (!this.initialised) {
      this.pos.copy(target);
      this.look.copy(target);
      this.initialised = true;
    }
    this.pos.lerp(target, 1 - Math.exp(-CAMERA.lag * dt));

    cam.position.copy(this.pos);
    if (shakeAmp > 0.001) {
      const t = performance.now() * 0.001;
      cam.position.x += Math.sin(t * 47) * shakeAmp * 0.55;
      cam.position.y += Math.sin(t * 61 + 1.3) * shakeAmp * 0.45;
      cam.position.z += Math.sin(t * 53 + 2.1) * shakeAmp * 0.35;
    }
    cam.lookAt(this.look);
    if (aimPoint) cam.lookAt(this.look);
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'orbit') this.orbitAngle = Math.random() * Math.PI * 2;
  }
}
