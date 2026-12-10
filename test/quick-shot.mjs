import puppeteer from 'puppeteer-core';
const [W,H,DPR,OUT] = [Number(process.argv[2]),Number(process.argv[3]),Number(process.argv[4]),process.argv[5]];
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:120000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p = await b.newPage();
await p.setViewport({width:W,height:H,deviceScaleFactor:DPR,isMobile:W<700,hasTouch:W<900});
const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await sleep(300); await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
await p.evaluate(()=>{window.GUNSHIP.api.setManual(true);for(let i=0;i<36;i++)window.GUNSHIP.api.stepFrame(1/30);});
await p.screenshot({path:OUT+'/fresh-'+W+'x'+H+'-flight.png'});
await p.evaluate(()=>{window.GUNSHIP.api.aimAt('aaa');for(let i=0;i<6;i++)window.GUNSHIP.api.stepFrame(1/30);});
console.log(JSON.stringify({size:W+'x'+H,errors:errs,state:await p.evaluate(()=>{const s=window.GUNSHIP.api.state();return {locked:s.locked,kills:s.kills};})}));
await b.close();
