// Weapon set: selection, ammo and rack visuals through the real input paths
// (keyboard events and real mouse clicks at the measured button box).
import puppeteer from 'puppeteer-core';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 180000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
const p = await b.newPage();
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.setViewport({ width: 412, height: 915, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await p.goto('http://127.0.0.1:8123/dist/', { waitUntil: 'load' });
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await sleep(250); await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
await p.evaluate(() => { window.GUNSHIP.api.setManual(true); });
const step = (n, dt = 1 / 30) => p.evaluate((n, dt) => { for (let i = 0; i < n; i++) window.GUNSHIP.api.stepFrame(dt); }, n, dt);
const S = () => p.evaluate(() => window.GUNSHIP.api.state());
const sel = () => p.evaluate(() => [...document.querySelectorAll('.ammo-row.is-sel')].map((r) => r.dataset.w));
const racks = () => p.evaluate(() => { const h = window.GUNSHIP.game.heli; const c = (a) => a.filter((r) => r.mesh.visible).length; return { rk: c(h.rocketRounds), ms: c(h.missileRounds), aam: c(h.aamRounds), total: [h.rocketRounds.length, h.missileRounds.length, h.aamRounds.length] }; });
const results = []; const check = (n, ok, d) => { results.push({ n, ok }); console.log(ok ? 'ok  ' : 'FAIL', n, ok ? '' : JSON.stringify(d)); };
await step(60);

let s = await S(); let r = await racks();
check('starts loaded: 14 rockets, 4 missiles, 4 AAM on the airframe', r.rk === 14 && r.ms === 4 && r.aam === 4 && s.rockets === 14 && s.aam === 4, { r, s });
check('rack sizes match magazine sizes', r.total.join() === '14,4,4', r);

// keyboard selection (no fire)
await p.keyboard.press('Digit3'); await step(8);
s = await S(); check('Digit3 selects AAM, no round fired', s.selected === 'aam' && s.aam === 4, s);
await p.keyboard.press('Digit2'); await step(8);
check('Digit2 selects missiles', (await S()).selected === 'missiles', await S());
check('HUD highlights exactly the selected row', JSON.stringify(await sel()) === '["missiles"]', await sel());
await p.keyboard.press('Digit1'); await step(8);
check('HUD highlight follows to rockets', JSON.stringify(await sel()) === '["rockets"]', await sel());

// fire selected with X
await p.keyboard.press('KeyX'); await step(40);
s = await S(); r = await racks();
check('X fires the selected weapon (rockets), ammo and rack drop together', s.rockets === 12 && r.rk === 12, { s: s.rockets, r });

// touch path: real mouse click on the RKT button
const box = await p.evaluate(() => { const e = document.querySelector('[data-action="rockets"]').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2, w: e.width, h: e.height }; });
await step(60); // cooldown
await p.mouse.click(box.x, box.y); await step(40);
s = await S(); check('touch RKT button fires and keeps rockets selected', s.rockets === 10 && s.selected === 'rockets', s);

// FLARE button used to send an action the game never consumed
const fbox = await p.evaluate(() => { const e = document.querySelector('[data-action="flares"]').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; });
const f0 = (await S()).flares;
await p.mouse.click(fbox.x, fbox.y); await step(10);
check('touch FLARE button drops a flare', (await S()).flares === f0 - 1, await S());

// AAM: no jet in the cone -> no launch, no ammo spent
await p.evaluate(() => { const g = window.GUNSHIP.game; g.targets.filter((t) => t.type === 'jet').forEach((t) => { t.orbit.cx = 9000; t.orbit.cz = 9000; }); g.targets.filter((t) => t.type === 'drone').forEach((t) => { t.activateAt = 9999; t.group.position.set(9000, 70, 9000); }); });
await step(3);
await p.keyboard.press('KeyG'); await step(10);
check('AAM does not launch without an air target', (await S()).aam === 4, await S());

// put a jet 260 m dead ahead and fire through the touch button
await p.evaluate(() => {
  const g = window.GUNSHIP.game; const h = g.heli.state; const jet = g.targets.find((t) => t.type === 'jet');
  const o = jet.orbit; o.a = 0; o.dir = 1;
  const hx = Math.sin(h.heading), hz = Math.cos(h.heading);
  const tx = h.x + hx * 260, tz = h.z + hz * 260;
  o.cx = tx - Math.sin(0) * o.r; o.cz = tz - Math.cos(0) * o.r; o.r = o.r; // position = c + (sin a, cos a) * r with a=0
  o.cz = tz - o.r; o.cx = tx;
  jet.cfg = { ...jet.cfg, speed: 0.0001 };
  g.heli.group.position.y = jet.cfg.altitude; h.y = jet.cfg.altitude - 6;
});
await step(3);
const abox = await p.evaluate(() => { const e = document.querySelector('[data-action="aam"]').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; });
await p.mouse.click(abox.x, abox.y); await step(6);
s = await S(); r = await racks();
check('touch AAM button launches: ammo 3, one round gone from the wing, AAM selected', s.aam === 3 && r.aam === 3 && s.selected === 'aam', { s: s.aam, r, sel: s.selected });
const k0 = s.kills;
await step(240);
s = await S();
const jetDead = s.targets.filter((t) => t.type === 'jet' && !t.alive).length;
check('the missile brings the jet down and the kill is counted', jetDead >= 1 && s.kills > k0, { jetDead, kills: s.kills, k0 });
check('no page errors', errs.length === 0, errs);
console.log(results.filter((x) => x.ok).length + '/' + results.length);
await b.close();
process.exit(results.every((x) => x.ok) ? 0 : 1);
