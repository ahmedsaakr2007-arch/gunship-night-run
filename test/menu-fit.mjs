// Menu must fit a short landscape phone: nothing clipped above the viewport and
// every line (including the fine print) reachable. 640x360, 568x320, 915x412.
import puppeteer from 'puppeteer-core';
const sizes = process.argv.slice(2).length ? process.argv.slice(2).map((a) => a.split('x').map(Number))
  : [[640,360],[568,320],[915,412]];
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const out = [];
let bad = 0;
for (const [W,H] of sizes) {
  const p = await b.newPage();
  await p.setViewport({width:W,height:H,deviceScaleFactor:1,isMobile:true,hasTouch:true});
  await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
  await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
  await new Promise(r=>setTimeout(r,300));
  const rep = await p.evaluate(() => {
    const sc = document.getElementById('screen-title');
    const q = (s) => sc.querySelector(s);
    const box = (e) => e ? e.getBoundingClientRect() : null;
    const top0 = { kicker: box(q('.kicker')), h1: box(q('h1')), cta: box(q('#btn-start')), hint: box(q('.hint')), fine: box(q('.fineprint')) };
    const clippedAbove = Object.entries(top0).filter(([,r]) => r && r.top < -0.5).map(([k]) => k);
    const ctaInView = top0.cta && top0.cta.top >= -0.5 && top0.cta.bottom <= window.innerHeight + 0.5
      && top0.cta.left >= -0.5 && top0.cta.right <= window.innerWidth + 0.5;
    sc.scrollTop = sc.scrollHeight;
    const fine = box(q('.fineprint'));
    const fineReachable = !!fine && fine.top >= -0.5 && fine.bottom <= sc.clientHeight + 0.5;
    const hOverflow = sc.scrollWidth > sc.clientWidth + 1;
    return { scrollH: sc.scrollHeight, clientH: sc.clientHeight, scrollTop: sc.scrollTop,
      clippedAbove, ctaInView, fineReachable, hOverflow,
      fineBottom: fine ? Math.round(fine.bottom) : null };
  });
  const ok = rep.clippedAbove.length === 0 && rep.ctaInView && rep.fineReachable && !rep.hOverflow;
  if (!ok) bad++;
  out.push({ size: `${W}x${H}`, ok, ...rep });
  if (ok) { await p.evaluate(() => { document.getElementById('screen-title').scrollTop = 0; });
    await p.screenshot({path:`/downloads/gunship/captures/menu-${W}x${H}.png`}); }
  await p.close();
}
await b.close();
console.log(JSON.stringify({ checks: out }, null, 2));
console.log(bad === 0 ? 'MENU FITS' : `${bad} MENU FAILURES`);
process.exit(bad ? 1 : 0);
