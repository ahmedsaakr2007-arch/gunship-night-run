// Deterministic captures: steps the sim by a fixed dt so the same moments are
// captured on every device size. Usage: node test/capture.mjs <w> <h> <dpr> <outDir>
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const W = Number(process.argv[2] || 390);
const H = Number(process.argv[3] || 844);
const DPR = Number(process.argv[4] || 2);
const OUT = path.resolve(process.argv[5] || 'captures');
const BASE = process.env.URL_BASE || 'http://127.0.0.1:8123/dist/';
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  protocolTimeout: 180000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader', '--mute-audio', `--window-size=${W},${H}`],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: DPR, isMobile: W < 700, hasTouch: W < 900 });
const errs = [];
page.on('pageerror', (e) => errs.push(String(e.message || e)));
page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });

await page.goto(BASE, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await sleep(2500);
const shot = (n) => page.screenshot({ path: path.join(OUT, `${W}x${H}-${n}.png`) });

await shot('01-title');
await page.click('#btn-start');
await sleep(700);
await shot('02-brief');
await page.click('#btn-launch');
await page.waitForFunction("window.GUNSHIP.api.state().mode === 'playing'");

// deterministic stepping from here on
await page.evaluate(() => {
  window.GUNSHIP.api.setManual(true);
  window.__step = (n, input) => {
    if (input) window.GUNSHIP.api.setInput(input);
    for (let i = 0; i < n; i++) window.GUNSHIP.api.stepFrame(1 / 30);
  };
  window.__aim = (type) => window.GUNSHIP.api.aimAt(type);
});

await page.evaluate(() => { window.__step(30, { yaw: 0, climb: 0, fire: false }); });
await shot('03-flight');

await page.evaluate(() => {
  window.__aim('aaa');
  window.__step(20, { yaw: 0, climb: -0.2, fire: false });
  window.__aim('aaa');
  window.__step(8, { yaw: 0, climb: 0, fire: true });
});
await shot('04-gunfire');

await page.evaluate(() => {
  for (let i = 0; i < 36; i++) { window.__aim('aaa'); window.__step(1, { yaw: 0, climb: 0, fire: true }); }
});
await shot('05-damage');

await page.evaluate(() => {
  for (let i = 0; i < 130 && window.GUNSHIP.api.state().kills < 1; i++) {
    window.__aim('aaa'); window.__step(1, { yaw: 0, climb: 0, fire: true });
  }
  window.__step(2, { yaw: 0, climb: 0, fire: false });
});
await shot('06-kill');

await page.evaluate(() => {
  window.GUNSHIP.api.setInput({ yaw: 0, climb: 0, fire: false });
  window.__step(20);
  window.__aim('apc');
  window.__step(10);
});
await page.keyboard.press('KeyQ');
await page.evaluate(() => window.__step(50));
await shot('07-orbit');

await page.keyboard.press('KeyR');
await page.evaluate(() => window.__step(20));
await shot('08-rockets');

await page.keyboard.press('KeyT');
await page.evaluate(() => window.__step(6));
await shot('09-thermal');
await page.keyboard.press('KeyT');

await page.evaluate(() => { window.GUNSHIP.game.endMission('complete'); window.__step(3); });
await sleep(500);
await shot('10-debrief');

const state = await page.evaluate(() => window.GUNSHIP.api.state());
const stats = await page.evaluate(() => window.GUNSHIP.api.stats());
const render = await page.evaluate(() => window.GUNSHIP.api.renderInfo());
console.log(JSON.stringify({ size: `${W}x${H}@${DPR}`, errors: errs, state: { kills: state.kills, mode: state.mode }, render }, null, 1));
await browser.close();
