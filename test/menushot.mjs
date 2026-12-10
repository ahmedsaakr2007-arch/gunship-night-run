import puppeteer from 'puppeteer-core';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p=await b.newPage();
await p.setViewport({width:1280,height:720,deviceScaleFactor:1});
await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
await sleep(2500);
await p.screenshot({path:'/downloads/gunship/captures/menu-1280x720.png'});
console.log('ok');
await b.close();
