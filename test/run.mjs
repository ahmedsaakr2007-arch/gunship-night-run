import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const URL_BASE = process.env.URL_BASE || 'http://127.0.0.1:8123/dist/';
const SHOTS = path.resolve(process.env.SHOTS || 'shots');
const DPR = Number(process.env.DPR || 1);
fs.mkdirSync(SHOTS, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: [
    '--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle',
    '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--autoplay-policy=no-user-gesture-required', '--mute-audio',
    '--window-size=390,844',
  ],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: DPR, isMobile: true, hasTouch: true });

const consoleLog = [];
const pageErrors = [];
page.on('console', (m) => consoleLog.push({ type: m.type(), text: m.text() }));
page.on('pageerror', (e) => pageErrors.push(String(e.message || e)));
page.on('requestfailed', (r) => consoleLog.push({ type: 'requestfailed', text: r.url() + ' ' + (r.failure()?.errorText || '') }));

const out = { steps: [], errors: pageErrors, console: consoleLog };
const S = () => page.evaluate(() => window.GUNSHIP.api.state());

// Wall-clock assertions are only meaningful if the live loop is advancing.
// Sampling missionTime twice proves it, and names the problem when it is not.
async function assertLoopAdvancing(label, gapMs = 400) {
  const a = (await S()).missionTime;
  await sleep(gapMs);
  const b = (await S()).missionTime;
  if (!(b > a)) {
    throw new Error(`render loop is not advancing during ${label}: missionTime stuck at ${a} (sampled again ${gapMs}ms later)`);
  }
  return +(b - a).toFixed(2);
}

async function step(name, fn) {
  const t0 = Date.now();
  try {
    const r = await fn();
    out.steps.push({ name, ok: true, ms: Date.now() - t0, result: r });
    console.log(`ok  ${name} (${Date.now() - t0}ms) ${r === undefined ? '' : JSON.stringify(r).slice(0, 300)}`);
    return r;
  } catch (e) {
    out.steps.push({ name, ok: false, ms: Date.now() - t0, error: String(e.message || e) });
    console.log(`FAIL ${name}: ${e.message}`);
    return null;
  }
}

const shot = async (name) => {
  await page.screenshot({ path: path.join(SHOTS, name + '.png') });
  return name + '.png';
};

// wait until the sim reaches a state, or throw
async function until(expr, timeout = 20000) {
  await page.waitForFunction(expr, { timeout, polling: 60 });
}

await page.goto(URL_BASE, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction('window.GUNSHIP && window.GUNSHIP.api', { timeout: 60000 });

await step('renderer', async () => page.evaluate(() => {
  const gl = document.createElement('canvas').getContext('webgl2');
  const d = gl.getExtension('WEBGL_debug_renderer_info');
  return d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : 'unknown';
}));

await sleep(2200);
await step('canvas fills the viewport', async () => {
  const r = await page.evaluate(() => {
    const c = document.querySelector('canvas');
    const b = c.getBoundingClientRect();
    return { w: b.width, h: b.height, iw: window.innerWidth, ih: window.innerHeight, dpr: window.devicePixelRatio };
  });
  if (Math.abs(r.w - r.iw) > 1 || Math.abs(r.h - r.ih) > 1) throw new Error('canvas not full viewport: ' + JSON.stringify(r));
  return r;
});

await step('title shot', () => shot('01-title'));
await step('brief', async () => { await page.click('#btn-start'); await sleep(500); return shot('02-brief'); });
await step('launch', async () => { await page.click('#btn-launch'); await until("window.GUNSHIP.api.state().mode === 'playing'"); return 'playing'; });
await sleep(900);
await step('flight shot', () => shot('03-flight'));

await step('flies forward under its own power', async () => {
  // live loop only. Manual stepping and wall-clock assertions must never share a
  // run: a manual step leaves the loop stalled and the later checks sample a
  // frozen frame, which is a test defect, not a game one.
  const advanced = await assertLoopAdvancing('forward motion');
  const a = await S();
  await sleep(2000);
  const b = await S();
  const moved = Math.hypot(b.x - a.x, b.z - a.z);
  if (moved < 3) throw new Error('did not move: ' + moved.toFixed(2) + 'm');
  return { moved: +moved.toFixed(1), speed: b.speed, alt: b.altitude, simAdvanced: advanced };
});

await step('yaw turns the aircraft', async () => {
  await assertLoopAdvancing('yaw');
  const a = await S();
  await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 1, climb: 0, fire: false }));
  await sleep(1800);
  const b = await S();
  await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: false }));
  const delta = Math.abs(((b.heading - a.heading + 540) % 360) - 180);
  if (delta < 5) throw new Error('heading barely changed: ' + delta.toFixed(1));
  return { headingDelta: +(180 - delta).toFixed(1) };
});

await step('climb raises altitude', async () => {
  await assertLoopAdvancing('climb');
  const a = await S();
  await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0, climb: 1, fire: false }));
  // simulated seconds, not wall milliseconds: a software rasteriser runs a few fps
  await page.waitForFunction((t) => window.GUNSHIP.api.state().missionTime >= t, { timeout: 90000 }, a.missionTime + 1.6);
  const b = await S();
  await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: false }));
  if (b.altitude - a.altitude < 2) throw new Error('no climb: ' + (b.altitude - a.altitude).toFixed(2));
  return { altFrom: a.altitude, altTo: b.altitude };
});

await step('soft lock on an AA site', async () => {
  await assertLoopAdvancing('soft lock');
  await page.evaluate(() => { window.__aim = setInterval(() => window.GUNSHIP.api.aimAt('aaa'), 16); });
  await until("window.GUNSHIP.api.state().locked === 'aaa'", 15000);
  return (await S()).locked;
});

await step('gun fire damages and kills the AA site', async () => {
  const a = await S();
  await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: true }));
  await sleep(1500);
  const mid = await S();
  await shot('04-firing');
  await until('window.GUNSHIP.api.state().kills >= 1', 40000);
  await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: false }));
  const b = await S();
  return {
    ammoUsed: a.ammo - b.ammo, kills: b.kills, gunHeatPeak: mid.gunHeat,
    aaa: b.targets.filter((t) => t.type === 'aaa'),
  };
});

await step('kill shot', async () => { await sleep(300); return shot('05-kill'); });

await step('turn onto the armour and build a laser lock', async () => {
  await page.evaluate(() => {
    clearInterval(window.__aim);
    window.__steer = setInterval(() => {
      const g = window.GUNSHIP.game;
      const t = g.targets.find((x) => x.alive && x.type === 'apc');
      if (!t) return;
      const s = g.heli.state;
      const want = Math.atan2(t.group.position.x - s.x, t.group.position.z - s.z);
      let err = want - s.heading;
      while (err > Math.PI) err -= Math.PI * 2;
      while (err < -Math.PI) err += Math.PI * 2;
      window.GUNSHIP.api.setInput({ yaw: Math.max(-1, Math.min(1, err / 0.35)), climb: 0, fire: false });
      if (Math.abs(err) < 0.18) window.GUNSHIP.api.aimAt('apc');
    }, 50);
  });
  await until("window.GUNSHIP.api.state().locked === 'apc'", 25000);
  await until('window.GUNSHIP.api.state().lase >= 1', 25000);
  return (await S()).locked;
});

await step('guided missile launches on a full lock', async () => {
  const before = await S();
  await page.keyboard.press('KeyE');
  await sleep(700);
  const after = await S();
  if (after.missiles >= before.missiles) throw new Error('missile did not launch');
  return { missiles: `${before.missiles} -> ${after.missiles}` };
});

await step('missile hits armour', async () => {
  await until('window.GUNSHIP.api.state().kills >= 2', 30000);
  await shot('06-missile-hit');
  await page.evaluate(() => { clearInterval(window.__steer); window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: false }); });
  const b = await S();
  return { kills: b.kills, apc: b.targets.filter((t) => t.type === 'apc') };
});

await step('rocket salvo fires and lands', async () => {
  const a = await S();
  await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: false }));
  await page.keyboard.press('KeyR');
  await sleep(1400);
  await shot('07-rockets');
  const b = await S();
  if (b.rockets >= a.rockets) throw new Error('rockets did not fire');
  return { rockets: `${a.rockets} -> ${b.rockets}`, apc: b.targets.filter((t) => t.type === 'apc') };
});

await step('gunship orbit mode', async () => {
  await page.keyboard.press('KeyQ');
  await sleep(2500);
  const s = await S();
  if (!s.gunshipMode) throw new Error('orbit did not engage');
  await shot('08-orbit');
  return { gunshipMode: s.gunshipMode, altitude: s.altitude };
});

await step('flares drop', async () => {
  const a = await S();
  await page.keyboard.press('KeyF');
  await sleep(400);
  const b = await S();
  if (b.flares >= a.flares) throw new Error('flare did not drop');
  return { flares: `${a.flares} -> ${b.flares}` };
});

await step('thermal view toggles', async () => {
  await page.keyboard.press('KeyT');
  await sleep(600);
  const on = await page.evaluate(() => document.body.classList.contains('thermal'));
  await shot('09-thermal');
  await page.keyboard.press('KeyT');
  return { thermalOn: on };
});

await step('pause and resume', async () => {
  await page.keyboard.press('Escape');
  await sleep(500);
  const paused = await S();
  await page.click('#btn-resume');
  await sleep(400);
  const resumed = await S();
  return { paused: paused.mode, resumed: resumed.mode };
});

await step('HUD numbers equal sim numbers', async () => {
  await sleep(600);
  // DOM and sim are read in the same evaluate: two round trips let the aircraft
  // climb between them and the altitude comparison then races the HUD update
  const { dom, s } = await page.evaluate(() => ({
    dom: {
      kills: document.getElementById('hud-kills').textContent,
      total: document.getElementById('hud-total').textContent,
      ammo: document.getElementById('ammo-gun').textContent,
      rockets: document.getElementById('ammo-rockets').textContent,
      missiles: document.getElementById('ammo-missiles').textContent,
      flares: document.getElementById('ammo-flares').textContent,
      hull: document.getElementById('hull-val').textContent,
      fuel: document.getElementById('fuel-val').textContent,
      alt: document.getElementById('readout-alt').textContent,
      heat: document.getElementById('heat-val').textContent,
    },
    s: window.GUNSHIP.api.state(),
  }));
  const checks = {
    kills: Number(dom.kills) === s.kills,
    total: Number(dom.total) === s.primaryTotal,
    ammo: Number(dom.ammo) === s.ammo,
    rockets: Number(dom.rockets) === s.rockets,
    missiles: Number(dom.missiles) === s.missiles,
    flares: Number(dom.flares) === s.flares,
    hull: dom.hull === `${Math.round(s.hull)}%`,
    fuel: dom.fuel === `${Math.round(s.fuel)}%`,
    // the HUD rounds the raw altitude; state() reports it to a tenth, so rounding
    // that again can land a metre off (90.46 -> "90.5" -> 91). One metre is the
    // precision of the display, not slack in the check.
    alt: Math.abs(Number(dom.alt.replace(/[^0-9.-]/g, '')) - s.altitude) <= 1,
  };
  if (Object.values(checks).some((v) => !v)) throw new Error('HUD mismatch ' + JSON.stringify({ dom, checks }));
  return checks;
});

await step('frame timing', async () => {
  await page.evaluate(() => { clearInterval(window.__aim); window.GUNSHIP.api.setInput({ yaw: 0.15, climb: 0, fire: true }); });
  await sleep(5000);
  await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0.15, climb: 0, fire: false }));
  return page.evaluate(() => ({ stats: window.GUNSHIP.api.stats(), render: window.GUNSHIP.api.renderInfo() }));
});

await step('debrief screen after mission end', async () => {
  await page.evaluate(() => window.GUNSHIP.api.state());
  await page.evaluate(() => { window.GUNSHIP.game.endMission('complete'); });
  await sleep(900);
  const end = await page.evaluate(() => ({
    active: document.getElementById('screen-end').classList.contains('is-active'),
    kills: document.getElementById('end-kills').textContent,
    time: document.getElementById('end-time').textContent,
    acc: document.getElementById('end-acc').textContent,
    points: document.getElementById('end-points').textContent,
    stars: document.getElementById('end-stars').textContent,
  }));
  await shot('10-debrief');
  return end;
});

await step('replay from debrief', async () => {
  await page.click('#btn-again');
  await until("window.GUNSHIP.api.state().mode === 'playing'");
  const s = await S();
  if (s.kills !== 0 || s.hull !== 100) throw new Error('mission did not reset: ' + JSON.stringify(s.kills) + '/' + s.hull);
  return { kills: s.kills, hull: s.hull, ammo: s.ammo, rockets: s.rockets };
});

await step('console clean', async () => {
  const bad = consoleLog.filter((c) => c.type === 'error' || c.type === 'warning' || c.type === 'requestfailed');
  const errs = await page.evaluate(() => window.GUNSHIP.errors);
  out.consoleIssues = bad;
  if (bad.length || errs.length || pageErrors.length) {
    throw new Error(JSON.stringify({ bad, errs, pageErrors }));
  }
  return 'no errors, no warnings';
});

await browser.close();
fs.writeFileSync(path.join(SHOTS, 'report.json'), JSON.stringify(out, null, 2));
const failed = out.steps.filter((s) => !s.ok);
console.log(`\n${out.steps.length - failed.length}/${out.steps.length} steps passed`);
if (failed.length) { console.log('FAILED:', failed.map((f) => f.name + ': ' + f.error).join('\n')); process.exit(1); }
