// Attack helicopter: procedural model, arcade flight model, chase camera.

import * as THREE from 'three';
import { HELI, CAMERA, WORLD } from './config.js';
import { buildGunship } from './gunship-model.js';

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
    const built = buildGunship();
    g.add(built.root);

    // node contract handed to the flight model and the rest of the game
    this.model = built.root;
    this.rotor = built.rotor;
    this.tailRotor = built.tailRotor;
    this.turret = built.turret;
    this.turretBarrel = built.turretBarrel;
    this.exhaust = built.exhaustGlow;
    this.muzzleLocal = built.muzzle;
    this.hardpoints = built.hardpoints;
    this.rocketRounds = built.rocketRounds;
    this.missileRounds = built.missileRounds;
    this.aamRounds = built.aamRounds;

    // rotor blur disc, drawn from a canvas so it costs no asset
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
      new THREE.CircleGeometry(4.35, 32),
      new THREE.MeshBasicMaterial({
        map: discTex, transparent: true, opacity: 0.5, depthWrite: false,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
      })
    );
    this.rotorDisc.rotation.x = -Math.PI / 2;
    this.rotorDisc.position.y = 0.12;
    built.rotorDisc.add(this.rotorDisc);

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

    // Self fill: the aircraft is the thing the player looks at for the whole
    // run, and at night the scene key alone leaves it a black shape. A soft
    // cool key plus a warm bounce, both parented to the aircraft, keep the
    // panel work and the canopy readable without lifting the whole scene.
    const fillKey = new THREE.DirectionalLight(0xbcd4ff, 2.3);
    fillKey.position.set(-2.2, 3.4, 2.6);
    fillKey.target.position.set(0, 0, 0);
    g.add(fillKey, fillKey.target);
    const fillBounce = new THREE.DirectionalLight(0xffb27a, 1.0);
    fillBounce.position.set(2.6, -2.2, -2.4);
    fillBounce.target.position.set(0, 0, 0);
    g.add(fillBounce, fillBounce.target);
    // rim: from behind and above, so the top edges separate from the skyline
    const rim = new THREE.DirectionalLight(0xdfeaff, 2.2);
    rim.position.set(0.8, 3.2, -4);
    rim.target.position.set(0, 0, 0);
    g.add(rim, rim.target);

    // strobe on top of the fin
    this.strobe = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 6, 5),
      new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })
    );
    this.strobe.position.set(0, 1.66, -6.55);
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
