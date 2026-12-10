import puppeteer from 'puppeteer-core';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
for (const [w,h,name] of [[390,844,'portrait'],[844,390,'landscape']]) {
  const p = await b.newPage();
  await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
  await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
  await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
  await p.click('#btn-start'); await sleep(250); await p.click('#btn-launch');
  await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
  await p.evaluate(()=>{const a=window.GUNSHIP.api;a.setManual(true);for(let i=0;i<40;i++)a.stepFrame(1/30);});
  await p.keyboard.press('Digit3');
  await p.evaluate(()=>{const a=window.GUNSHIP.api;for(let i=0;i<6;i++)a.stepFrame(1/30);});
  await p.screenshot({path:`/downloads/gunship/captures/hud-weapons-${name}.png`});
  const m = await p.evaluate(()=>[...document.querySelectorAll('.btn-row .ctl, .ctl-fire, .ammo-row')].map(e=>{const r=e.getBoundingClientRect();return [e.dataset.action||e.dataset.w,Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]}));
  console.log(name, JSON.stringify(m), 'vw', w, h);
  await p.close();
}
await b.close();
