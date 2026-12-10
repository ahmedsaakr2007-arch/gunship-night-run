// Game: owns the scene, the mission state machine and the frame loop.
// Scoring is delegated to a sink (see score.js). Packaging wraps these files
// unchanged (see README-ANDROID.md).

import * as THREE from 'three';
import { WORLD, HELI, CAMERA, MISSION, QUALITY, AIM, ENEMY } from './config.js';
import { Platform } from './platform.js';
import { World } from './world.js';
import { FX } from './fx.js';
import { Helicopter, CameraRig } from './heli.js';
import { Weapons } from './weapons.js';
import { buildTargets } from './targets.js';
import { HUD } from './hud.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { LocalScoreSink } from './score.js';

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();

function wrapPi(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.state = 'title';
    this.clock = new THREE.Clock();
    this.elapsed = 0;
    this.missionTime = 0;
    this.kills = 0;
    this.primariesDestroyed = 0;
    this.primaryTotal = 0;
    this.gunshipMode = false;
    this.lockedTarget = null;
    this.missileWarning = 0;
    this.inputOverride = null;
    this.frameTimes = [];
    this.lastStats = { fps: 0, p50: 0, p95: 0 };
    this.scoreSink = new LocalScoreSink();
    this.dprScale = 1;
    this.manual = false;
    this._lastDprChange = 0;

    this.initRenderer();
    this.initScene();
    this.initUI();

    this.audio = new Audio();
    this.input = new Input(document.getElementById('app'));
    this.hud = new HUD();
    this.hud.setTargets(this.targets);
  }

  /* ------------------------------------------------------------ renderer */

  initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas, antialias: true, powerPreference: 'high-performance', alpha: false,
    });
    this.renderer.setPixelRatio(Platform.dpr(QUALITY.dprCap) * this.dprScale);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.setClearColor(0x05070c, 1);
    this.camera = new THREE.PerspectiveCamera(64, 1, 0.5, 5000);
    this.contextLost = false;

    // A wrapper that stays alive can still lose the WebGL context (rotation,
    // backgrounding, driver reset). Gameplay state lives in plain JS objects and
    // is untouched here; only renderer resources are rebuilt.
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
    }, false);
    this.canvas.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
      this.restoreRenderer();
    }, false);

    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 120));
  }

  // Re-upload GPU resources after a context restore, then draw one frame.
  restoreRenderer() {
    const dpr = Platform.dpr(QUALITY.dprCap) * this.dprScale;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    const reupload = (tex) => { if (tex) tex.needsUpdate = true; };
    this.scene.traverse((o) => {
      if (!o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        reupload(m.map);
        reupload(m.emissiveMap);
        reupload(m.alphaMap);
        if (m.uniforms) {
          for (const k of Object.keys(m.uniforms)) {
            const v = m.uniforms[k].value;
            if (v && v.isTexture) reupload(v);
          }
        }
        m.needsUpdate = true;
      }
    });
    this.fx.resize(window.innerHeight * this.renderer.getPixelRatio(), this.camera.fov);
    this.renderer.render(this.scene, this.camera);
    this.contextLossCount = (this.contextLossCount || 0) + 1;
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / h;
    const portrait = aspect < 1;
    this.camera.fov = portrait ? CAMERA.fovPortrait : CAMERA.fovLandscape;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(Platform.dpr(QUALITY.dprCap) * this.dprScale);
    if (this.fx) this.fx.resize(h * this.renderer.getPixelRatio(), this.camera.fov);

    // HUD scaling rule: the HUD is designed against a 390 x 844 box and scaled
    // by min(vw/390, vh/844), clamped so it neither crops nor shrinks to nothing.
    const hudScale = Math.max(0.78, Math.min(1.3, Math.min(w / 390, h / 844)));
    document.documentElement.style.setProperty('--s', hudScale.toFixed(3));
  }

  /* --------------------------------------------------------------- scene */

  initScene() {
    this.scene = new THREE.Scene();
    this.fx = new FX(this.scene, this.renderer);
    this.fx.resize(window.innerHeight * this.renderer.getPixelRatio(), this.camera.fov);
    this.world = new World(this.scene, this.fx);
    this.world.setPhase(0);
    this.heli = new Helicopter(this.scene);
    this.rig = new CameraRig(this.camera);
    this.weapons = new Weapons({
      scene: this.scene, fx: this.fx, world: this.world, heli: this.heli,
      camera: this.camera, audio: this.audio,
    });
    this.targets = buildTargets(this.scene, this.world);
    // primary classification is explicit on every enemy type in ENEMY, never inferred
    // from a type list here, so a new type cannot silently count as primary or not.
    this.primaryTotal = this.targets.filter((t) => ENEMY[t.type] && ENEMY[t.type].primary).length;
    this.primariesDestroyed = 0;

    // mission time gates the drone so the first minute is not a swarm
    this.targets.forEach((t) => { if (t.type === 'drone') t.activateAt = 22; });

    this.weapons.onEvent = (e) => this.scoreSink.onEvent(e);
    // counting happens on the targetDestroyed event (see ctx.emit); this keeps
    // only the feedback so a kill is counted exactly once
    this.weapons.onHitFeedback = (target, res) => {
      if (res.killed) {
        this.audio.explosion(0.6);
        this.hudFlash = 0.4;
      }
    };

    this.burning = [];
    this.attractT = 0;
  }

  initUI() {
    this.screens = {
      title: document.getElementById('screen-title'),
      brief: document.getElementById('screen-brief'),
      pause: document.getElementById('screen-pause'),
      end: document.getElementById('screen-end'),
    };
    document.getElementById('brief-list').innerHTML = MISSION.brief.map((l) => `<li>${l}</li>`).join('');
    document.getElementById('brief-targets').textContent = '5';

    const show = (name) => {
      Object.values(this.screens).forEach((s) => s.classList.remove('is-active'));
      if (name) this.screens[name].classList.add('is-active');
    };
    this.showScreen = show;

    document.getElementById('btn-start').addEventListener('click', () => {
      this.audio.init();
      this.audio.resume();
      show('brief');
    });
    document.getElementById('btn-launch').addEventListener('click', () => this.startMission());
    // resume must clear the manual pause reason, not just flip the game state:
    // a stale reason keeps isHeld() true and a later visibility resume never lands.
    document.getElementById('btn-resume').addEventListener('click', () => Platform.resumeWith('manual'));
    document.getElementById('btn-restart-pause').addEventListener('click', () => this.startMission());
    document.getElementById('btn-quit').addEventListener('click', () => this.toMenu());
    document.getElementById('btn-again').addEventListener('click', () => this.startMission());
    document.getElementById('btn-menu').addEventListener('click', () => this.toMenu());
  }

  /* ------------------------------------------------------------- mission */

  startMission() {
    // reset world state
    for (const t of this.targets) this.scene.remove(t.group);
    this.targets = buildTargets(this.scene, this.world);
    this.targets.forEach((t) => { if (t.type === 'drone') t.activateAt = 22; });
    this.hud.setTargets(this.targets);

    this.heli.state.x = HELI.start.x;
    this.heli.state.y = HELI.start.y;
    this.heli.state.z = HELI.start.z;
    this.heli.state.heading = (HELI.startHeading * Math.PI) / 180;
    this.heli.state.speed = HELI.cruiseSpeed;
    this.heli.state.vy = 0;
    this.heli.state.hull = HELI.hull;
    this.heli.state.fuel = HELI.fuel;
    this.heli.state.alive = true;
    this.heli.group.rotation.set(0, this.heli.state.heading, 0);
    this.heli.group.position.set(HELI.start.x, HELI.start.y, HELI.start.z);
    this.heli.shake = 0;
    this.heli.assist = true;

    this.weapons.reset();
    this.kills = 0;
    this.missionTime = 0;
    this.gunshipMode = false;
    this.lockedTarget = null;
    this.weapons.lockTarget = null;
    this.missileWarning = 0;
    this.rig.setMode('chase');
    this.rig.initialised = false;
    this.world.setPhase(0);
    this.scoreSink.reset({ id: MISSION.id, title: MISSION.title });
    this.scoreSink.onEvent({ type: 'missionStart', mission: { id: MISSION.id, title: MISSION.title } });

    this.state = 'playing';
    this.showScreen(null);
    this.hud.show(true);
    this.input.setEnabled(true);
    this.input.state.aim.x = 0;
    this.input.state.aim.y = 0;
    this.audio.init();
    this.audio.resume();
  }

  toMenu() {
    this.state = 'title';
    this.hud.show(false);
    this.input.setEnabled(false);
    this.showScreen('title');
  }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.input.setEnabled(false);
    this.showScreen('pause');
  }

  resume() {
    if (this.state !== 'paused') return;
    // belt and braces: the run is running again, so no manual reason may stay
    // held. A stale one would keep isHeld() true and swallow a later resume.
    Platform.clearReason('manual');
    this.state = 'playing';
    this.input.setEnabled(true);
    this.showScreen(null);
  }

  endMission(outcome) {
    if (this.state !== 'playing') return;
    this.state = outcome === 'complete' ? 'complete' : 'failed';
    this.input.setEnabled(false);
    this.scoreSink.onEvent({ type: 'missionEnd', outcome, time: this.missionTime });
    const summary = this.scoreSink.finish({ hull: this.heli.state.hull, time: this.missionTime });
    this.showEnd(outcome, summary);
    this.hud.show(false);
  }

  showEnd(outcome, summary) {
    const kicker = document.getElementById('end-kicker');
    const title = document.getElementById('end-title');
    if (outcome === 'complete') {
      kicker.textContent = 'MISSION COMPLETE';
      title.textContent = 'Port Strike';
    } else if (outcome === 'timeout') {
      kicker.textContent = 'SORTIE SCRUBBED';
      title.textContent = 'Out of time';
    } else {
      kicker.textContent = 'AIRCRAFT DOWN';
      title.textContent = 'Signal lost';
    }
    // two separate readouts: the primary fraction can never exceed its denominator
    document.getElementById('end-prim').textContent = `${Math.min(this.primariesDestroyed, this.primaryTotal)}/${this.primaryTotal}`;
    document.getElementById('end-kills').textContent = String(this.kills);
    const m = Math.floor(this.missionTime / 60);
    const s = Math.floor(this.missionTime % 60);
    document.getElementById('end-time').textContent = `${m}:${s.toString().padStart(2, '0')}`;
    document.getElementById('end-acc').textContent = `${Math.round(summary.accuracy * 100)}%`;
    document.getElementById('end-hull').textContent = `${Math.round(this.heli.state.hull)}%`;
    document.getElementById('end-points').textContent = String(summary.points);
    const stars = document.getElementById('end-stars');
    stars.textContent = '★'.repeat(summary.stars) + '☆'.repeat(Math.max(0, 4 - summary.stars));
    this.showScreen('end');
  }

  objectiveText() {
    const left = this.targets.filter((t) => t.alive && (t.type === 'aaa' || t.type === 'apc' || t.type === 'mg')).length;
    if (left === 0) return 'All targets down. Bring the aircraft home.';
    if (this.lockedTarget) return `${this.lockedTarget.cfg.name} locked · ${left} primary target${left > 1 ? 's' : ''} left`;
    return `${left} primary target${left > 1 ? 's' : ''} left in the port`;
  }

  /* --------------------------------------------------------------- input */

  currentInput() {
    if (this.inputOverride) {
      const o = this.inputOverride;
      if (o.aim) {
        this.input.state.aim.x = o.aim.x || 0;
        this.input.state.aim.y = o.aim.y || 0;
      }
      return { yaw: o.yaw || 0, climb: o.climb || 0, fire: Boolean(o.fire) };
    }
    return this.input.state;
  }

  handleActions() {
    const inp = this.input;
    if (inp.consume('orbit')) this.toggleGunshipMode();
    if (inp.consume('assist')) {
      this.heli.assist = !this.heli.assist;
      this.audio.beep(this.heli.assist ? 980 : 620, 0.05, 0.1);
    }
    if (inp.consume('thermal')) {
      this.thermal = !this.thermal;
      document.body.classList.toggle('thermal', this.thermal);
      this.audio.beep(760, 0.05, 0.08);
    }
    if (inp.consume('pause')) {
      if (this.state === 'playing') Platform.pauseWith('manual');
      else if (this.state === 'paused') Platform.resumeWith('manual');
    }
    if (this.state !== 'playing') return;
    const w = this.weapons;
    // direct buttons select the weapon and fire it; digits only select
    if (inp.consume('rockets')) { w.selected = 'rockets'; w.fireRockets(this.input.aimNdc(), this.targets, this.ctx); }
    if (inp.consume('flares')) w.dropFlares();
    if (inp.consume('missiles')) { w.selected = 'missiles'; w.fireMissile(this.lockedTarget, this.ctx); }
    if (inp.consume('aam')) { w.selected = 'aam'; w.fireAam(this.input.aimNdc(), this.targets); }
    if (inp.consume('sel-rockets')) w.selected = 'rockets';
    if (inp.consume('sel-missiles')) w.selected = 'missiles';
    if (inp.consume('sel-aam')) w.selected = 'aam';
    if (inp.consume('fire2')) {
      if (w.selected === 'rockets') w.fireRockets(this.input.aimNdc(), this.targets, this.ctx);
      else if (w.selected === 'missiles') w.fireMissile(this.lockedTarget, this.ctx);
      else w.fireAam(this.input.aimNdc(), this.targets);
    }
  }

  toggleGunshipMode() {
    if (!this.targets.some((t) => t.alive)) return;
    this.gunshipMode = !this.gunshipMode;
    this.rig.setMode(this.gunshipMode ? 'orbit' : 'chase');
    this.audio.beep(this.gunshipMode ? 1040 : 520, 0.08, 0.12);
  }

  /* ---------------------------------------------------------------- lock */

  updateLock() {
    const aim = this.weapons.aimRay(this.input.aimNdc());
    let best = null;
    let bestScore = Infinity;
    for (const t of this.targets) {
      if (!t.alive) continue;
      const p = t.lockPoint(_v2);
      const to = _v.subVectors(p, aim.origin);
      const dist = to.length();
      if (dist > 900) continue;
      const dot = to.normalize().dot(aim.dir);
      if (dot <= 0) continue;
      const angle = Math.acos(Math.min(1, dot));
      const threshold = AIM.softLockAngle + t.radius / Math.max(40, dist) * 0.6;
      if (angle > threshold) continue;
      const score = angle + dist * 1e-5;
      if (score < bestScore) { bestScore = score; best = t; }
    }
    if (best !== this.lockedTarget) {
      if (best) this.audio.lock();
      this.lockedTarget = best;
      this.weapons.lockTarget = best;
    }
  }

  /* ---------------------------------------------------------------- loop */

  start() {
    let last = performance.now();
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      if (this.manual) return;
      if (this.contextLost) return;
      const now = performance.now();
      const raw = Math.max(0.0005, (now - last) / 1000);
      last = now;
      const dt = Math.min(0.05, raw);
      this.elapsed += dt;
      this.tick(dt);
      this.render();
      this.sampleFrame(raw);
    };
    loop();
  }

  sampleFrame(rawDt) {
    this.frameTimes.push(rawDt);
    if (this.frameTimes.length > 240) this.frameTimes.shift();
    if (this.frameTimes.length % 30 === 0) {
      const sorted = [...this.frameTimes].sort((a, b) => a - b);
      const p = (q) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))] * 1000;
      const avg = sorted.reduce((a, b) => a + b, 0) / sorted.length;
      this.lastStats = {
        fps: Math.round(1 / avg),
        p50: Math.round(p(0.5)),
        p95: Math.round(p(0.95)),
        worst: Math.round(sorted[sorted.length - 1]),
        samples: sorted.length,
        dpr: Number((Platform.dpr(QUALITY.dprCap) * this.dprScale).toFixed(2)),
      };
      this.adaptQuality();
    }
  }

  // Drop resolution on slow hardware, recover when there is headroom.
  adaptQuality() {
    const now = performance.now();
    if (now - this._lastDprChange < 4000) return;
    const { fps } = this.lastStats;
    let next = this.dprScale;
    if (fps < 38 && this.dprScale > 0.55) next = Math.max(0.55, this.dprScale - 0.15);
    else if (fps > 57 && this.dprScale < 1) next = Math.min(1, this.dprScale + 0.1);
    if (next !== this.dprScale) {
      this.dprScale = next;
      this._lastDprChange = now;
      this.renderer.setPixelRatio(Platform.dpr(QUALITY.dprCap) * this.dprScale);
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
      this.fx.resize(window.innerHeight * this.renderer.getPixelRatio(), this.camera.fov);
    }
  }

  // Deterministic single frame, used by the capture and record tooling.
  stepFrame(dt) {
    const step = dt || 1 / 30;
    this.elapsed += step;
    this.tick(step);
    this.render();
    return this.lastStats;
  }

  tick(dt) {
    this.world.update(dt, this.elapsed);
    this.fx.update(dt);

    if (this.state === 'playing') this.updatePlaying(dt);
    else if (this.state === 'title') this.updateAttract(dt);
    else if (this.state === 'paused') {
      // the pause toggle has to work while paused, so Escape can undo Escape.
      // handleActions() only runs from updatePlaying, so consume it here too,
      // then drop any other queued action so nothing fires on resume.
      if (this.input.consume('pause')) Platform.resumeWith('manual');
      this.input.pressed.clear();
      // keep the scene alive but frozen; camera holds
      this.rig.update(dt * 0.2, this.heli, null, 0, null);
    } else {
      // end screens: keep the wreck burning, drift the camera
      this.heli.update(dt, { yaw: 0, climb: 0 }, this.world);
      this.rig.update(dt, this.heli, null, this.heli.shake, null);
      for (const t of this.targets) t.updateWreck(dt, this.ctx);
    }
  }

  updateAttract(dt) {
    this.attractT += dt;
    const a = this.attractT * 0.05;
    const r = 330;
    this.camera.position.set(Math.sin(a) * r, 118 + Math.sin(this.attractT * 0.18) * 10, -520 + Math.cos(a) * 40);
    this.camera.lookAt(Math.sin(a) * 60, 42, -120);
    this.heli.rotorSpin += dt * 18;
    this.heli.rotor.rotation.y = this.heli.rotorSpin;
    this.heli.group.position.set(HELI.start.x, HELI.start.y, HELI.start.z);
    this.heli.group.rotation.set(0, this.heli.state.heading, 0);
    for (const t of this.targets) {
      if (t.alive && t.turret) t.turret.rotation.y = Math.sin(this.attractT * 0.4 + t.pathPhase) * 0.8;
    }
  }

  updatePlaying(dt) {
    this.missionTime += dt;
    this.world.setPhase(Math.min(1, this.missionTime / MISSION.timeLimit));

    this.handleActions();

    const inp = this.currentInput();
    this.input.update(dt);

    // gunship orbit autopilot
    let yaw = inp.yaw;
    let climb = inp.climb;
    if (this.gunshipMode) {
      const tgt = this.lockedTarget || this.targets.find((t) => t.alive && t.type !== 'tank');
      if (tgt) {
        const s = this.heli.state;
        const dx = tgt.group.position.x - s.x;
        const dz = tgt.group.position.z - s.z;
        const dist = Math.hypot(dx, dz);
        const ang = Math.atan2(dx, dz);
        let desired;
        if (dist > CAMERA.orbitRadius + 40) desired = ang + 0.55;
        else if (dist < CAMERA.orbitRadius - 50) desired = ang + 2.4;
        else desired = ang + Math.PI / 2;
        const err = wrapPi(desired - s.heading);
        yaw = Math.max(-1, Math.min(1, err / 0.35));
        const wantY = Math.max(HELI.minAltitude + 20, tgt.group.position.y + 62);
        climb = Math.max(-1, Math.min(1, (wantY - s.y) / 40));
      }
    }

    this.heli.update(dt, { yaw, climb }, this.world);
    this.audio.setFlight(this.heli.state.speed, this.heli.state.vy);

    // fuel
    const s = this.heli.state;
    if (s.alive) {
      s.fuel = Math.max(0, s.fuel - HELI.fuelBurn * dt);
      if (s.fuel <= 0) {
        this.audio.warn();
        this.endMission('failed');
        return;
      }
    }

    // weapons + aim
    const aimNdc = this.input.aimNdc();
    this.updateLock();
    this.weapons.update(dt, this.targets, this.ctx);
    if (inp.fire) this.weapons.fireGun(dt, aimNdc, this.targets, this.ctx);

    const aimPoint = this.weapons.resolveAimPoint(aimNdc);
    this.heli.aimTurret(aimPoint);

    // targets
    const droneNear = this.targets.some((t) => t.alive && t.type === 'drone'
      && t.group.position.distanceTo(this.heli.group.position) < 170);
    this.missileWarning = droneNear ? 1 : Math.max(0, this.missileWarning - dt);

    for (const t of this.targets) {
      if (t.type === 'drone' && t.activateAt && this.missionTime < t.activateAt) continue;
      if (t.type === 'drone' && t.activateAt && !t._launched) {
        t._launched = true;
        this.audio.beep(1400, 0.12, 0.1);
      }
      t.update(dt, this.ctx);
    }

    // camera
    const orbitTarget = this.gunshipMode
      ? (this.lockedTarget ? this.lockedTarget.group.position : null)
      : null;
    this.rig.update(dt, this.heli, aimPoint, this.heli.shake + (this.weapons.shotsThisFrame ? 0.02 : 0), orbitTarget);

    this.hud.update(this, dt, this.camera);
    this.weapons.shotsThisFrame = 0;

    // end conditions
    if (!s.alive) { this.endMission('failed'); return; }
    // a mission with no primaries defined must never complete on the first frame
    if (this.primaryTotal > 0 && this.primariesDestroyed >= this.primaryTotal) { this.endMission('complete'); return; }
    if (this.missionTime >= MISSION.timeLimit) { this.endMission('timeout'); return; }
  }

  get ctx() {
    if (!this._ctx) {
      this._ctx = {
        heli: this.heli,
        fx: this.fx,
        world: this.world,
        audio: this.audio,
        elapsed: 0,
        emit: (e) => {
          // one place counts a destruction, whatever caused it: direct fire,
          // splash or a ram. onHitFeedback no longer counts, so nothing is
          // counted twice and nothing is missed.
          if (e && e.type === 'targetDestroyed' && e.target && !e.target._counted) {
            e.target._counted = true;
            this.kills += 1;
            if (ENEMY[e.target.type] && ENEMY[e.target.type].primary) this.primariesDestroyed += 1;
          }
          this.weapons.onEvent(e);
        },
        onPlayerHit: (amount, source) => {
          if (this.state !== 'playing') return;
          const dealt = this.heli.applyDamage(amount);
          if (dealt > 0) {
            this.audio.beep(150, 0.06, 0.05);
            this.scoreSink.onEvent({
              type: 'playerDamaged', amount: dealt, source, hull: this.heli.state.hull,
            });
            if (this.heli.state.hull <= 0) {
              this.scoreSink.onEvent({ type: 'playerDestroyed' });
            }
          }
        },
        splash: (point, radius, damage, exclude) => {
          this.weapons.splash(point, radius, damage, this.targets, this.ctx, exclude);
        },
      };
    }
    this._ctx.elapsed = this.elapsed;
    return this._ctx;
  }

  render() {
    if (this.contextLost) return;
    this.renderer.render(this.scene, this.camera);
  }
}
