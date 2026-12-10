// Procedural VFX: particles, explosions, tracers, smoke. No external assets -
// every texture here is drawn into a canvas at boot.

import * as THREE from 'three';

function softDot(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,255,255,0.55)') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, inner);
  grd.addColorStop(0.35, mid);
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function smokePuff() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 2, 32, 32, 31);
  grd.addColorStop(0, 'rgba(255,255,255,0.85)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.35)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const VERT = `
  attribute float size;
  attribute float alpha;
  attribute vec3 pcolor;
  uniform float uScale;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vColor = pcolor;
    vAlpha = alpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = max(1.0, size * uScale / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG_ADD = `
  uniform sampler2D uTex;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uTex, gl_PointCoord);
    gl_FragColor = vec4(vColor, 1.0) * t.a * vAlpha;
  }
`;

const FRAG_SOFT = `
  uniform sampler2D uTex;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uTex, gl_PointCoord);
    gl_FragColor = vec4(vColor, t.a * vAlpha);
  }
`;

class ParticleField {
  constructor(scene, opts) {
    const count = opts.count || 400;
    this.count = count;
    this.cursor = 0;
    this.pos = new Float32Array(count * 3);
    this.col = new Float32Array(count * 3);
    this.size = new Float32Array(count);
    this.alpha = new Float32Array(count);
    this.vel = new Float32Array(count * 3);
    this.life = new Float32Array(count);
    this.maxLife = new Float32Array(count);
    this.drag = new Float32Array(count);
    this.grav = new Float32Array(count);
    this.grow = new Float32Array(count);
    this.baseSize = new Float32Array(count);
    this.baseAlpha = new Float32Array(count);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('pcolor', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);

    this.mat = new THREE.ShaderMaterial({
      uniforms: { uTex: { value: opts.texture }, uScale: { value: 600 } },
      vertexShader: VERT,
      fragmentShader: opts.additive ? FRAG_ADD : FRAG_SOFT,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
    this.geo = geo;
  }

  setScale(v) { this.mat.uniforms.uScale.value = v; }

  spawn(p) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.count;
    const i3 = i * 3;
    this.pos[i3] = p.position.x; this.pos[i3 + 1] = p.position.y; this.pos[i3 + 2] = p.position.z;
    const v = p.velocity || { x: 0, y: 0, z: 0 };
    this.vel[i3] = v.x; this.vel[i3 + 1] = v.y; this.vel[i3 + 2] = v.z;
    const c = p.color || { r: 1, g: 1, b: 1 };
    this.col[i3] = c.r; this.col[i3 + 1] = c.g; this.col[i3 + 2] = c.b;
    this.baseSize[i] = p.size || 2;
    this.size[i] = p.size || 2;
    this.baseAlpha[i] = p.alpha == null ? 1 : p.alpha;
    this.alpha[i] = this.baseAlpha[i];
    this.maxLife[i] = p.life || 1;
    this.life[i] = this.maxLife[i];
    this.drag[i] = p.drag == null ? 1.6 : p.drag;
    this.grav[i] = p.gravity == null ? 0 : p.gravity;
    this.grow[i] = p.grow == null ? 0 : p.grow;
  }

  update(dt) {
    const { pos, vel, life, maxLife, alpha, size, drag, grav, grow, baseSize, baseAlpha } = this;
    for (let i = 0; i < this.count; i++) {
      if (life[i] <= 0) { if (alpha[i] !== 0) { alpha[i] = 0; size[i] = 0; } continue; }
      life[i] -= dt;
      const i3 = i * 3;
      const d = Math.exp(-drag[i] * dt);
      vel[i3] *= d; vel[i3 + 1] = vel[i3 + 1] * d - grav[i] * dt; vel[i3 + 2] *= d;
      pos[i3] += vel[i3] * dt;
      pos[i3 + 1] += vel[i3 + 1] * dt;
      pos[i3 + 2] += vel[i3 + 2] * dt;
      if (pos[i3 + 1] < 0.2 && grav[i] > 0) { pos[i3 + 1] = 0.2; vel[i3 + 1] *= -0.25; }
      const t = Math.max(0, life[i] / maxLife[i]);
      alpha[i] = baseAlpha[i] * (t < 0.35 ? t / 0.35 : 1);
      size[i] = baseSize[i] * (1 + grow[i] * (1 - t));
      if (life[i] <= 0) { alpha[i] = 0; size[i] = 0; }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.alpha.needsUpdate = true;
    this.geo.attributes.size.needsUpdate = true;
    this.geo.attributes.pcolor.needsUpdate = true;
  }
}

class TracerPool {
  constructor(scene, count = 40, color = 0xffd27a) {
    this.pool = [];
    const geo = new THREE.BoxGeometry(0.16, 0.16, 1);
    geo.translate(0, 0, 0.5);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending,
        depthWrite: false, toneMapped: false,
      });
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      m.frustumCulled = false;
      scene.add(m);
      this.pool.push({ mesh: m, life: 0, maxLife: 1, from: new THREE.Vector3(), to: new THREE.Vector3() });
    }
    this.cursor = 0;
  }

  fire(from, to, opts = {}) {
    const t = this.pool[this.cursor];
    this.cursor = (this.cursor + 1) % this.pool.length;
    t.from.copy(from); t.to.copy(to);
    t.life = opts.life || 0.075;
    t.maxLife = t.life;
    const m = t.mesh;
    m.material.color.setHex(opts.color || 0xffd27a);
    m.material.opacity = opts.opacity == null ? 1 : opts.opacity;
    m.position.copy(from);
    m.lookAt(to);
    m.scale.set(opts.width || 1, opts.width || 1, from.distanceTo(to));
    m.visible = true;
  }

  update(dt) {
    for (const t of this.pool) {
      if (t.life <= 0) continue;
      t.life -= dt;
      if (t.life <= 0) { t.mesh.visible = false; t.mesh.material.opacity = 0; continue; }
      t.mesh.material.opacity = Math.max(0, t.life / t.maxLife);
    }
  }
}

export class FX {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.fireTex = softDot('rgba(255,255,255,1)', 'rgba(255,190,120,0.6)');
    this.smokeTex = smokePuff();
    this.sparkTex = softDot('rgba(255,255,255,1)', 'rgba(255,255,255,0.8)');

    this.fire = new ParticleField(scene, { count: 420, texture: this.fireTex, additive: true });
    this.sparks = new ParticleField(scene, { count: 500, texture: this.sparkTex, additive: true });
    this.smoke = new ParticleField(scene, { count: 460, texture: this.smokeTex, additive: false });
    this.playerTracers = new TracerPool(scene, 24, 0xffe0a0);
    this.enemyTracers = new TracerPool(scene, 40, 0xff6a3d);
    this._v = new THREE.Vector3();
    this._q = new THREE.Quaternion();
  }

  resize(heightPx, fovDeg) {
    const scale = (heightPx * 0.5) / Math.tan((fovDeg * Math.PI) / 360);
    this.fire.setScale(scale);
    this.sparks.setScale(scale);
    this.smoke.setScale(scale);
  }

  impact(pos, normal, scale = 1) {
    const n = normal || { x: 0, y: 1, z: 0 };
    for (let i = 0; i < 5 * scale; i++) {
      this.sparks.spawn({
        position: pos,
        velocity: {
          x: n.x * 6 + (Math.random() - 0.5) * 16,
          y: n.y * 6 + Math.random() * 12,
          z: n.z * 6 + (Math.random() - 0.5) * 16,
        },
        color: { r: 1, g: 0.82, b: 0.45 },
        size: 1.1 * scale, life: 0.18 + Math.random() * 0.2, drag: 2.2, gravity: 12,
      });
    }
    this.fire.spawn({
      position: pos, velocity: { x: 0, y: 1, z: 0 },
      color: { r: 1, g: 0.7, b: 0.35 }, size: 2.6 * scale, life: 0.1, drag: 4,
    });
    this.smoke.spawn({
      position: pos, velocity: { x: (Math.random() - 0.5) * 3, y: 2.2, z: (Math.random() - 0.5) * 3 },
      color: { r: 0.16, g: 0.15, b: 0.15 }, size: 3.2 * scale, alpha: 0.5,
      life: 0.9, drag: 1.1, grow: 2.2,
    });
  }

  explosion(pos, scale = 1) {
    const s = scale;
    // core flash
    this.fire.spawn({
      position: pos, velocity: { x: 0, y: 0, z: 0 },
      color: { r: 1, g: 0.95, b: 0.8 }, size: 22 * s, life: 0.16, drag: 6, grow: 1.4,
    });
    for (let i = 0; i < 26 * s; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random();
      this.fire.spawn({
        position: pos,
        velocity: {
          x: Math.cos(a) * 14 * r * s, y: 6 + Math.random() * 16 * s, z: Math.sin(a) * 14 * r * s,
        },
        color: { r: 1, g: 0.45 + Math.random() * 0.4, b: 0.12 + Math.random() * 0.2 },
        size: (5 + Math.random() * 7) * s, life: 0.35 + Math.random() * 0.5, drag: 1.5, grow: 1.8,
      });
    }
    for (let i = 0; i < 40 * s; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 20 + Math.random() * 55 * s;
      this.sparks.spawn({
        position: pos,
        velocity: {
          x: Math.cos(a) * sp, y: Math.random() * 40 * s, z: Math.sin(a) * sp,
        },
        color: { r: 1, g: 0.75, b: 0.4 }, size: 1.4, life: 0.5 + Math.random() * 0.7, drag: 0.9, gravity: 22,
      });
    }
    for (let i = 0; i < 18 * s; i++) {
      this.smoke.spawn({
        position: { x: pos.x + (Math.random() - 0.5) * 8 * s, y: pos.y + Math.random() * 6, z: pos.z + (Math.random() - 0.5) * 8 * s },
        velocity: { x: (Math.random() - 0.5) * 5, y: 3 + Math.random() * 5, z: (Math.random() - 0.5) * 5 },
        color: { r: 0.1, g: 0.095, b: 0.09 }, size: 8 * s, alpha: 0.7,
        life: 2.4 + Math.random() * 2.4, drag: 0.55, grow: 3.2,
      });
    }
  }

  smokePlume(pos, dt) {
    if (Math.random() > dt * 9) return;
    this.smoke.spawn({
      position: { x: pos.x + (Math.random() - 0.5) * 4, y: pos.y + Math.random() * 3, z: pos.z + (Math.random() - 0.5) * 4 },
      velocity: { x: (Math.random() - 0.5) * 2.4, y: 5 + Math.random() * 4, z: (Math.random() - 0.5) * 2.4 },
      color: { r: 0.09, g: 0.085, b: 0.08 }, size: 7, alpha: 0.42,
      life: 4.5, drag: 0.35, grow: 3.6,
    });
    if (Math.random() > 0.55) {
      this.fire.spawn({
        position: { x: pos.x + (Math.random() - 0.5) * 3, y: pos.y + 0.5, z: pos.z + (Math.random() - 0.5) * 3 },
        velocity: { x: (Math.random() - 0.5) * 2, y: 4 + Math.random() * 3, z: (Math.random() - 0.5) * 2 },
        color: { r: 1, g: 0.45, b: 0.12 }, size: 4.5, life: 0.7, drag: 0.9, grow: 1.2,
      });
    }
  }

  muzzleFlash(pos, dir) {
    this.fire.spawn({
      position: pos, velocity: { x: dir.x * 12, y: dir.y * 12, z: dir.z * 12 },
      color: { r: 1, g: 0.85, b: 0.55 }, size: 3.2, life: 0.055, drag: 5,
    });
  }

  flareBurst(pos) {
    for (let i = 0; i < 14; i++) {
      this.fire.spawn({
        position: pos,
        velocity: { x: (Math.random() - 0.5) * 26, y: -4 - Math.random() * 10, z: (Math.random() - 0.5) * 26 },
        color: { r: 1, g: 0.9, b: 0.65 }, size: 2.6, life: 1.6 + Math.random(), drag: 0.35, gravity: 6,
      });
    }
  }

  update(dt) {
    this.fire.update(dt);
    this.sparks.update(dt);
    this.smoke.update(dt);
    this.playerTracers.update(dt);
    this.enemyTracers.update(dt);
  }
}
