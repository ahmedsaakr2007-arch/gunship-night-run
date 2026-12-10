// Procedural night city + harbour. Everything is generated at boot from code:
// building instances, quays, cranes, containers, refinery tanks, the bridge,
// water, sky, street light glow. No external textures.

import * as THREE from 'three';
import { WORLD } from './config.js';

const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ utils */

function rnd(a, b) { return a + Math.random() * (b - a); }
function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }


function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.beginPath(); g.arc(16, 16, 16, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeWindowTexture() {
  const S = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#05060a';
  g.fillRect(0, 0, S, S);
  const cell = 16;
  for (let y = 0; y < S; y += cell) {
    for (let x = 0; x < S; x += cell) {
      // floor slab shadow
      g.fillStyle = 'rgba(0,0,0,0.35)';
      g.fillRect(x, y + cell - 3, cell, 3);
      const r = Math.random();
      if (r < 0.24) {
        const warm = Math.random() < 0.78;
        const a = 0.75 + Math.random() * 0.25;
        g.fillStyle = warm
          ? `rgba(255, 206, 138, ${a})`
          : `rgba(150, 180, 225, ${a * 0.8})`;
      } else if (r < 0.44) {
        g.fillStyle = 'rgba(60, 66, 80, 0.22)';
      } else {
        g.fillStyle = 'rgba(14, 16, 22, 1)';
      }
      g.fillRect(x + 2.5, y + 2.5, cell - 5, cell - 7);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeStreetTexture() {
  // One tile == one city block: dark plate with glowing street edges.
  const S = 128;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#000000';
  g.fillRect(0, 0, S, S);
  // asphalt body slightly lit by sodium lamps
  const grd = g.createLinearGradient(0, 0, S, S);
  grd.addColorStop(0, 'rgba(40,28,16,0.55)');
  grd.addColorStop(1, 'rgba(24,20,16,0.55)');
  g.fillStyle = grd;
  g.fillRect(6, 6, S - 12, S - 12);
  // lamp pools along the four streets
  const lamp = (x, y) => {
    const r = 11;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, 'rgba(255,206,140,0.85)');
    rg.addColorStop(1, 'rgba(255,170,90,0)');
    g.fillStyle = rg;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  };
  for (let i = 0; i < 4; i++) {
    lamp(6 + i * 32, 3); lamp(6 + i * 32, S - 3);
    lamp(3, 6 + i * 32); lamp(S - 3, 6 + i * 32);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* --------------------------------------------------------------- instanced */

class BoxPool {
  constructor() { this.items = []; }
  add(pos, size, color, rotY = 0, rotX = 0, rotZ = 0) {
    this.items.push({ pos, size, color, rotY, rotX, rotZ });
  }
  build(scene, material) {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mesh = new THREE.InstancedMesh(geo, material, this.items.length);
    const d = new THREE.Object3D();
    const col = new THREE.Color();
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      d.position.set(it.pos[0], it.pos[1], it.pos[2]);
      d.scale.set(it.size[0], it.size[1], it.size[2]);
      d.rotation.set(it.rotX, it.rotY, it.rotZ);
      d.updateMatrix();
      mesh.setMatrixAt(i, d.matrix);
      mesh.setColorAt(i, col.setHex(it.color));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  }
}

class CylinderPool {
  constructor() { this.items = []; }
  add(pos, radius, height, color, rotY = 0) {
    this.items.push({ pos, radius, height, color, rotY });
  }
  build(scene, material) {
    const geo = new THREE.CylinderGeometry(1, 1, 1, 12, 1);
    const mesh = new THREE.InstancedMesh(geo, material, this.items.length);
    const d = new THREE.Object3D();
    const col = new THREE.Color();
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      d.position.set(it.pos[0], it.pos[1] + it.height / 2, it.pos[2]);
      d.scale.set(it.radius, it.height, it.radius);
      d.rotation.set(0, it.rotY, 0);
      d.updateMatrix();
      mesh.setMatrixAt(i, d.matrix);
      mesh.setColorAt(i, col.setHex(it.color));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  }
}

/* -------------------------------------------------------------------- sky */

function skyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color(0x060a14) },
      uBottom: { value: new THREE.Color(0x141c2c) },
      uGlow: { value: new THREE.Color(0x40221a) },
      uGlowStrength: { value: 0.55 },
      uMoonDir: { value: new THREE.Vector3(0.4, 0.35, -0.85).normalize() },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uGlow;
      uniform float uGlowStrength; uniform vec3 uMoonDir;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y * 1.15 + 0.05, 0.0, 1.0);
        vec3 col = mix(uBottom, uTop, pow(h, 0.65));
        // horizon city glow, strongest toward the moon/coast
        float band = pow(1.0 - clamp(abs(vDir.y) * 5.0, 0.0, 1.0), 2.0);
        float toward = pow(max(0.0, dot(normalize(vec3(vDir.x, 0.0, vDir.z)), normalize(vec3(uMoonDir.x, 0.0, uMoonDir.z)))), 1.6);
        col += uGlow * band * uGlowStrength * (0.35 + 0.65 * toward);
        // moon halo
        float m = max(0.0, dot(normalize(vDir), normalize(uMoonDir)));
        col += vec3(0.55, 0.62, 0.8) * pow(m, 90.0) * 0.9;
        col += vec3(0.14, 0.18, 0.28) * pow(m, 8.0) * 0.35;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/* ------------------------------------------------------------------- sea */

function seaMaterial() {
  return new THREE.ShaderMaterial({
    transparent: false,
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(0x050a12) },
      uShallow: { value: new THREE.Color(0x0d1b26) },
      uMoonDir: { value: new THREE.Vector3(0.4, 0.35, -0.85).normalize() },
      uGlow: { value: new THREE.Color(0x6a3418) },
      uCoast: { value: WORLD.coastZ },
    },
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow;
      uniform vec3 uMoonDir; uniform vec3 uGlow; uniform float uCoast;
      varying vec3 vWorld;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        vec2 p = vWorld.xz;
        float w = noise(p * 0.035 + vec2(uTime * 0.04, uTime * 0.025)) * 0.68
                + noise(p * 0.085 - vec2(uTime * 0.06, uTime * 0.04)) * 0.32;
        vec3 col = mix(uDeep, uShallow, w * 0.55);
        // moon glitter path
        vec3 viewDir = normalize(cameraPosition - vWorld);
        vec3 nrm = normalize(vec3((w - 0.5) * 0.22, 1.0,
                                  (noise(p * 0.06 + uTime * 0.04) - 0.5) * 0.22));
        vec3 refl = reflect(-viewDir, nrm);
        float spec = pow(max(0.0, dot(refl, normalize(uMoonDir))), 18.0);
        col += vec3(0.42, 0.5, 0.72) * spec * 0.55;
        // harbour light bleed near the shore
        float shore = exp(-abs(vWorld.z - uCoast) / 90.0);
        col += uGlow * shore * 0.35;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/* ------------------------------------------------------------------ world */

export class World {
  constructor(scene, fx) {
    this.scene = scene;
    this.fx = fx;
    this.colliders = [];        // {cx, cz, hx, hz, top}
    this.grid = new Map();      // cell -> collider indices
    this.cell = 64;
    this.time = 0;
    this.beacons = [];
    this.searchlights = [];
    this.fires = [];
    this.phase = 0;

    this.buildSky();
    this.buildSea();
    this.buildGround();
    this.buildCity();
    this.buildPort();
    this.buildLights();
    this.buildStars();
    this.fx?.fire && null;
  }

  /* -------------------------------------------------------------- sky/star */

  buildSky() {
    this.skyMat = skyMaterial();
    const sky = new THREE.Mesh(new THREE.SphereGeometry(3600, 24, 16), this.skyMat);
    sky.frustumCulled = false;
    sky.renderOrder = -10;
    this.scene.add(sky);
    this.sky = sky;
    this.scene.fog = new THREE.FogExp2(0x0a0f18, WORLD.fogDensity);

    // moon
    const moonGeo = new THREE.CircleGeometry(48, 24);
    const moonMat = new THREE.MeshBasicMaterial({ color: 0xdfe6ff, fog: false, transparent: true, opacity: 0.95 });
    this.moon = new THREE.Mesh(moonGeo, moonMat);
    const dir = new THREE.Vector3(0.42, 0.42, -0.8).normalize();
    this.moon.position.copy(dir).multiplyScalar(3000);
    this.moon.lookAt(0, 0, 0);
    this.moon.frustumCulled = false;
    this.scene.add(this.moon);
    this.moonDir = dir;
  }

  buildStars() {
    const n = 700;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const y = Math.pow(Math.random(), 0.6) * 0.9 + 0.08;
      const r = Math.sqrt(1 - y * y);
      pos[i * 3] = Math.cos(a) * r * 3000;
      pos[i * 3 + 1] = y * 3000;
      pos[i * 3 + 2] = Math.sin(a) * r * 3000;
      const b = 0.35 + Math.random() * 0.65;
      col[i * 3] = b; col[i * 3 + 1] = b; col[i * 3 + 2] = b * 1.05;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: 7, sizeAttenuation: false, vertexColors: true, fog: false,
      transparent: true, opacity: 0.85, depthWrite: false,
      map: dotTexture(), alphaTest: 0.01,
    });
    this.stars = new THREE.Points(geo, mat);
    this.stars.frustumCulled = false;
    this.scene.add(this.stars);
  }

  buildSea() {
    this.seaMat = seaMaterial();
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000, 1, 1), this.seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(0, -1.2, -1800);
    sea.frustumCulled = false;
    this.scene.add(sea);
  }

  buildGround() {
    const land = new THREE.Mesh(
      new THREE.PlaneGeometry(WORLD.size * 1.6, WORLD.size * 1.6),
      new THREE.MeshStandardMaterial({ color: 0x14161b, roughness: 0.95, metalness: 0.05 })
    );
    land.rotation.x = -Math.PI / 2;
    land.position.set(0, 0, WORLD.coastZ + WORLD.size * 0.8);
    this.scene.add(land);

    // street-light glow plate: additive so it reads as light, not paint
    const tex = makeStreetTexture();
    tex.repeat.set(WORLD.size / 90, WORLD.size / 90);
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(WORLD.size, WORLD.size),
      new THREE.MeshBasicMaterial({
        map: tex, transparent: true, opacity: 1.0, blending: THREE.AdditiveBlending,
        depthWrite: false, toneMapped: false,
      })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(0, 0.15, WORLD.coastZ + WORLD.size / 2 + 40);
    this.scene.add(glow);
    this.streetGlow = glow;

    // quay apron: concrete slab over the water edge
    const quayMat = new THREE.MeshStandardMaterial({ color: 0x1d2027, roughness: 0.9 });
    const quay = new THREE.Mesh(new THREE.BoxGeometry(1500, 3.2, 150), quayMat);
    quay.position.set(0, 1.6, WORLD.coastZ + 40);
    this.scene.add(quay);
  }

  /* --------------------------------------------------------------- collider */

  addCollider(cx, cz, hx, hz, top) {
    const i = this.colliders.length;
    this.colliders.push({ cx, cz, hx, hz, top });
    const x0 = Math.floor((cx - hx) / this.cell);
    const x1 = Math.floor((cx + hx) / this.cell);
    const z0 = Math.floor((cz - hz) / this.cell);
    const z1 = Math.floor((cz + hz) / this.cell);
    for (let x = x0; x <= x1; x++) {
      for (let z = z0; z <= z1; z++) {
        const k = x + ',' + z;
        let arr = this.grid.get(k);
        if (!arr) { arr = []; this.grid.set(k, arr); }
        arr.push(i);
      }
    }
  }

  cellAt(x, z) { return this.grid.get(Math.floor(x / this.cell) + ',' + Math.floor(z / this.cell)); }

  /* ------------------------------------------------------------------ city */

  buildCity() {
    const winTex = makeWindowTexture();
    const buildingMat = new THREE.MeshStandardMaterial({
      color: 0x272d38,          // dark concrete; windows carry the light
      map: winTex,
      emissive: 0xffffff,
      emissiveMap: winTex,
      emissiveIntensity: 1.9,
      roughness: 1.0,
      metalness: 0.0,
    });

    const block = 90;
    const half = WORLD.size / 2;
    const cityStartZ = WORLD.coastZ + 230;

    // height classes: {h, w, uvScale}
    const classes = [
      { h: 12, w: 18 }, { h: 18, w: 20 }, { h: 26, w: 22 },
      { h: 36, w: 24 }, { h: 48, w: 26 }, { h: 62, w: 28 },
    ];
    const buckets = classes.map(() => []);
    const d = new THREE.Object3D();

    for (let bx = -half; bx < half; bx += block) {
      for (let bz = cityStartZ; bz < WORLD.coastZ + WORLD.size; bz += block) {
        if (Math.abs(bx) > half - 20) continue;
        const blockX = bx + block / 2;
        const blockZ = bz + block / 2;
        const distFromCentre = Math.hypot(blockX, blockZ - (WORLD.coastZ + 420));
        // downtown cluster near the middle gets tall towers
        const tall = distFromCentre < 300 ? 3 : 0;
        const count = 2 + ((Math.random() * 3) | 0);
        for (let i = 0; i < count; i++) {
          const ci = Math.min(classes.length - 1,
            tall + ((Math.random() * (tall ? 3 : 3)) | 0) + (Math.random() < 0.2 ? 1 : 0));
          const cls = classes[ci];
          const w = cls.w * rnd(0.7, 1.25);
          const dp = cls.w * rnd(0.7, 1.25);
          const h = cls.h * rnd(0.75, 1.3);
          const px = blockX + rnd(-block * 0.34, block * 0.34);
          const pz = blockZ + rnd(-block * 0.34, block * 0.34);
          buckets[ci].push({ x: px, z: pz, w, d: dp, h });
          this.addCollider(px, pz, w / 2, dp / 2, h);
          if (h > 40 && Math.random() < 0.55) {
            this.beacons.push(new THREE.Vector3(px, h + 2, pz));
          }
        }
      }
    }

    // one instanced mesh per height class, UVs scaled so windows stay ~3.2m
    const geoByClass = classes.map((cls) => {
      const geo = new THREE.BoxGeometry(1, 1, 1);
      const uv = geo.attributes.uv;
      // Wall faces map a whole window grid (16 windows across, ~25 up) with a
      // per-face offset. A sub-window patch was the pale-slab bug: a face that
      // happened to land inside one lit window texel glowed end to end.
      const FACE_REPEAT = [[0.55, 0.85], [0.55, 0.85], null, null, [0.55, 0.85], [0.55, 0.85]];
      for (let f = 0; f < 6; f++) {
        const rp = FACE_REPEAT[f];
        if (!rp) {
          // roofs and undersides sample the dark mullion between windows
          for (let v = 0; v < 4; v++) uv.setXY(f * 4 + v, 0.059, 0.059);
          continue;
        }
        const ou = Math.random();
        const ov = Math.random();
        for (let v = 0; v < 4; v++) {
          const idx = f * 4 + v;
          uv.setXY(idx, uv.getX(idx) * rp[0] + ou, uv.getY(idx) * rp[1] + ov);
        }
      }
      uv.needsUpdate = true;
      return geo;
    });

    this.buildingMeshes = [];
    buckets.forEach((list, ci) => {
      if (!list.length) return;
      const mesh = new THREE.InstancedMesh(geoByClass[ci], buildingMat, list.length);
      const col = new THREE.Color();
      list.forEach((b, i) => {
        d.position.set(b.x, b.h / 2, b.z);
        d.scale.set(b.w, b.h, b.d);
        d.rotation.set(0, Math.random() < 0.5 ? 0 : Math.PI / 2, 0);
        d.updateMatrix();
        mesh.setMatrixAt(i, d.matrix);
        const tint = 0.72 + Math.random() * 0.45;
        mesh.setColorAt(i, col.setRGB(tint, tint, tint * 1.02));
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.frustumCulled = false;
      this.scene.add(mesh);
      this.buildingMeshes.push(mesh);
    });

    this.buildBeacons();
  }

  buildBeacons() {
    if (!this.beacons.length) return;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(this.beacons.length * 3);
    this.beacons.forEach((p, i) => {
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
    });
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xff3322, size: 2.4, sizeAttenuation: true, transparent: true,
      opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false,
      map: dotTexture(), alphaTest: 0.01,
    });
    this.beaconPoints = new THREE.Points(geo, mat);
    this.scene.add(this.beaconPoints);
  }

  /* ------------------------------------------------------------------ port */

  buildPort() {
    const boxes = new BoxPool();
    const cyls = new CylinderPool();
    const coast = WORLD.coastZ;

    // quay wall
    boxes.add([0, 1.4, coast - 2], [1500, 6, 6], 0x2a2d34);

    // gantry cranes
    const craneX = [-420, -210, 30, 250, 470];
    for (const x of craneX) {
      const z = coast + 34;
      const legH = 34;
      for (const [ox, oz] of [[-9, -9], [9, -9], [-9, 9], [9, 9]]) {
        boxes.add([x + ox, legH / 2, z + oz], [2.2, legH, 2.2], 0x3a3f4a);
      }
      boxes.add([x, legH, z], [26, 3, 26], 0x4a505c);           // gantry deck
      boxes.add([x, legH + 2.5, z], [3, 5, 3], 0x555c6a);        // machinery house
      boxes.add([x, legH + 6, z - 30], [3.4, 2.6, 58], 0x4a505c, 0, 0.24); // boom
      boxes.add([x, legH + 1, z + 16], [4, 3, 14], 0x50586a);    // counterweight
      this.addCollider(x, z, 12, 12, legH);
      // crane floodlights
      this.beacons.push(new THREE.Vector3(x, legH + 4, z - 40));
    }

    // container stacks on the apron
    const colors = [0x8a3b2a, 0x2f5d7a, 0x5d6b33, 0x6a5a3a, 0x3b3f48, 0x7a4a6a];
    for (let i = 0; i < 210; i++) {
      const x = rnd(-700, 700);
      const z = rnd(coast + 16, coast + 108);
      if (Math.abs(x - (-210)) < 22 || Math.abs(x - 30) < 22 || Math.abs(x - 250) < 22 || Math.abs(x - 470) < 22 || Math.abs(x - (-420)) < 22) continue;
      const stack = 1 + ((Math.random() * 3) | 0);
      for (let s = 0; s < stack; s++) {
        boxes.add([x, 3.4 + s * 2.7, z], [12, 2.6, 2.6], pick(colors), Math.random() < 0.5 ? 0 : Math.PI / 2);
      }
      this.addCollider(x, z, 7, 7, 3.4 + stack * 2.7);
    }

    // warehouses behind the quay
    for (let i = 0; i < 7; i++) {
      const x = -600 + i * 190 + rnd(-30, 30);
      const z = coast + 140 + rnd(-10, 10);
      const w = rnd(70, 110);
      const dp = rnd(44, 62);
      const h = rnd(14, 22);
      boxes.add([x, h / 2, z], [w, h, dp], 0x2b2f37);
      boxes.add([x, h + 0.6, z], [w + 2, 1.2, dp + 2], 0x353a44);
      this.addCollider(x, z, w / 2, dp / 2, h + 1.2);
      this.roofs = this.roofs || [];
      this.roofs.push({ x, z, y: h + 1.2, w, d: dp });
    }

    // refinery tanks on the east side
    for (let i = 0; i < 6; i++) {
      const x = 560 + (i % 3) * 74;
      const z = coast + 60 + Math.floor(i / 3) * 78;
      cyls.add([x, 0, z], 15, 20, 0x4b4f57);
      boxes.add([x, 20.4, z], [30, 0.8, 30], 0x5a5f68);
      this.addCollider(x, z, 15, 15, 20);
    }
    // flare stack
    cyls.add([700, 0, coast + 210], 2.4, 54, 0x3b3f46);
    this.fires.push(new THREE.Vector3(700, 56, coast + 210));
    // burning blocks across the city
    const burn = [[-260, coast + 300], [180, coast + 250], [-520, coast + 220],
      [340, coast + 360], [-40, coast + 430], [520, coast + 260]];
    for (const [bx, bz] of burn) {
      boxes.add([bx, 5, bz], [26, 10, 26], 0x171a1f);
      this.fires.push(new THREE.Vector3(bx, 8, bz));
    }

    // breakwater + a couple of moored hulls
    for (let i = 0; i < 12; i++) {
      const x = -700 + i * 120;
      boxes.add([x, 2, coast - 120], [70, 6, 14], 0x23262c);
    }
    for (const [hx, hz, len] of [[-520, coast - 60, 130], [180, coast - 74, 96]]) {
      boxes.add([hx, 5, hz], [len, 9, 20], 0x1e2126);
      boxes.add([hx - len / 2 + 14, 12, hz], [16, 10, 16], 0x2a2e35);
    }

    // low walls / barriers around the airfield strip the player launches from
    for (let i = 0; i < 22; i++) {
      boxes.add([-150 + i * 15, 1, WORLD.coastZ + 400], [12, 1.4, 1.2], 0x2f333a);
    }

    // bridge across the inlet, east side
    const bz0 = coast + 300;
    for (let i = 0; i < 10; i++) {
      boxes.add([420, 12, bz0 + i * 22], [26, 1.4, 22], 0x2a2e36);
    }
    for (let i = 0; i < 4; i++) {
      boxes.add([420, 7, bz0 + 20 + i * 48], [3, 14, 3], 0x33383f);
    }

    const propMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.85, metalness: 0.15, vertexColors: false,
    });
    this.props = boxes.build(this.scene, propMat);
    this.tanks = cyls.build(this.scene, new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.6, metalness: 0.4,
    }));

    // searching harbour lights
    this.makeSearchlight(-210, coast + 34, 40);
    this.makeSearchlight(250, coast + 34, 40);
  }

  makeSearchlight(x, z, y) {
    const geo = new THREE.ConeGeometry(26, 190, 14, 1, true);
    geo.translate(0, -95, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x9fc4ff, transparent: true, opacity: 0.055,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    });
    const cone = new THREE.Mesh(geo, mat);
    cone.position.set(x, y, z);
    this.scene.add(cone);
    this.searchlights.push({ mesh: cone, phase: Math.random() * Math.PI * 2, speed: rnd(0.25, 0.5) });
  }

  buildLights() {
    this.hemi = new THREE.HemisphereLight(0x35496b, 0x14100c, 0.75);
    this.scene.add(this.hemi);
    this.moonLight = new THREE.DirectionalLight(0xa8c0ff, 1.5);
    this.moonLight.position.copy(this.moonDir).multiplyScalar(600);
    this.scene.add(this.moonLight);
    this.ambient = new THREE.AmbientLight(0x1a2233, 0.5);
    this.scene.add(this.ambient);
  }

  /* ------------------------------------------------------------- ray queries */

  raycast(origin, dir, maxDist) {
    // ground / sea plane first
    let best = null;
    if (dir.y < -1e-4) {
      const t = (0 - origin.y) / dir.y;
      if (t > 0 && t < maxDist) {
        best = {
          point: origin.clone().addScaledVector(dir, t),
          normal: new THREE.Vector3(0, 1, 0),
          distance: t,
          kind: 'ground',
        };
      }
    }
    const limit = best ? Math.min(best.distance, maxDist) : maxDist;
    const seen = new Set();
    for (let s = 0; s <= limit; s += 14) {
      const x = origin.x + dir.x * s;
      const z = origin.z + dir.z * s;
      const cell = this.cellAt(x, z);
      if (!cell) continue;
      for (const idx of cell) {
        if (seen.has(idx)) continue;
        seen.add(idx);
        const hit = this.rayBox(origin, dir, this.colliders[idx], limit);
        if (hit && (!best || hit.distance < best.distance)) best = hit;
      }
    }
    return best;
  }

  rayBox(origin, dir, box, maxDist) {
    let tmin = 0;
    let tmax = maxDist;
    let axis = 0;
    let axisSign = -1;
    const mins = [box.cx - box.hx, 0, box.cz - box.hz];
    const maxs = [box.cx + box.hx, box.top, box.cz + box.hz];
    const o = [origin.x, origin.y, origin.z];
    const d = [dir.x, dir.y, dir.z];
    for (let a = 0; a < 3; a++) {
      if (Math.abs(d[a]) < 1e-6) {
        if (o[a] < mins[a] || o[a] > maxs[a]) return null;
        continue;
      }
      const inv = 1 / d[a];
      let t1 = (mins[a] - o[a]) * inv;
      let t2 = (maxs[a] - o[a]) * inv;
      let sign = -1;
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; sign = 1; }
      if (t1 > tmin) { tmin = t1; axis = a; axisSign = sign; }
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) return null;
    }
    const normal = new THREE.Vector3();
    if (axis === 1) normal.set(0, axisSign < 0 ? -1 : 1, 0);
    else if (axis === 0) normal.set(axisSign < 0 ? -1 : 1, 0, 0);
    else normal.set(0, 0, axisSign < 0 ? -1 : 1);
    return {
      point: origin.clone().addScaledVector(dir, tmin),
      normal,
      distance: tmin,
      kind: 'building',
    };
  }

  // Sphere vs building AABBs. Returns a push-out vector or null.
  collideSphere(pos, radius) {
    const cell = this.cellAt(pos.x, pos.z);
    if (!cell) return null;
    for (const idx of cell) {
      const b = this.colliders[idx];
      if (pos.y > b.top + radius) continue;
      const dx = pos.x - b.cx;
      const dz = pos.z - b.cz;
      const px = Math.max(-b.hx, Math.min(b.hx, dx));
      const pz = Math.max(-b.hz, Math.min(b.hz, dz));
      const ox = dx - px;
      const oz = dz - pz;
      const d2 = ox * ox + oz * oz;
      if (d2 > radius * radius) continue;
      const d = Math.sqrt(d2) || 0.001;
      const push = new THREE.Vector3((ox / d) * (radius - d), 0, (oz / d) * (radius - d));
      return push;
    }
    return null;
  }

  /* -------------------------------------------------------------- night */

  setPhase(p) {
    this.phase = p;
    // dusk (0) -> deep night (0.55) -> pre-dawn (1)
    const dusk = { top: 0x121c30, bot: 0x5c3126, glow: 0x7a3a1e, fog: 0x1a1520, hemi: 0.85, moon: 1.15, stars: 0.25 };
    const night = { top: 0x04070e, bot: 0x0b1220, glow: 0x2a1a12, fog: 0x070b13, hemi: 0.55, moon: 1.75, stars: 0.95 };
    const dawn = { top: 0x1a2740, bot: 0x5a4452, glow: 0x8a5a3a, fog: 0x1c1a24, hemi: 0.9, moon: 1.1, stars: 0.3 };
    let a; let b; let t;
    if (p < 0.55) { a = dusk; b = night; t = p / 0.55; } else { a = night; b = dawn; t = (p - 0.55) / 0.45; }
    const lerpC = (x, y) => new THREE.Color(x).lerp(new THREE.Color(y), t);
    this.skyMat.uniforms.uTop.value.copy(lerpC(a.top, b.top));
    this.skyMat.uniforms.uBottom.value.copy(lerpC(a.bot, b.bot));
    this.skyMat.uniforms.uGlow.value.copy(lerpC(a.glow, b.glow));
    this.scene.fog.color.copy(lerpC(a.fog, b.fog));
    this.hemi.intensity = a.hemi + (b.hemi - a.hemi) * t;
    this.moonLight.intensity = a.moon + (b.moon - a.moon) * t;
    if (this.stars) this.stars.material.opacity = a.stars + (b.stars - a.stars) * t;
  }

  update(dt, elapsed) {
    this.time += dt;
    this.seaMat.uniforms.uTime.value = this.time;

    for (const s of this.searchlights) {
      const a = elapsed * s.speed + s.phase;
      s.mesh.rotation.set(Math.sin(a * 0.7) * 0.42, a, Math.cos(a * 0.5) * 0.3);
    }
    if (this.beaconPoints) {
      this.beaconPoints.material.opacity = 0.45 + 0.5 * (Math.sin(elapsed * 3.2) * 0.5 + 0.5);
    }
    for (const f of this.fires) this.fx.smokePlume(f, dt);
  }
}
