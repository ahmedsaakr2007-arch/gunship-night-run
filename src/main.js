import { Platform } from './platform.js';
// Boot. Exposes a small API on window.GUNSHIP for the scoring layer, the
// Android shell and automated tests.

import { Game } from './game.js';
import { ENEMY } from './config.js';


const canvas = document.getElementById('scene');
const boot = document.getElementById('boot');
const fpsEl = document.getElementById('fps');
const errors = [];

window.addEventListener('error', (e) => {
  errors.push(String(e.message || e.error || 'error'));
});
window.addEventListener('unhandledrejection', (e) => {
  errors.push('unhandledrejection: ' + String(e.reason));
});

let game;
try {
  game = new Game(canvas);
  game.start();
  requestAnimationFrame(() => boot.classList.add('is-done'));
} catch (err) {
  errors.push('boot: ' + (err && err.stack ? err.stack : String(err)));
  boot.innerHTML = '<div class="boot-inner">WEBGL UNAVAILABLE</div>';
  throw err;
}

const debug = new URLSearchParams(location.search).has('debug');
if (debug) fpsEl.classList.add('on');
setInterval(() => {
  if (!debug) return;
  const s = game.lastStats;
  fpsEl.textContent = `${s.fps} fps · p50 ${s.p50}ms · p95 ${s.p95}ms · ${game.renderer.info.render.calls} calls`;
}, 500);

Platform.on('pause', () => game.pause());
Platform.on('resume', () => {
  if (game.state === 'paused') game.resume();
});

window.GUNSHIP = {
  version: '0.1.0',
  game,
  errors,
  api: {
    start: () => game.startMission(),
    pause: () => game.pause(),
    resume: () => game.resume(),
    menu: () => game.toMenu(),
    setScoreSink: (sink) => { game.scoreSink = sink; },
    getScoreSink: () => game.scoreSink,
    setInput: (override) => { game.inputOverride = override; },
    // live state snapshot, safe to serialise
    state: () => {
      const s = game.heli.state;
      const w = game.weapons;
      return {
        mode: game.state,
        missionTime: Number(game.missionTime.toFixed(2)),
        kills: game.kills,
        primaryTotal: game.primaryTotal,
        hull: Number(s.hull.toFixed(1)),
        fuel: Number(s.fuel.toFixed(1)),
        x: Number(s.x.toFixed(2)), y: Number(s.y.toFixed(2)), z: Number(s.z.toFixed(2)),
        heading: Number(((s.heading * 180) / Math.PI).toFixed(1)),
        speed: Number(s.speed.toFixed(2)),
        altitude: Number(s.y.toFixed(1)),
        ammo: w.ammo,
        rockets: w.rockets,
        missiles: w.missiles,
        flares: w.flares,
        aam: w.aam,
        selected: w.selected,
        gunHeat: Number(w.gunHeat.toFixed(1)),
        overheated: w.overheated,
        lase: Number(w.laseProgress.toFixed(2)),
        locked: game.lockedTarget ? game.lockedTarget.type : null,
        gunshipMode: game.gunshipMode,
        assist: game.heli.assist,
        targets: game.targets.map((t) => ({
          type: t.type, alive: t.alive, hp: Number(t.hp.toFixed(1)),
          x: Number(t.group.position.x.toFixed(1)),
          z: Number(t.group.position.z.toFixed(1)),
        })),
      };
    },
    stats: () => game.lastStats,
    lifecycle: () => ({ reasons: Platform.pauseReasons(), held: Platform.isHeld() }),
    primaries: () => ({
      total: game.primaryTotal,
      destroyed: game.primariesDestroyed,
      alive: game.targets.filter((t) => ENEMY[t.type] && ENEMY[t.type].primary && t.alive).length,
    }),
    stepFrame: (dt) => game.stepFrame(dt),
    setManual: (on) => { game.manual = Boolean(on); },
    renderInfo: () => ({
      calls: game.renderer.info.render.calls,
      triangles: game.renderer.info.render.triangles,
      programs: game.renderer.info.programs ? game.renderer.info.programs.length : 0,
      textures: game.renderer.info.memory.textures,
    }),
    aimAt: (targetType) => {
      // test helper: point the reticle at a target by projecting it
      const t = game.targets.find((x) => x.alive && x.type === targetType);
      if (!t) return false;
      const p = t.lockPoint(new (Object.getPrototypeOf(t.group.position).constructor)());
      p.project(game.camera);
      game.input.state.aim.x = p.x * window.innerWidth * 0.5;
      game.input.state.aim.y = -p.y * window.innerHeight * 0.5;
      return true;
    },
  },
};
