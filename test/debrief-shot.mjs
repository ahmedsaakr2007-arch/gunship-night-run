import puppeteer from 'puppeteer-core';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const [W,H]= (process.argv[2]||'412x915').split('x').map(Number);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p=await b.newPage();
await p.setViewport({width:W,height:H,deviceScaleFactor:1,isMobile:true,hasTouch:true});
await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await sleep(250); await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
const out=await p.evaluate(()=>{
  const g=window.GUNSHIP.game, api=window.GUNSHIP.api; api.setManual(true);
  const prim=g.targets.filter(t=>t.alive&&(t.type==='aaa'||t.type==='apc'||t.type==='mg'));
  const rest=g.targets.filter(t=>t.alive&&!prim.includes(t));
  for (const t of prim.concat(rest)) { t.hp=1; g.ctx.splash(t.group.position.clone(),60,500,[]); }
  for (let i=0;i<60;i++) api.stepFrame(1/60);
  const st=api.state(), pr=api.primaries();
  return {mode:st.mode,kills:st.kills,prim:pr,
    prim_txt:document.getElementById('end-prim').textContent,
    kills_txt:document.getElementById('end-kills').textContent,
    endVisible:getComputedStyle(document.getElementById('screen-end')).display};
});
await sleep(1200);
await p.screenshot({path:`/downloads/gunship/captures/debrief-${W}x${H}.png`});
console.log(JSON.stringify(out));
await b.close();
