// RESUME must clear the manual pause reason, and a stale reason must never be
// able to strand a player after a real visibility pause.
import puppeteer from 'puppeteer-core';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p=await b.newPage();
await p.setViewport({width:412,height:915,deviceScaleFactor:1,isMobile:true,hasTouch:true});
await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await sleep(250); await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
const res=[]; const check=(n,ok,d)=>res.push({n,ok,d});

// 1. trusted click on the pause control, then the RESUME button
await p.click('.ctl-tiny[data-action="pause"]'); await sleep(250);
const paused=await p.evaluate(()=>({life:window.GUNSHIP.api.lifecycle(),mode:window.GUNSHIP.api.state().mode}));
check('pause control pauses and holds manual', paused.mode==='paused' && paused.life.reasons.includes('manual') && paused.life.held, paused);
await p.click('#btn-resume'); await sleep(300);
const afterBtn=await p.evaluate(()=>({life:window.GUNSHIP.api.lifecycle(),mode:window.GUNSHIP.api.state().mode}));
check('RESUME button resumes', afterBtn.mode==='playing', afterBtn);
check('RESUME button clears the manual reason', afterBtn.life.reasons.length===0 && afterBtn.life.held===false, afterBtn);

// 2. a stale manual reason must not swallow a later visibility resume
const stuck=await p.evaluate(async()=>{
  const api=window.GUNSHIP.api, Pl=window.GUNSHIP;
  // pause manually, then resume through the state path that used to leave the reason behind
  api.pause();
  const mid={life:api.lifecycle(),mode:api.state().mode};
  api.resume();                       // legacy path: resumes state only
  const afterLegacyResume={life:api.lifecycle(),mode:api.state().mode};
  // now a real visibility cycle on top
  window.dispatchEvent(new Event('gunship:pause'));
  const visPaused={life:api.lifecycle(),mode:api.state().mode};
  window.dispatchEvent(new Event('gunship:resume'));
  const visResumed={life:api.lifecycle(),mode:api.state().mode};
  return {mid,afterLegacyResume,visPaused,visResumed};
});
check('legacy resume leaves no stale manual reason', stuck.afterLegacyResume.life.reasons.length===0, stuck.afterLegacyResume);
check('wrapper pause after that still holds', stuck.visPaused.mode==='paused' && stuck.visPaused.life.held===true, stuck.visPaused);
check('wrapper resume returns to play, not stuck', stuck.visResumed.mode==='playing' && stuck.visResumed.life.held===false, stuck.visResumed);

const bad=res.filter(r=>!r.ok);
console.log(JSON.stringify({passed:res.length-bad.length,total:res.length,results:res},null,2));
await b.close();
process.exit(bad.length?1:0);
