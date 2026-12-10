// Enemy targets: AA guns, armoured vehicles, rooftop guns, drones, fuel tanks.
// Each one is procedural geometry with a simple aim/fire behaviour and a
// damage model. Damage/death is reported through the ctx.emit callback so the
// scoring layer stays separate.

import * as THREE from 'three';
import { ENEMY } from './config.js';
import './enemy-extra.js';
import { buildTankModel, buildJetModel, buildSoldierModel } from './enemy-models.js';

const DEG = Math.PI / 180;

function std(color, rough = 0.8, metal = 0.3, emissive = 0x000000, ei = 1) {
  return new THREE.MeshStandardMaterial({
    color, roughness: rough, metalness: metal, emissive, emissiveIntensity: ei,
  });
}

function beacon(color = 0xff2a1a, size = 0.35) {
  return new THREE.Mesh(
    new THREE.SphereGeometry(size, 8, 6),
    new THREE.MeshBasicMaterial({ color, toneMapped: false })
  );
}

export class Target {
  constructor(type, x, z, y, scene, opts = {}) {
    this.type = type;
    this.cfg = ENEMY[type];
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.position.set(x, y, z);
    scene.add(this.group);
    this.hp = this.cfg.hp;
    this.maxHp = this.cfg.hp;
    this.alive = true;
    this.burning = false;
    this.radius = this.cfg.radius;
    this.flash = 0;
    this.fireTimer = Math.random() * 1.2;
    this.burstLeft = 0;
    this.burstTimer = 0;
    this.pendingHits = [];
    this.hitMeshes = [];
    this.turret = null;
    this.barrels = [];
    this.droneVel = new THREE.Vector3();
    this.pathPhase = opts.phase || 0;
    this.patrol = opts.patrol || null;
    this._v = new THREE.Vector3();
    this.build(opts);
  }

  get position() { return this.group.position; }

  lockPoint(out) {
    const v = out || new THREE.Vector3();
    v.copy(this.group.position);
    v.y += this.radius * 0.9;
    return v;
  }

  build(opts) {
    const g = this.group;
    const dark = std(0x232830, 0.85, 0.25);
    const metal = std(0x3a424e, 0.55, 0.6);

    if (this.type === 'aaa') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 4.0, 1.6, 10), dark);
      base.position.y = 0.8;
      g.add(base);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.18, 6, 14), metal);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 1.7;
      g.add(ring);
      this.turret = new THREE.Group();
      this.turret.position.y = 1.9;
      const housing = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 2.6), metal);
      housing.position.y = 0.9;
      this.turret.add(housing);
      for (const side of [-1, 1]) {
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 5.2, 8), std(0x14181d, 0.6, 0.7));
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(side * 0.62, 1.25, 2.6);
        this.turret.add(barrel);
        this.barrels.push(barrel);
      }
      const shield = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, 0.2), metal);
      shield.position.set(0, 1.3, 1.35);
      this.turret.add(shield);
      const lamp = beacon(0xff3a1a, 0.42);
      lamp.position.set(0, 2.1, -1.1);
      this.turret.add(lamp);
      this.beacon = lamp;
      g.add(this.turret);
      // sandbag ring
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const bag = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.7, 1.1), std(0x4a4438, 1, 0));
        bag.position.set(Math.cos(a) * 4.6, 0.35, Math.sin(a) * 4.6);
        bag.rotation.y = -a;
        g.add(bag);
      }
      this.searchCone = this.makeSearchCone(0x9fc4ff, 60, 260);
    } else if (this.type === 'apc') {
      // main battle tank model (type id kept so scoring and objectives are unchanged)
      const tk = buildTankModel();
      g.add(tk.root);
      this.turret = tk.turret;
      this.barrels.push(tk.gun);
      const lamp = beacon(0xffaa22, 0.22);
      lamp.position.set(0, 3.9, -2.4);
      g.add(lamp);
      this.beacon = lamp;
    } else if (this.type === 'jet') {
      const jm = buildJetModel();
      g.add(jm.root);
      this.afterburner = jm.glow;
      const lamp = beacon(0xff2a1a, 0.2);
      lamp.position.set(0, 1.4, -2);
      g.add(lamp);
      this.beacon = lamp;
      this.orbit = opts.orbit || { cx: 0, cz: 0, r: this.cfg.orbitRadius, dir: 1 };
    } else if (this.type === 'soldier') {
      const sm = buildSoldierModel(opts.facing || 0);
      sm.root.scale.setScalar(2.1);
      g.add(sm.root);
      this.body = sm.root;
    } else if (this.type === 'mg') {
      const nest = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 3.2), std(0x3a3f46, 0.95, 0.1));
      nest.position.y = 0.25;
      g.add(nest);
      for (let i = 0; i < 4; i++) {
        const bag = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 0.8), std(0x4a4438, 1, 0));
        bag.position.set(-1.5 + i * 1, 0.55, -1.5);
        g.add(bag);
      }
      this.turret = new THREE.Group();
      this.turret.position.y = 0.9;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.9, 6), metal);
      stand.position.y = -0.4;
      this.turret.add(stand);
      const gun = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 2.2), std(0x15181c, 0.7, 0.6));
      gun.position.set(0, 0.2, 1.1);
      this.turret.add(gun);
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.5), metal);
      mag.position.set(0.3, 0.15, 0);
      this.turret.add(mag);
      this.barrels.push(gun);
      g.add(this.turret);
      const lamp = beacon(0xffcc44, 0.16);
      lamp.position.set(0.8, 0.4, -1.4);
      g.add(lamp);
      this.beacon = lamp;
    } else if (this.type === 'drone') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 10), std(0x2b2f36, 0.6, 0.5));
      g.add(body);
      const warhead = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.5, 10), std(0x6b3320, 0.8, 0.2));
      warhead.rotation.x = Math.PI / 2;
      warhead.position.z = 1.2;
      g.add(warhead);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 1.6), metal);
        arm.position.set(Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8);
        arm.rotation.y = -a + Math.PI / 2;
        g.add(arm);
        const rotor = new THREE.Mesh(new THREE.CircleGeometry(0.55, 10), new THREE.MeshBasicMaterial({
          color: 0x9fb0c8, transparent: true, opacity: 0.22, depthWrite: false,
          side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending,
        }));
        rotor.rotation.x = -Math.PI / 2;
        rotor.position.set(Math.cos(a) * 1.6, 0.15, Math.sin(a) * 1.6);
        g.add(rotor);
      }
      const lamp = beacon(0xff2a1a, 0.2);
      lamp.position.set(0, 0.9, 0);
      g.add(lamp);
      this.beacon = lamp;
    } else if (this.type === 'tank') {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 14, 14), std(0x4b4f57, 0.7, 0.4));
      tank.position.y = 7;
      g.add(tank);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.2, 0.6, 14), std(0x5a5f68, 0.8, 0.3));
      cap.position.y = 14.2;
      g.add(cap);
      for (let i = 0; i < 4; i++) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4, 0.5), metal);
        const a = (i / 4) * Math.PI * 2 + 0.4;
        strut.position.set(Math.cos(a) * 8, 2, Math.sin(a) * 8);
        g.add(strut);
      }
      const lamp = beacon(0xff8800, 0.3);
      lamp.position.set(0, 15, 0);
      g.add(lamp);
      this.beacon = lamp;
      this.radius = 9;
    }

    // collect meshes for hit flashes
    g.traverse((o) => { if (o.isMesh && o.material && o.material.emissive) this.hitMeshes.push(o); });
  }

  makeSearchCone(color, radius, length) {
    const geo = new THREE.ConeGeometry(radius, length, 12, 1, true);
    geo.translate(0, -length / 2, 0);
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    }));
    mesh.position.y = 2.4;
    this.group.add(mesh);
    return mesh;
  }

  damage(amount, hitPoint, weapon) {
    if (!this.alive) return { killed: false, dealt: 0 };
    this.hp -= amount;
    this.flash = 0.12;
    const killed = this.hp <= 0;
    if (killed) {
      this.alive = false;
      this.burning = true;
    }
    return { killed, dealt: amount };
  }

  update(dt, ctx) {
    if (!this.alive) {
      this.updateWreck(dt, ctx);
      return;
    }
    const heli = ctx.heli;
    const hp = heli.state;
    const toHeli = this._v.set(hp.x - this.group.position.x, hp.y - this.group.position.y - 2, hp.z - this.group.position.z);
    const dist = toHeli.length();

    if (this.flash > 0) {
      this.flash -= dt;
      const on = this.flash > 0;
      for (const m of this.hitMeshes) m.material.emissive.setHex(on ? 0x552200 : 0x000000);
    }
    if (this.beacon) this.beacon.visible = Math.sin(ctx.elapsed * 5 + this.pathPhase * 3) > 0.2;

    if (this.type === 'drone') {
      this.updateDrone(dt, ctx, toHeli, dist);
      return;
    }

    if (this.type === 'tank') return;

    if (this.type === 'jet') this.updateJet(dt, ctx);
    if (this.type === 'soldier') {
      // face the aircraft and sway a little so a squad does not look frozen
      const yaw = Math.atan2(hp.x - this.group.position.x, hp.z - this.group.position.z);
      this.group.rotation.y += Math.atan2(Math.sin(yaw - this.group.rotation.y), Math.cos(yaw - this.group.rotation.y)) * Math.min(1, dt * 2);
      this.body.rotation.z = Math.sin(ctx.elapsed * 1.7 + this.pathPhase * 5) * 0.03;
    }

    // aim turret
    if (this.turret) {
      const local = this.group.worldToLocal(heli.group.position.clone());
      const yaw = Math.atan2(local.x, local.z);
      this.turret.rotation.y += (yaw - this.turret.rotation.y) * Math.min(1, dt * 2.6);
      if (this.type === 'aaa' && this.searchCone) {
        this.searchCone.rotation.z = Math.sin(ctx.elapsed * 0.7 + this.pathPhase) * 0.4;
        this.searchCone.rotation.x = -0.6 + Math.sin(ctx.elapsed * 0.5) * 0.2;
      }
    }

    // armoured vehicles patrol
    if (this.type === 'apc' && this.patrol) {
      const p = this.patrol;
      this.pathPhase += dt * (p.speed || 4) / 60;
      const t = (Math.sin(this.pathPhase) + 1) / 2;
      this.group.position.x = p.ax + (p.bx - p.ax) * t;
      this.group.position.z = p.az + (p.bz - p.az) * t;
      this.group.rotation.y = (p.bx > p.ax ? 1 : -1) * Math.cos(this.pathPhase) > 0 ? Math.PI / 2 : -Math.PI / 2;
    }

    if (!hp.alive) return;

    // fire control
    const cfg = this.cfg;
    this.fireTimer -= dt;
    if (this.burstLeft > 0) {
      this.burstTimer -= dt;
      if (this.burstTimer <= 0) {
        this.burstTimer = cfg.burstGap;
        this.burstLeft -= 1;
        this.shoot(ctx, dist);
      }
      return;
    }
    if (this.fireTimer <= 0 && dist < cfg.range) {
      // require a rough line of sight cone, so hiding behind buildings works
      const dir = toHeli.clone().normalize();
      const hit = ctx.world.raycast(
        this.group.position.clone().setY(this.group.position.y + 2.4),
        dir, dist - 12
      );
      if (!hit) {
        this.burstLeft = cfg.burst;
        this.burstTimer = 0;
        this.fireTimer = cfg.cooldown + Math.random() * 0.6;
      } else {
        this.fireTimer = 0.35;
      }
    }
  }

  shoot(ctx, dist) {
    const cfg = this.cfg;
    const from = this.group.position.clone();
    from.y += this.type === 'mg' ? 1.2 : this.type === 'apc' ? 2.7 : this.type === 'soldier' ? 2.5 : this.type === 'jet' ? 0 : 2.6;
    if (this.type !== 'mg' && this.type !== 'soldier' && this.type !== 'jet') {
      from.x += Math.sin(this.group.rotation.y + (this.turret ? this.turret.rotation.y : 0)) * 2.5;
      from.z += Math.cos(this.group.rotation.y + (this.turret ? this.turret.rotation.y : 0)) * 2.5;
    }
    const heli = ctx.heli.state;
    const jitter = (1 - cfg.accuracy) * 22;
    const aim = new THREE.Vector3(
      heli.x + (Math.random() - 0.5) * jitter,
      heli.y + (Math.random() - 0.5) * jitter * 0.7,
      heli.z + (Math.random() - 0.5) * jitter
    );
    ctx.fx.enemyTracers.fire(from, aim, { color: 0xff5a2a, life: 0.09, width: 1.6 });
    ctx.fx.muzzleFlash(from, new THREE.Vector3().subVectors(aim, from).normalize());
    ctx.audio?.enemyShot(dist);

    const roll = Math.random();
    const falloff = Math.max(0.25, 1 - dist / (cfg.range * 1.5));
    if (roll < cfg.accuracy * falloff) {
      this.pendingHits.push({ t: 0.06, amount: cfg.damage });
    }
    if (this.pendingHits.length) {
      for (const h of this.pendingHits) {
        h.t -= cfg.burstGap;
        if (h.t <= 0) ctx.onPlayerHit(h.amount, cfg.name);
      }
      this.pendingHits = this.pendingHits.filter((h) => h.t > 0);
    }
  }

  updateJet(dt, ctx) {
    const o = this.orbit;
    o.a = (o.a != null ? o.a : this.pathPhase * 2) + o.dir * dt * this.cfg.speed / o.r;
    const a = o.a;
    this.group.position.set(o.cx + Math.sin(a) * o.r, this.cfg.altitude + Math.sin(a * 2.3) * 8, o.cz + Math.cos(a) * o.r);
    const dx = Math.cos(a) * o.dir, dz = -Math.sin(a) * o.dir;
    this.group.rotation.set(0, Math.atan2(dx, dz), -0.5 * o.dir, 'YXZ');
    if (this.afterburner) {
      const f = 0.85 + Math.sin(ctx.elapsed * 40 + this.pathPhase) * 0.15;
      for (const g of this.afterburner) g.scale.set(1.3, f, 1.3);
    }
  }

  updateDrone(dt, ctx, toHeli, dist) {
    const hp = ctx.heli.state;
    const dir = toHeli.normalize();
    this.droneVel.lerp(dir.multiplyScalar(this.cfg.speed), Math.min(1, dt * 1.6));
    this.group.position.addScaledVector(this.droneVel, dt);
    this.group.position.y += Math.sin(ctx.elapsed * 3 + this.pathPhase) * dt * 2;
    this.group.lookAt(hp.x, hp.y, hp.z);
    if (this.beacon) this.beacon.visible = Math.sin(ctx.elapsed * 12) > 0;

    if (dist < this.cfg.trigger) {
      this.alive = false;
      this.burning = false;
      ctx.fx.explosion(this.group.position.clone(), 1.6);
      ctx.audio?.explosion(0.7);
      ctx.onPlayerHit(this.cfg.damage, 'Drone');
      ctx.emit({ type: 'targetDestroyed', target: this, targetType: 'drone', points: 0, weapon: 'ram' });
      this.group.visible = false;
    }
  }

  updateWreck(dt, ctx) {
    if (!this.burning) return;
    if (this.type === 'jet' && this.group.position.y > 0.5) {
      // shot down: nose drops and spins into the ground
      this._fall = (this._fall || 0) + dt;
      this.group.position.y = Math.max(0, this.group.position.y - (14 + this._fall * 40) * dt);
      this.group.rotation.x += dt * 0.9;
      this.group.rotation.z += dt * 2.2;
      ctx.fx.smokePlume(this.group.position.clone(), dt);
      if (this.group.position.y <= 0) ctx.fx.explosion(this.group.position.clone().setY(2), 2.6);
      return;
    }
    if (this.type !== 'drone' && this.type !== 'soldier') {
      ctx.fx.smokePlume(this.group.position.clone().setY(this.group.position.y + 1.5), dt);
    }
    // settle / sink
    if (this.type === 'tank') {
      this.group.rotation.z += dt * 0.05;
    }
    for (const m of this.hitMeshes) {
      if (m.material.color) m.material.color.multiplyScalar(1 - dt * 0.02);
    }
  }

  destroy(weapon, ctx) {
    this.alive = false;
    this.burning = true;
    const p = this.group.position.clone();
    p.y += this.radius * 0.6;
    const scale = this.type === 'tank' ? 3.2 : this.type === 'jet' ? 2.4 : this.type === 'soldier' ? 0.45 : this.type === 'apc' ? 1.7 : 1.35;
    if (this.type === 'soldier') { this.group.rotation.x = -Math.PI / 2; this.group.position.y += 0.3; }
    ctx.fx.explosion(p, scale);
    ctx.audio?.explosion(this.type === 'tank' ? 1 : this.type === 'soldier' ? 0.25 : 0.7);
    if (this.type === 'tank') {
      // fuel tank chain blast
      ctx.splash(p, this.cfg.blastRadius, this.cfg.blast, this);
    }
    for (const m of this.hitMeshes) {
      if (m.material.color) m.material.color.multiplyScalar(0.35);
      if (m.material.emissive) m.material.emissive.setHex(0x000000);
    }
    if (this.searchCone) this.searchCone.visible = false;
    ctx.emit({
      type: 'targetDestroyed', target: this, targetType: this.type,
      points: this.cfg.points, weapon, position: { x: p.x, y: p.y, z: p.z },
    });
  }
}

// Builds the mission's target list.
// The quay apron is a 3.2 m slab from coast-35 to coast+115: ground units on it
// stand on its top face instead of inside it.
function quayTop(z) {
  const c = -260;
  return z > c - 35 && z < c + 115 ? 3.2 : 0;
}

export function buildTargets(scene, world) {
  const coast = -260;
  const list = [];
  const add = (type, x, z, y, opts) => {
    const t = new Target(type, x, z, y || 0, scene, opts || {});
    list.push(t);
    return t;
  };

  add('aaa', -190, coast + 46, 1.6, { phase: 0.3 });
  add('aaa', 205, coast + 58, 1.6, { phase: 1.4 });
  add('apc', 40, coast + 96, quayTop(coast + 96), { patrol: { ax: -40, bx: 120, az: coast + 96, bz: coast + 96, speed: 5 }, phase: 0.8 });
  add('apc', -330, coast + 112, quayTop(coast + 112), { patrol: { ax: -420, bx: -250, az: coast + 112, bz: coast + 112, speed: 4.5 }, phase: 2.1 });
  // rooftop gun on the tallest warehouse roof
  const roof = (world.roofs || [])[3] || { x: 0, y: 18, z: coast + 140 };
  add('mg', roof.x + 18, roof.z + 8, roof.y, { phase: 2.7 });
  // drone launch site spawns later
  add('drone', 260, coast + 160, 70, { phase: 0.5 });
  // explosive props
  add('tank', 560, coast + 60, 0, { phase: 0 });
  add('tank', 634, coast + 60, 0, { phase: 1 });

  // ---- extra enemy kinds: jets patrol over the harbour, infantry hold the quay.
  // Appended after the mission targets so primaries keep their list order.
  const ang = [0, Math.PI];
  ang.forEach((a0, i) => {
    add('jet', 0, 0, 105, { phase: a0 + 0.4, orbit: { cx: 60, cz: coast + 40, r: ENEMY.jet.orbitRadius + i * 60, dir: i ? -1 : 1, a: a0 } });
  });
  const squads = [
    [-176, coast + 74, 0.4], [196, coast + 84, -0.6], [60, coast + 70, 1.3], [-300, coast + 90, 0.1],
  ];
  squads.forEach(([sx, sz, face], si) => {
    for (let k = 0; k < 4; k++) {
      add('soldier', sx + (k % 2) * 5.5 + Math.sin(si + k) * 2, sz + Math.floor(k / 2) * 5 + Math.cos(si * 3 + k) * 2, quayTop(sz), { phase: si * 1.7 + k, facing: face + k * 0.3 });
    }
  });

  return list;
}
