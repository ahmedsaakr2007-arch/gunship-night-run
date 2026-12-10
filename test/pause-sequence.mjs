// Full pause sequence with real pointer input: control pause, control resume,
// wrapper pause/resume on top, then a pause with two reasons where clearing one
// must not clear the other. Fails on the pre-fix code.
import puppeteer from 'puppeteer-core';
const BASE = process.argv[2] || 'http://127.0.0.1:8123/dist/';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p=await b.newPage();
await p.setViewport({width:412,height:915,deviceScaleFactor:1,isMobile:true,hasTouch:true});
await p.goto(BASE,{waitUntil:'load'});
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await sleep(250); await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
// wait for game ticks, not milliseconds: the pause request is consumed inside the
// tick, and a software rasteriser can take longer than any fixed sleep per frame
const settle=()=>p.evaluate(()=>new Promise((r)=>{let n=5;const f=()=>(--n?requestAnimationFrame(f):r());requestAnimationFrame(f);}));
const res=[]; const check=(n,ok,d)=>res.push({n,ok,d});
const snap=()=>p.evaluate(()=>({mode:window.GUNSHIP.api.state().mode,life:window.GUNSHIP.api.lifecycle()}));
async function clickControl(){
  const r=await p.evaluate(()=>{
    const el=document.querySelector('.ctl-tiny[data-action="pause"]');
    const b=el.getBoundingClientRect();
    const top=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);
    return {x:b.left+b.width/2,y:b.top+b.height/2,hit: top===el||el.contains(top)};
  });
  await p.mouse.click(r.x,r.y); await settle();
  return r.hit;
}
const resumeBtn=async()=>{
  const vis=await p.evaluate(()=>{
    const el=document.getElementById('btn-resume');
    const scr=document.getElementById('screen-pause');
    return !!(el && getComputedStyle(scr).display!=='none');
  });
  if (!vis) { res.push({n:'RESUME was not on screen when expected',ok:false,d:await snap()}); return; }
  await p.click('#btn-resume'); await settle();
};
const wrapper=async(k)=>{ await p.evaluate((k)=>window.dispatchEvent(new CustomEvent(k,{detail:{},bubbles:false,cancelable:false,composed:false})),k); await settle(); };
const esc=async()=>{ await p.keyboard.press('Escape'); await settle(); };
const hit=await clickControl();
let s=await snap();
check('pause control is genuinely hittable', hit===true, {hit});
check('control pauses and holds manual', s.mode==='paused' && s.life.reasons.join()==='manual' && s.life.held===true, s);
await resumeBtn(); s=await snap();
check('RESUME returns to play', s.mode==='playing', s);
check('RESUME clears the manual reason', s.life.reasons.length===0 && s.life.held===false, s);
await wrapper('gunship:pause'); s=await snap();
check('wrapper pause holds after a control resume', s.mode==='paused' && s.life.reasons.join()==='wrapper', s);
await wrapper('gunship:resume'); s=await snap();
check('wrapper resume returns to play', s.mode==='playing' && s.life.held===false, s);
await clickControl(); await wrapper('gunship:pause'); s=await snap();
check('control plus wrapper holds both reasons', s.mode==='paused' && s.life.reasons.slice().sort().join()==='manual,wrapper', s);
await wrapper('gunship:resume'); s=await snap();
check('clearing wrapper keeps the manual hold', s.mode==='paused' && s.life.reasons.join()==='manual' && s.life.held===true, s);
await resumeBtn(); s=await snap();
check('clearing manual after wrapper returns to play', s.mode==='playing' && s.life.held===false, s);
await clickControl(); await wrapper('gunship:pause'); await resumeBtn(); s=await snap();
check('clearing manual keeps the wrapper hold', s.mode==='paused' && s.life.reasons.join()==='wrapper', s);
await wrapper('gunship:resume'); s=await snap();
check('clearing wrapper after manual returns to play', s.mode==='playing' && s.life.held===false, s);
await p.evaluate(()=>document.body.focus());
await esc(); s=await snap();
check('escape pauses', s.mode==='paused' && s.life.reasons.join()==='manual', s);
await esc(); s=await snap();
check('escape resumes and clears manual', s.mode==='playing' && s.life.held===false, s);
await clickControl(); s=await snap();
check('control still pauses after an escape cycle', s.mode==='paused' && s.life.reasons.join()==='manual', s);
await resumeBtn(); s=await snap();
check('and resumes clean', s.mode==='playing' && s.life.held===false, s);
const bad=res.filter(r=>!r.ok);
console.log(JSON.stringify({base:BASE,passed:res.length-bad.length,total:res.length,results:res},null,2));
await b.close();
process.exit(bad.length?1:0);
