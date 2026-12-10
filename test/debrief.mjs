// The debrief is the screen a player sees after every run: its panel must contain
// every row it shows, at every viewport size, and its numbers must stay sane.
import puppeteer from 'puppeteer-core';
const sizes = process.argv.slice(2).length ? process.argv.slice(2).map((a)=>a.split('x').map(Number))
  : [[412,915],[360,600],[320,568]];
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const out = []; let bad = 0;
for (const [W,H] of sizes) {
  const p = await b.newPage();
  await p.setViewport({width:W,height:H,deviceScaleFactor:1,isMobile:true,hasTouch:true});
  await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
  await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
  await p.click('#btn-start'); await new Promise(r=>setTimeout(r,250)); await p.click('#btn-launch');
  await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
  const st = await p.evaluate(() => {
    const g=window.GUNSHIP.game, api=window.GUNSHIP.api; api.setManual(true);
    for (const t of g.targets.filter(t=>t.alive)) { t.hp=1; g.ctx.splash(t.group.position.clone(),60,500,[]); }
    for (let i=0;i<60;i++) api.stepFrame(1/60);
    return {mode:api.state().mode,kills:api.state().kills,prim:api.primaries()};
  });
  await new Promise(r=>setTimeout(r,900));
  const rep = await p.evaluate(() => {
    const panel = document.querySelector('#screen-end .end-wrap');
    const pr = panel.getBoundingClientRect();
    const kids = [...panel.querySelectorAll('*')].filter(e=>{
      const cs=getComputedStyle(e); return cs.display!=='none' && cs.visibility!=='hidden' && e.getBoundingClientRect().height>0;
    });
    const outside = kids.filter(e=>{
      const r=e.getBoundingClientRect();
      return r.top < pr.top-0.5 || r.bottom > pr.bottom+0.5 || r.left < pr.left-0.5 || r.right > pr.right+0.5;
    }).map(e=>({el:(e.className||e.id||e.tagName).toString().slice(0,24),
                top:Math.round(e.getBoundingClientRect().top-pr.top), bottom:Math.round(e.getBoundingClientRect().bottom-pr.top)}));
    const inViewport = pr.top >= -0.5 && pr.bottom <= window.innerHeight+0.5 && pr.left >= -0.5 && pr.right <= window.innerWidth+0.5;
    const primTxt = document.getElementById('end-prim').textContent;
    const killsTxt = document.getElementById('end-kills').textContent;
    const m = primTxt.match(/^(\d+)\/(\d+)$/);
    const fractionOk = !!m && Number(m[1]) <= Number(m[2]);
    return { panel:{w:Math.round(pr.width),h:Math.round(pr.height),top:Math.round(pr.top),bottom:Math.round(pr.bottom)},
      viewportH: window.innerHeight, inViewport, outside, primTxt, killsTxt, fractionOk,
      rows: [...panel.querySelectorAll('.end-stats > div')].map(d=>d.textContent.trim()) };
  });
  const ok = rep.outside.length===0 && rep.inViewport && rep.fractionOk;
  if (!ok) bad++;
  out.push({size:`${W}x${H}`, ok, mode:st.mode, kills:st.kills, prim:`${st.prim.destroyed}/${st.prim.total}`, ...rep});
  await p.screenshot({path:`/downloads/gunship/captures/debrief-${W}x${H}.png`});
  await p.close();
}
await b.close();
console.log(JSON.stringify({checks:out},null,2));
console.log(bad===0 ? 'DEBRIEF PANEL CONTAINS ALL ROWS' : `${bad} DEBRIEF FAILURES`);
process.exit(bad?1:0);
