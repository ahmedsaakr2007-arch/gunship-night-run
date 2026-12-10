import puppeteer from 'puppeteer-core';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p = await b.newPage();
await p.setViewport({width:412,height:915,deviceScaleFactor:1});
await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await sleep(250); await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
const out = await p.evaluate(() => {
  const g = window.GUNSHIP.game, api = window.GUNSHIP.api;
  api.setManual(true);
  // count real targetDestroyed events as they cross the emit route
  let destroyEvents = 0;
  const origEmit = g.ctx.emit;
  g.ctx.emit = (e) => { if (e && e.type === 'targetDestroyed') destroyEvents += 1; return origEmit(e); };
  // splash only: never a direct hit, never onHitFeedback, never a manual alive flip
  const primaries = g.targets.filter((t) => t.alive && (t.type === 'aaa' || t.type === 'apc' || t.type === 'mg'));
  const others = g.targets.filter((t) => t.alive && !primaries.includes(t));
  for (const t of primaries.concat(others)) { t.hp = 1; g.ctx.splash(t.group.position.clone(), 60, 500, []); }
  for (let i = 0; i < 60; i++) api.stepFrame(1 / 60);
  const st = api.state(), pr = api.primaries();
  const dead = g.targets.filter((t) => !t.alive).length;
  return {
    mode: st.mode, kills: st.kills, prim: pr, total: pr.total, destroyEvents, dead,
    splashTargets: primaries.length + others.length,
    total_targets: window.GUNSHIP.game.targets.length,
    primTargets: primaries.length,
    debriefPrim: document.getElementById('end-prim').textContent,
    debriefKills: document.getElementById('end-kills').textContent,
  };
});
const checks = [
  ['splash-only clear destroyed every target', out.dead === out.splashTargets && out.splashTargets === out.total_targets],
  ['one real targetDestroyed event per target, no more', out.destroyEvents === out.total_targets],
  ['mission completes from splash kills only', out.mode === 'complete'],
  ['primary counter matches the total', out.prim.destroyed === 5 && out.total === 5],
  ['kills equal destroyed targets, not double counted', out.kills === out.dead && out.kills === out.total_targets],
  ['debrief shows PRIMARY 5/5', out.debriefPrim === '5/5'],
  ['debrief shows DESTROYED = every target', out.debriefKills === String(out.total_targets)],
];
console.log(JSON.stringify({ out, checks: checks.map(([n, ok]) => ({ n, ok })) }, null, 2));
await b.close();
process.exit(checks.filter((c) => !c[1]).length ? 1 : 0);
