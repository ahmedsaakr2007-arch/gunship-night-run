import puppeteer from 'puppeteer-core';
const argv = process.argv.slice(2);
const sizes = argv.length
  ? argv.map((a) => a.split('x').map(Number))
  : [[412,915],[390,844],[360,640],[360,600],[320,568],[768,1024],[915,412],[1280,800]];
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
let bad = 0;
for (const [W,H] of sizes) {
  for (const toolbar of [0, 80]) {
    const p = await b.newPage();
    const vh = H - toolbar;   // a phone toolbar shrinks the visual viewport by this much
    await p.setViewport({width:W,height:vh,deviceScaleFactor:1,isMobile:W<800,hasTouch:W<1000});
    await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
    await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
    await p.click('#btn-start'); await new Promise(r=>setTimeout(r,250));
    await p.click('#btn-launch');
    await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
    await p.evaluate(()=>{window.GUNSHIP.api.setManual(true);for(let i=0;i<40;i++)window.GUNSHIP.api.stepFrame(1/30);});
    const rep = await p.evaluate((toolbar)=>{
      // simulate a phone toolbar: the visible height is smaller than the layout height
      const visibleH = window.innerHeight;
      const ov=(a,b)=>a&&b&&a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
      const rect=(s)=>{const e=document.querySelector(s);return e?e.getBoundingClientRect():null};
      const lr=rect('.hud-left'), cl=rect('.controls-left'), ob=rect('#objective-text'), mc=rect('#mode-chip');
      const els=[...document.querySelectorAll('.ctl-tiny')].map(e=>e.getBoundingClientRect());
      const ro=[...document.querySelectorAll('.readouts div')].map(e=>e.getBoundingClientRect());
      const all=[...document.querySelectorAll('#hud *')].filter(e=>{
        const cs=getComputedStyle(e); return cs.display!=='none' && cs.visibility!=='hidden' && e.getBoundingClientRect().width>0;
      }).map(e=>({sel:e.className||e.id,b:e.getBoundingClientRect()}));
      const outside=all.filter(o=>o.b.bottom>visibleH+0.5 || o.b.right>window.innerWidth+0.5 || o.b.top<-0.5 || o.b.left<-0.5)
        .map(o=>({el:String(o.sel).slice(0,30), bottom:Math.round(o.b.bottom), right:Math.round(o.b.right)}));
      // legibility: the bottom stack must be readable, not merely non-overlapping
      const fs=(s)=>{const e=document.querySelector(s);if(!e)return null;const cs=getComputedStyle(e);
        if(cs.display==='none'||cs.visibility==='hidden')return null;return parseFloat(cs.fontSize);};
      const stackFonts=[['#objective-text',fs('#objective-text')],['#mode-chip',fs('#mode-chip')]].filter(x=>x[1]!==null);
      const tooSmall=stackFonts.filter(([,f])=>f<10).map(([s,f])=>({sel:s,px:+f.toFixed(2)}));
      // real gap between the wrapped objective text and the mode chip above the safe area
      const stackGap=(ob&&mc&&getComputedStyle(document.getElementById('mode-chip')).display!=='none')
        ? +(mc.top-ob.bottom).toFixed(2) : null;
      const gapTooSmall=stackGap!==null && stackGap<8;
      return {readoutVsControls:els.some(a=>ro.some(b=>ov(a,b)))||ov(lr,cl), objectiveVsMode:ov(ob,mc), outside, visibleH,
              stackFonts:Object.fromEntries(stackFonts.map(([s,f])=>[s,+f.toFixed(2)])), tooSmall, stackGap, gapTooSmall};
    });
    const ok = !rep.readoutVsControls && !rep.objectiveVsMode && rep.outside.length===0
      && rep.tooSmall.length===0 && !rep.gapTooSmall;
    if (!ok) bad++;
    if (!toolbar) await p.screenshot({path:`/downloads/gunship/captures/lay-${W}x${H}.png`});
    if (toolbar && W<=412) await p.screenshot({path:`/downloads/gunship/captures/lay-${W}x${H}-toolbar.png`});
    console.log(`${W}x${H}${toolbar?' toolbar':''} ${ok?'ok':'FAIL'} ${JSON.stringify(rep)}`);
    await p.close();
  }
}
await b.close();
console.log(bad===0 ? 'ALL LAYOUT CHECKS PASS' : `${bad} FAILURES`);
process.exit(bad?1:0);
