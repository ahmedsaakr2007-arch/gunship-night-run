// Enemy inspection frames in the game's own scene and lighting, phone viewport.
import puppeteer from 'puppeteer-core';
const OUT = process.env.OUT || '/downloads/gunship/captures';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p = await b.newPage();
const errs=[]; p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await new Promise(r=>setTimeout(r,250)); await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
await p.evaluate(()=>{ const api=window.GUNSHIP.api; api.setManual(true); for (let i=0;i<30;i++) api.stepFrame(1/60);
  document.getElementById('hud').style.display='none'; document.getElementById('screens').style.display='none'; });
const shots = [
 ['tank',   'apc',     {off:[14,9,24], look:[0,3,0]}],
 ['jet',    'jet',     {off:[28,6,-30], look:[0,0,0]}],
 ['jet-far','jet',     {off:[110,-20,-150], look:[0,0,0]}],
 ['soldiers','soldier',{off:[7,6,16], look:[3,2.5,3]}],
];
for (const [name,type,v] of shots) {
  await p.evaluate(({type,v})=>{
    const g=window.GUNSHIP.game, t=g.targets.find(x=>x.type===type&&x.alive);
    g.targets.forEach(x=>{});
    const c=t.group.position, cam=g.camera;
    cam.position.set(c.x+v.off[0], c.y+v.off[1]+ (type==='jet'?0:0), c.z+v.off[2]);
    cam.lookAt(c.x+v.look[0], c.y+v.look[1], c.z+v.look[2]); cam.updateMatrixWorld(true);
    g.renderer.render(g.scene, cam);
  },{type,v});
  await p.screenshot({path:`${OUT}/enemy-${name}.png`});
}
console.log('errors:', JSON.stringify(errs.slice(0,5)));
await b.close();
