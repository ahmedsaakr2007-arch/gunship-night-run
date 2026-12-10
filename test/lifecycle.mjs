// Pause/resume lifecycle: wrapper events, visibility and manual reasons must
// compose as a set. A resume only happens when every reason has been cleared.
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
await p.evaluate(() => {
  window.GUNSHIP.api.setManual(true);
  window.__ev = (n) => window.dispatchEvent(new CustomEvent(n, { detail: {}, bubbles: false, cancelable: false, composed: false }));
  window.__hide = (v) => { Object.defineProperty(document, 'hidden', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); };
  window.__st = () => window.GUNSHIP.api.state();
  window.__lc = () => window.GUNSHIP.api.lifecycle();
  window.__step = (n) => { for (let i = 0; i < n; i++) window.GUNSHIP.api.stepFrame(1 / 30); };
  window.__reset = () => { window.__ev('gunship:resume'); window.__hide(false); };
});

const results = [];
const check = (name, ok, detail) => { results.push({ name, ok, detail }); };

async function scenario(name, steps, expect) {
  const out = await p.evaluate((steps) => {
    window.__reset();
    for (const s of steps) {
      if (s === 'pause') window.__ev('gunship:pause');
      else if (s === 'resume') window.__ev('gunship:resume');
      else if (s === 'hidden') window.__hide(true);
      else if (s === 'visible') window.__hide(false);
      else if (s === 'dup-pause') { window.__ev('gunship:pause'); window.__ev('gunship:pause'); }
    }
    const st = window.__st(), lc = window.__lc();
    const t0 = st.missionTime, x0 = st.x, y0 = st.y;
    window.__step(30);
    const st2 = window.__st();
    return { mode: st.mode, reasons: lc.reasons.slice().sort(), t0, t1: st2.missionTime, moved: st2.x !== x0 || st2.y !== y0 };
  }, steps);
  check(name, out.mode === expect.mode && JSON.stringify(out.reasons) === JSON.stringify(expect.reasons) &&
    (expect.mode === 'paused' ? (out.t1 === out.t0 && !out.moved) : out.t1 > out.t0), out);
}

await scenario('wrapper pause then resume', ['pause', 'resume'], { mode: 'playing', reasons: [] });
await scenario('duplicate wrapper pause, one resume', ['dup-pause', 'resume'], { mode: 'playing', reasons: [] });
await scenario('wrapper resume cannot clear visibility', ['pause', 'hidden', 'resume'], { mode: 'paused', reasons: ['visibility'] });
await scenario('visibility resume cannot clear wrapper', ['hidden', 'pause', 'visible'], { mode: 'paused', reasons: ['wrapper'] });
await scenario('both reasons then both cleared', ['pause', 'hidden', 'resume', 'visible'], { mode: 'playing', reasons: [] });
await scenario('repeated resumes are inert', ['pause', 'resume', 'resume', 'resume'], { mode: 'playing', reasons: [] });

const failed = results.filter((r) => !r.ok);
console.log(JSON.stringify({ passed: results.length - failed.length, total: results.length, failed }, null, 2));
await b.close();
process.exit(failed.length ? 1 : 0);
