// HUD: every readout is driven by live sim state. No decorative numbers.

import * as THREE from 'three';
import { WORLD, MISSION, HELI, GUN, ROCKETS, MISSILES, FLARES , ENEMY} from './config.js';

const _v = new THREE.Vector3();

function fmtTime(s) {
  const m = Math.floor(s / 60);
  const ss = Math.floor(s % 60);
  return `${m}:${ss.toString().padStart(2, '0')}`;
}

export class HUD {
  constructor() {
    this.root = document.getElementById('hud');
    this.el = {
      timer: document.getElementById('hud-timer'),
      kills: document.getElementById('hud-kills'),
      prim: document.getElementById('hud-prim'),
      total: document.getElementById('hud-total'),
      hull: document.getElementById('bar-hull'),
      hullTxt: document.getElementById('hull-val'),
      fuel: document.getElementById('bar-fuel'),
      fuelTxt: document.getElementById('fuel-val'),
      heat: document.getElementById('bar-heat'),
      heatTxt: document.getElementById('heat-val'),
      ammo: document.getElementById('ammo-gun'),
      rockets: document.getElementById('ammo-rockets'),
      missiles: document.getElementById('ammo-missiles'),
      flares: document.getElementById('ammo-flares'),
      aam: document.getElementById('ammo-aam'),
      alt: document.getElementById('readout-alt'),
      spd: document.getElementById('readout-spd'),
      hdg: document.getElementById('readout-hdg'),
      reticle: document.getElementById('reticle'),
      lase: document.getElementById('lase-ring'),
      lockBox: document.getElementById('lock-box'),
      warn: document.getElementById('warnings'),
      stickBase: document.getElementById('stick-base'),
      stickKnob: document.getElementById('stick-knob'),
      minimap: document.getElementById('minimap'),
      mode: document.getElementById('mode-chip'),
      objective: document.getElementById('objective-text'),
    };
    this.bars = new Map();
    this.barCache = new Map();
    this.mapCtx = this.el.minimap.getContext('2d');
    this.bars_ = [];
    this.barEls = [];
    for (let i = 0; i < 6; i++) {
      const d = document.createElement('div');
      d.className = 'tbar';
      d.innerHTML = '<i></i><b></b>';
      d.style.display = 'none';
      this.root.appendChild(d);
      this.barEls.push({ root: d, fill: d.querySelector('i'), label: d.querySelector('b'), target: null });
    }
    this._warnCache = '';
    this._textTick = 0;
  }

  setTargets(targets) {
    this.targets = targets;
    const primary = targets.filter((t) => ENEMY[t.type] && ENEMY[t.type].primary).length;
    this.el.total.textContent = String(primary);
  }

  show(v) { this.root.classList.toggle('is-hidden', !v); }

  setBar(key, ratio, color) {
    const prev = this.barCache.get(key);
    if (prev != null && Math.abs(prev - ratio) < 0.004) return;
    this.barCache.set(key, ratio);
    const el = this.el[key];
    if (!el) return;
    el.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
    if (color) el.style.background = color;
  }

  update(game, dt, camera) {
    const s = game.heli.state;
    const w = game.weapons;
    this._textTick += dt;

    // bars every frame (transform only)
    this.setBar('hull', s.hull / HELI.hull, s.hull < 35 ? 'linear-gradient(90deg,#ff3b30,#ff8a3b)' : undefined);
    this.setBar('fuel', s.fuel / HELI.fuel);
    this.setBar('heat', w.gunHeat / GUN.overheatLock,
      w.overheated ? 'linear-gradient(90deg,#ff3b30,#ffd24a)' : undefined);

    // text at 10Hz
    if (this._textTick > 0.1) {
      this._textTick = 0;
      this.el.timer.textContent = fmtTime(game.missionTime);
      this.el.kills.textContent = String(game.kills);
      this.el.prim.textContent = String(Math.min(game.primariesDestroyed, game.primaryTotal));
      this.el.hullTxt.textContent = `${Math.round(s.hull)}%`;
      this.el.fuelTxt.textContent = `${Math.round(s.fuel)}%`;
      this.el.heatTxt.textContent = w.overheated ? 'OVERHEAT' : `${Math.round(w.gunHeat)}%`;
      this.el.ammo.textContent = String(w.ammo);
      this.el.rockets.textContent = String(w.rockets);
      this.el.missiles.textContent = String(w.missiles);
      this.el.flares.textContent = String(w.flares);
      this.el.aam.textContent = String(w.aam);
      if (this._sel !== w.selected) {
        this._sel = w.selected;
        this.root.querySelectorAll('.ammo-row[data-w]').forEach((r) => r.classList.toggle('is-sel', r.dataset.w === w.selected));
      }
      this.el.alt.textContent = `${Math.round(s.y)} m`;
      this.el.spd.textContent = `${Math.round(s.speed * 3.6)} km/h`;
      const hdg = ((s.heading * 180 / Math.PI) % 360 + 360) % 360;
      this.el.hdg.textContent = `${Math.round(hdg).toString().padStart(3, '0')}°`;
      this.el.mode.textContent = game.gunshipMode ? 'GUNSHIP ORBIT' : (game.heli.assist ? 'FLIGHT ASSIST' : 'FREE FLIGHT');
      this.el.objective.textContent = game.objectiveText();

      // warnings
      const warns = [];
      if (w.overheated) warns.push('GUN OVERHEAT');
      if (s.hull < 35) warns.push('HULL CRITICAL');
      if (s.fuel < 18) warns.push('FUEL LOW');
      if (s.outsideAO) warns.push('LEAVING AO');
      if (game.missileWarning > 0) warns.push('DRONE INBOUND');
      const txt = warns.join(' · ');
      if (txt !== this._warnCache) {
        this._warnCache = txt;
        this.el.warn.textContent = txt;
        this.el.warn.classList.toggle('is-on', Boolean(txt));
      }
    }

    // reticle
    const rp = game.input.reticlePx();
    let rx = rp.x;
    let ry = rp.y;
    if (game.lockedTarget && game.lockedTarget.alive) {
      const p = this.project(game.lockedTarget.lockPoint(_v), camera);
      if (p.visible) {
        rx += (p.x - rx) * 0.55;
        ry += (p.y - ry) * 0.55;
      }
    }
    this.el.reticle.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    this.el.reticle.classList.toggle('is-locked', Boolean(game.lockedTarget));
    this.el.lase.style.setProperty('--lase', `${Math.round(w.laseProgress * 100)}%`);
    this.el.reticle.classList.toggle('is-lased', w.laseProgress >= 1);

    // joystick
    const stick = game.input.stick;
    if (stick.active) {
      this.el.stickBase.style.opacity = '0.9';
      this.el.stickBase.style.transform = `translate3d(${stick.ox}px, ${stick.oy}px, 0) translate(-50%, -50%)`;
      const dx = stick.x - stick.ox;
      const dy = stick.y - stick.oy;
      const len = Math.hypot(dx, dy);
      const k = len > 64 ? 64 / len : 1;
      this.el.stickKnob.style.opacity = '0.95';
      this.el.stickKnob.style.transform = `translate3d(${stick.ox + dx * k}px, ${stick.oy + dy * k}px, 0) translate(-50%, -50%)`;
    } else {
      this.el.stickBase.style.opacity = '0.35';
      // anchor to the stage box, not the window: a phone toolbar makes the
      // visible height smaller than the window and would push this off screen
      const stage = this.root.getBoundingClientRect();
      this.el.stickBase.style.transform = `translate3d(${stage.width * 0.18}px, ${stage.height * 0.78}px, 0) translate(-50%, -50%)`;
      this.el.stickKnob.style.opacity = '0';
    }

    this.updateTargetBars(game, camera);
    this.drawMinimap(game);
  }

  project(vec, camera) {
    _v.copy(vec).project(camera);
    return {
      x: (_v.x * 0.5 + 0.5) * window.innerWidth,
      y: (-_v.y * 0.5 + 0.5) * window.innerHeight,
      visible: _v.z < 1 && _v.z > -1,
    };
  }

  updateTargetBars(game, camera) {
    let slot = 0;
    for (const t of this.targets) {
      if (slot >= this.barEls.length) break;
      if (!t.alive) continue;
      const isLocked = game.lockedTarget === t;
      if (!isLocked && t.hp >= t.maxHp) continue;
      const p = this.project(t.lockPoint(_v), camera);
      if (!p.visible) continue;
      if (p.x < -60 || p.x > window.innerWidth + 60 || p.y < -60 || p.y > window.innerHeight + 60) continue;
      const el = this.barEls[slot++];
      el.root.style.display = 'block';
      el.root.style.transform = `translate3d(${p.x}px, ${p.y - 26}px, 0) translate(-50%, -50%)`;
      el.fill.style.transform = `scaleX(${Math.max(0, t.hp / t.maxHp)})`;
      el.label.textContent = t.cfg.name.toUpperCase();
      el.root.classList.toggle('is-locked', isLocked);
    }
    for (; slot < this.barEls.length; slot++) this.barEls[slot].root.style.display = 'none';
  }

  drawMinimap(game) {
    const ctx = this.mapCtx;
    const size = this.el.minimap.width;
    const half = size / 2;
    const scale = size / (WORLD.size * 1.05);
    ctx.clearRect(0, 0, size, size);
    // sea
    ctx.fillStyle = '#08131c';
    ctx.fillRect(0, 0, size, size);
    // land
    const coastY = half + WORLD.coastZ * scale;
    ctx.fillStyle = '#151a20';
    ctx.fillRect(0, coastY, size, size - coastY);
    ctx.strokeStyle = '#2a4a5c';
    ctx.beginPath();
    ctx.moveTo(0, coastY);
    ctx.lineTo(size, coastY);
    ctx.stroke();

    const toMap = (x, z) => [half + x * scale, half + z * scale];

    // targets
    for (const t of this.targets) {
      if (!t.alive) continue;
      const [x, y] = toMap(t.group.position.x, t.group.position.z);
      ctx.fillStyle = (ENEMY[t.type] && ENEMY[t.type].color) || '#ff3b30';
      ctx.beginPath();
      ctx.arc(x, y, t === game.lockedTarget ? 4 : 2.6, 0, Math.PI * 2);
      ctx.fill();
      if (t === game.lockedTarget) {
        ctx.strokeStyle = '#ffd24a';
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    // player
    const [px, py] = toMap(game.heli.state.x, game.heli.state.z);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-game.heli.state.heading + Math.PI);
    ctx.fillStyle = '#7cf0a8';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(4.5, 5);
    ctx.lineTo(0, 2.5);
    ctx.lineTo(-4.5, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // border
    ctx.strokeStyle = 'rgba(140,190,220,0.35)';
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);
  }
}
