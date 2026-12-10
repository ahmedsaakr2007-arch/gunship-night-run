import puppeteer from 'puppeteer-core';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
page.on('console', (m) => console.log('PAGE', m.type(), m.text().slice(0, 200)));
page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await page.goto('http://127.0.0.1:8123/dist/', { waitUntil: 'load' });
await page.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await page.click('#btn-start'); await sleep(300); await page.click('#btn-launch');
await page.waitForFunction("window.GUNSHIP.api.state().mode === 'playing'");

await page.evaluate(() => {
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
await page.waitForFunction("window.GUNSHIP.api.state().locked === 'apc'", { timeout: 30000 });
await page.waitForFunction('window.GUNSHIP.api.state().lase >= 1', { timeout: 30000 });

console.log('firing missile');
await page.keyboard.press('KeyE');
for (let i = 0; i < 20; i++) {
  const info = await page.evaluate(() => {
    const g = window.GUNSHIP.game;
    const w = g.weapons;
    const t = g.targets.find((x) => x.type === 'apc' && x.alive) || g.targets.find((x) => x.type === 'apc');
    return {
      t: g.missionTime.toFixed(1),
      proj: w.projectiles.map((p) => ({
        kind: p.kind, life: +p.life.toFixed(2),
        pos: [Math.round(p.pos.x), Math.round(p.pos.y), Math.round(p.pos.z)],
        distToTarget: t ? Math.round(p.pos.distanceTo(t.group.position)) : -1,
      })),
      apc: g.targets.filter((x) => x.type === 'apc').map((x) => ({ hp: x.hp, alive: x.alive })),
      kills: g.kills,
      events: g.scoreSink.log.slice(-3).map((e) => e.type + (e.weapon ? ':' + e.weapon : '')),
    };
  });
  console.log(JSON.stringify(info));
  await sleep(400);
}
await browser.close();
