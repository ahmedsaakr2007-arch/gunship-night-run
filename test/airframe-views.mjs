// Airframe inspection frames: the game's own scene, camera object and lighting,
// with the camera orbited around the aircraft. Phone viewport.
import puppeteer from 'puppeteer-core';
const OUT = process.env.OUT || '/downloads/gunship/captures';
const [W,H] = (process.env.SIZE || '390x844').split('x').map(Number);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
 args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p = await b.newPage();
await p.setViewport({width:W,height:H,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('http://127.0.0.1:8123/dist/',{waitUntil:'load'});
await p.waitForFunction('window.GUNSHIP && window.GUNSHIP.api');
await p.click('#btn-start'); await new Promise(r=>setTimeout(r,250)); await p.click('#btn-launch');
await p.waitForFunction("window.GUNSHIP.api.state().mode==='playing'");
// freeze the sim, then orbit the game's own camera around the aircraft
await p.evaluate(()=>{ const api=window.GUNSHIP.api; api.setManual(true); for (let i=0;i<30;i++) api.stepFrame(1/60); });
// hide the HUD so the aircraft is unobstructed in inspection frames
await p.evaluate(()=>{ document.getElementById('hud').style.display='none';
  document.getElementById('screens').style.display='none'; });
// the moon is the key light: frame the lit side so the form is readable
const moonAz = await p.evaluate(()=>{
  const g = window.GUNSHIP.game;
  const d = g.world.moonDir;
  // azimuth relative to the aircraft's own heading, so views are stable
  return Math.atan2(d.x, d.z) - g.heli.state.heading;
});
const views = [
  ['lit-34-front',   {az: moonAz + Math.PI + 0.55, el: 0.22, dist: 21, look: [0, 0.35, 0.3]}],
  ['lit-side',       {az: moonAz + 1.35, el: 0.10, dist: 27, look: [0, 0.25, 0]}],
  ['lit-rear-34',    {az: moonAz + Math.PI + 2.35, el: 0.26, dist: 22, look: [0, 0.3, -0.6]}],
  ['front',          {az: moonAz + Math.PI + 0.08, el: 0.14, dist: 14,   look: [0, 0.3, 0.8]}],
  ['top-down',       {az: moonAz + 0.9,  el: 0.92, dist: 16,   look: [0, 0.3, 0]}],
  ['dark-side',      {az: moonAz + 3.6,  el: 0.18, dist: 16,   look: [0, 0.3, 0]}],
  ['cockpit-close',  {az: moonAz + Math.PI + 0.65, el: 0.22, dist: 5.6,  look: [0, 0.62, 2.05]}],
  ['rotor-hub-close',{az: moonAz + 1.1,  el: 0.85, dist: 7.4,  look: [0, 1.34, -0.1]}],
  ['weapons-front',  {az: moonAz + Math.PI + 0.7, el: 0.05, dist: 9.5, look: [0.6, -0.3, 1.0]}],
  ['gun-close',      {az: moonAz + Math.PI + 0.35, el: 0.05, dist: 5.0,  look: [0, -0.55, 2.3]}],
];
await p.evaluate(()=>{ const g=window.GUNSHIP.game; g.renderer.render(g.scene,g.camera); });
await p.screenshot({path:`${OUT}/air-chase.png`});
for (const [name, v] of views) {
  await p.evaluate((v)=>{
    const g = window.GUNSHIP.game, cam = g.camera;
    const c = g.heli.group.position;
    const x = c.x + Math.sin(v.az)*Math.cos(v.el)*v.dist;
    const y = c.y + Math.sin(v.el)*v.dist;
    const z = c.z + Math.cos(v.az)*Math.cos(v.el)*v.dist;
    cam.position.set(x,y,z);
    cam.lookAt(c.x + v.look[0], c.y + v.look[1], c.z + v.look[2]);
    cam.updateMatrixWorld(true);
    g.renderer.render(g.scene, cam);
  }, v);
  await p.screenshot({path:`${OUT}/air-${name}.png`});
}
await p.evaluate(()=>{ const w=window.GUNSHIP.game.weapons; w.rockets=5; w.missiles=1; w.syncRacks(); });
{ const v={az: moonAz + Math.PI + 0.7, el: 0.05, dist: 9.5, look: [0.6, -0.3, 1.0]};
  await p.evaluate((v)=>{ const g=window.GUNSHIP.game, cam=g.camera, c=g.heli.group.position;
    cam.position.set(c.x+Math.sin(v.az)*Math.cos(v.el)*v.dist, c.y+Math.sin(v.el)*v.dist, c.z+Math.cos(v.az)*Math.cos(v.el)*v.dist);
    cam.lookAt(c.x+v.look[0], c.y+v.look[1], c.z+v.look[2]); cam.updateMatrixWorld(true); g.renderer.render(g.scene, cam); }, v);
  await p.screenshot({path:`${OUT}/air-weapons-spent.png`}); }
console.log('frames written');
await b.close();
