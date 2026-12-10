import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
for (const [W,H] of [[360,640],[360,600],[320,568]]) {
  const p = await b.newPage();
  await p.setViewport({width:W,height:H,deviceScaleFactor:1,isMobile:true,hasTouch:true});
  await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
  await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
  const r = await p.evaluate(()=>{
    const g=(s)=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return {t:Math.round(b.top),b:Math.round(b.bottom),l:Math.round(b.left),r:Math.round(b.right)}};
    return {inner:[innerWidth,innerHeight], app:g('#app'), stack:g('.bottom-stack'), chip:g('#mode-chip'), obj:g('#objective-text'), fire:g('.ctl-fire'), docH:document.documentElement.clientHeight};
  });
  console.log(W+'x'+H, JSON.stringify(r));
  await p.close();
}
await b.close();
