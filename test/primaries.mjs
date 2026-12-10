// Primary-target contract: a mission with primaries never ends before they are
// all destroyed, non-primary kills never advance the primary counter, and the
// mission completes when the last primary dies.
import puppeteer from 'puppeteer-core';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 180000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'],
});
const p = await b.newPage();
await p.setViewport({ width: 412, height: 915, deviceScaleFactor: 1 });
await p.goto('http://127.0.0.1:8123/dist/', { waitUntil: 'load' });
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await sleep(250);
await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
await p.evaluate(() => { window.GUNSHIP.api.setManual(true); });

const results = [];
const check = (name, ok, detail) => results.push({ name, ok, detail });

const start = await p.evaluate(() => {
  const api = window.GUNSHIP.api;
  for (let i = 0; i < 90; i++) api.stepFrame(1 / 30);
  return { prim: api.primaries(), mode: api.state().mode };
});
check('primaries exist', start.prim.total > 0, start.prim);
check('three seconds in, mission still running', start.mode === 'playing', { mode: start.mode });

const nonPrimary = await p.evaluate(() => {
  const g = window.GUNSHIP.game, api = window.GUNSHIP.api;
  const others = g.targets.filter((t) => t.alive && (t.type === 'drone' || t.type === 'tank'));
  // destroy through the shipped path (target.destroy -> ctx.emit -> weapons.onEvent),
  // never by flipping alive and calling onHitFeedback, which no longer counts anything.
  others.forEach((t) => { t.destroy('test', g.ctx); });
  for (let i = 0; i < 10; i++) api.stepFrame(1 / 30);
  return { killed: others.length, prim: api.primaries(), mode: api.state().mode, kills: api.state().kills };
});
check('non-primary kills do not advance the primary counter', nonPrimary.prim.destroyed === 0, nonPrimary);
check('mission still running after non-primary kills', nonPrimary.mode === 'playing', { mode: nonPrimary.mode });

const prim = await p.evaluate(() => {
  const g = window.GUNSHIP.game, api = window.GUNSHIP.api;
  const list = g.targets.filter((t) => t.alive && ['aaa', 'apc', 'mg'].includes(t.type));
  list.forEach((t) => { t.destroy('test', g.ctx); });
  for (let i = 0; i < 10; i++) api.stepFrame(1 / 30);
  return { killed: list.length, prim: api.primaries(), mode: api.state().mode };
});
check('all primaries destroyed ends the mission', prim.mode === 'complete', prim);
check('destroyed counter matches the primary total', prim.prim.destroyed === prim.prim.total, prim.prim);

const failed = results.filter((r) => !r.ok);
console.log(JSON.stringify({ passed: results.length - failed.length, total: results.length, results }, null, 2));
await b.close();
process.exit(failed.length ? 1 : 0);
