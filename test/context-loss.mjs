// Forced WebGL context loss on desktop Chrome: prove the game keeps its state
// and comes back drawing.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = process.env.URL_BASE || 'http://127.0.0.1:8123/dist/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  protocolTimeout: 180000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader', '--mute-audio', '--window-size=1440,900'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e.message || e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto(BASE, { waitUntil: 'load' });
await page.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await page.click('#btn-start'); await sleep(400);
await page.click('#btn-launch');
await page.waitForFunction("window.GUNSHIP.api.state().mode === 'playing'");

// play a little so there is state worth protecting
await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0.2, climb: 0.1, fire: true }));
await sleep(3500);
await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: false }));
const before = await page.evaluate(() => window.GUNSHIP.api.state());
await page.screenshot({ path: 'shots-ctxloss-before.png' });

const lost = await page.evaluate(() => {
  const g = window.GUNSHIP.game;
  const gl = g.renderer.getContext();
  const ext = gl.getExtension('WEBGL_lose_context');
  if (!ext) return 'no WEBGL_lose_context extension';
  window.__loseExt = ext;
  ext.loseContext();
  return g.contextLost === true || 'event pending';
});
await sleep(1500);
const during = await page.evaluate(() => ({
  contextLost: window.GUNSHIP.game.contextLost,
  mode: window.GUNSHIP.api.state().mode,
  kills: window.GUNSHIP.api.state().kills,
  hull: window.GUNSHIP.api.state().hull,
  fuel: window.GUNSHIP.api.state().fuel,
  time: window.GUNSHIP.api.state().missionTime,
}));

const restored = await page.evaluate(() => {
  window.__loseExt.restoreContext();
  return 'restore requested';
});
await sleep(2000);
const after = await page.evaluate(() => ({
  contextLost: window.GUNSHIP.game.contextLost,
  restores: window.GUNSHIP.game.contextLossCount || 0,
  state: window.GUNSHIP.api.state(),
  render: window.GUNSHIP.api.renderInfo(),
}));
await page.screenshot({ path: 'shots-ctxloss-after.png' });

// keep playing after recovery
await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: -0.3, climb: 0.2, fire: true }));
await sleep(2000);
const playing = await page.evaluate(() => window.GUNSHIP.api.state());
await page.evaluate(() => window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: false }));
await page.screenshot({ path: 'shots-ctxloss-playing.png' });

const report = {
  loseRequest: lost,
  during,
  restored,
  after: { contextLost: after.contextLost, restores: after.restores, mode: after.state.mode, render: after.render },
  statePreserved: {
    mode: before.mode === after.state.mode,
    kills: before.kills === after.state.kills,
    hull: before.hull === after.state.hull,
    fuel: Math.abs(before.fuel - after.state.fuel) < 0.001,
    ammo: before.ammo === after.state.ammo,
    targetsAlive: JSON.stringify(before.targets.map((t) => t.alive)) === JSON.stringify(after.state.targets.map((t) => t.alive)),
  },
  stillSimulating: { missionTimeBefore: before.missionTime, missionTimeAfterPlaying: playing.missionTime, moved: Math.hypot(playing.x - after.state.x, playing.z - after.state.z) },
  errors,
};
fs.writeFileSync('ctxloss-report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
await browser.close();
