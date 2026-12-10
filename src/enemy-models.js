// Procedural enemy models: main battle tank, jet fighter, infantry soldier.
// Same rules as the gunship: built at runtime, no meshes or textures on disk.
// Local axes: +Z forward, +Y up.
import * as THREE from 'three';
import { mergeVC } from './merge.js';
import { std, sideSlab, planform, box, cyl, loft } from './gunship-model.js';

const TAU = Math.PI * 2;

export function buildTankModel() {
  const root = new THREE.Group();
  const hullM = std(0x6a6a4e, 0.7, 0.25);
  const hullDark = std(0x4a4b38, 0.75, 0.25);
  const rubber = std(0x1b1d1f, 0.95, 0.1);
  const steel = std(0x30363c, 0.55, 0.6);

  // hull: sloped glacis and a flat rear deck, extruded across the width
  const hull = sideSlab([
    [-3.5, 0.75], [-3.5, 2.0], [-0.5, 2.15], [2.3, 2.1], [3.7, 1.25], [3.7, 0.85], [2.6, 0.7],
  ], 2.7, hullM);
  root.add(hull);
  // track runs with road wheels, return rollers and skirts
  for (const side of [-1, 1]) {
    const track = box(0.95, 1.25, 7.9, rubber, side * 1.75, 0.8, 0);
    root.add(track);
    const skirt = box(0.14, 0.95, 6.4, hullDark, side * 2.3, 1.15, -0.25);
    root.add(skirt);
    for (let i = 0; i < 6; i++) {
      const w = cyl(0.55, 0.55, 0.2, 12, steel, side * 2.2, 0.62, -2.9 + i * 1.18);
      w.rotation.z = Math.PI / 2;
      root.add(w);
    }
    const spr = cyl(0.62, 0.62, 0.22, 10, steel, side * 2.2, 0.85, -3.8);
    spr.rotation.z = Math.PI / 2;
    const idl = cyl(0.55, 0.55, 0.22, 10, steel, side * 2.2, 0.85, 3.85);
    idl.rotation.z = Math.PI / 2;
    root.add(spr, idl);
    // fender
    root.add(box(0.7, 0.1, 7.6, hullDark, side * 1.75, 1.6, 0));
  }
  // rear engine grille and exhaust box
  root.add(box(2.2, 0.12, 1.5, steel, 0, 2.2, -2.5));
  root.add(box(0.5, 0.5, 0.4, hullDark, 1.1, 1.7, -3.7));

  // turret: wedge shaped, yaws with the aim
  const turret = new THREE.Group();
  turret.position.set(0, 2.15, -0.3);
  const tShape = sideSlab([
    [-1.9, 0], [-1.9, 0.85], [-0.8, 1.15], [1.2, 1.0], [2.0, 0.65], [2.0, 0.2], [1.4, 0],
  ], 2.3, hullM);
  turret.add(tShape);
  const mantlet = box(1.1, 0.7, 0.5, hullDark, 0, 0.55, 2.05);
  turret.add(mantlet);
  const gun = cyl(0.13, 0.15, 5.4, 10, steel, 0, 0.55, 4.7);
  gun.rotation.x = Math.PI / 2;
  const sleeve = cyl(0.2, 0.2, 1.4, 10, hullDark, 0, 0.55, 2.8);
  sleeve.rotation.x = Math.PI / 2;
  const brake = cyl(0.2, 0.2, 0.4, 8, steel, 0, 0.55, 7.35);
  brake.rotation.x = Math.PI / 2;
  turret.add(gun, sleeve, brake);
  const hatch = cyl(0.38, 0.4, 0.16, 10, hullDark, 0.6, 1.2, -0.5);
  const cupola = cyl(0.3, 0.3, 0.3, 10, steel, -0.6, 1.2, -0.7);
  const mg = cyl(0.04, 0.04, 1.0, 6, rubber, -0.6, 1.5, -0.1);
  mg.rotation.x = Math.PI / 2;
  turret.add(hatch, cupola, mg);
  for (const s of [-1, 1]) turret.add(box(0.5, 0.35, 0.9, hullDark, s * 1.3, 0.35, -1.5)); // stowage
  root.add(turret);
  mergeVC(root, { keep: [turret] });
  mergeVC(turret);

  return { root, turret, gun };
}

export function buildJetModel() {
  const root = new THREE.Group();
  const skin = std(0x7d8a96, 0.45, 0.35, false);
  const dark = std(0x3d4650, 0.6, 0.4);
  const glass = new THREE.MeshStandardMaterial({
    color: 0x16242e, roughness: 0.1, metalness: 0.9, emissive: 0x1b3a52, emissiveIntensity: 0.5,
  });
  // fuselage: pointed nose, widening to the intakes, tapering to the nozzle
  const fus = loft([
    [8.4, 0.05, 0.05, -0.05], [7.2, 0.35, 0.3, -0.3], [5.4, 0.7, 0.62, -0.55],
    [2.5, 0.95, 0.8, -0.7], [-1.0, 1.0, 0.8, -0.7], [-4.2, 0.82, 0.7, -0.6], [-6.6, 0.55, 0.45, -0.42],
  ], skin, { seg: 14, n: 2.4 });
  root.add(fus);
  const canopy = loft([
    [5.3, 0.1, 0.62, 0.55], [4.4, 0.42, 1.15, 0.6], [3.0, 0.45, 1.2, 0.7], [1.6, 0.3, 0.9, 0.7], [0.8, 0.1, 0.78, 0.74],
  ], glass, { seg: 10, n: 2.2 });
  root.add(canopy);
  // swept wings and tailplanes
  for (const s of [-1, 1]) {
    const wing = planform([[0.8, 1.8], [6.4, -2.6], [6.4, -3.6], [0.8, -3.8]].map(([x, z]) => [s * x, -z]), 0.16, skin);
    wing.position.y = -0.2;
    wing.rotation.z = s * -0.05;
    root.add(wing);
    const tail = planform([[0.6, -4.6], [3.1, -7.2], [3.1, -7.9], [0.6, -7.2]].map(([x, z]) => [s * x, -z]), 0.12, skin);
    tail.position.y = -0.1;
    root.add(tail);
    const fin = box(0.1, 2.1, 1.9, skin, s * 0.85, 1.35, -5.9);
    fin.rotation.z = s * -0.28;
    root.add(fin);
    const intake = box(0.55, 0.8, 2.2, dark, s * 1.05, -0.2, 3.0);
    root.add(intake);
    const nozzle = cyl(0.5, 0.42, 1.1, 10, dark, s * 0.38, 0, -6.7);
    nozzle.rotation.x = Math.PI / 2;
    root.add(nozzle);
    // wing missiles
    const m = cyl(0.12, 0.12, 2.6, 8, std(0xc8ccc0, 0.6, 0.3), s * 4.3, -0.5, -0.6);
    m.rotation.x = Math.PI / 2;
    root.add(m);
    // wingtip light
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 5),
      new THREE.MeshBasicMaterial({ color: s < 0 ? 0xff2a1a : 0x22ff5a, toneMapped: false }));
    nav.position.set(s * 6.45, -0.15, -3.0);
    root.add(nav);
  }
  // afterburner glow
  const glow = new THREE.Mesh(new THREE.ConeGeometry(0.42, 3.4, 10, 1, true), new THREE.MeshBasicMaterial({
    color: 0xff8a3a, transparent: true, opacity: 0.55, toneMapped: false,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  }));
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(0, 0, -8.2);
  glow.scale.set(1.3, 1, 1.3);
  const glow2 = glow.clone(); glow.position.x = -0.38; glow2.position.x = 0.38;
  root.add(glow, glow2);
  mergeVC(root, { rough: 0.5, metal: 0.35 });
  return { root, glow: [glow, glow2] };
}

export function buildSoldierModel(seed = 0) {
  const root = new THREE.Group();
  const cloth = std(0x5b6246, 0.9, 0.05);
  const cloth2 = std(0x484e38, 0.9, 0.05);
  const skinM = std(0xc9a183, 0.8, 0.0);
  const black = std(0x15181c, 0.7, 0.4);
  // roughly 1.8 m tall at 1:1; the targets are scaled up by the caller so
  // they read from gunship altitude
  for (const s of [-1, 1]) {
    root.add(box(0.22, 0.85, 0.26, cloth2, s * 0.14, 0.43, 0));
    const arm = box(0.14, 0.6, 0.16, cloth, s * 0.36, 1.2, 0.05);
    arm.rotation.x = -0.5; arm.rotation.z = s * 0.1;
    root.add(arm);
  }
  root.add(box(0.5, 0.62, 0.3, cloth, 0, 1.2, 0));
  root.add(box(0.4, 0.4, 0.22, cloth2, 0, 1.15, -0.22)); // pack
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), skinM);
  head.position.set(0, 1.68, 0.02);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6, 0, TAU, 0, Math.PI / 2), black);
  helmet.position.set(0, 1.72, 0.02);
  root.add(head, helmet);
  const rifle = box(0.07, 0.1, 0.95, black, 0.12, 1.2, 0.4);
  root.add(rifle);
  const muzzle = new THREE.Object3D(); muzzle.position.set(0.12, 1.2, 0.9); root.add(muzzle);
  root.rotation.y = seed;
  mergeVC(root, { rough: 0.85, metal: 0.1 });
  return { root };
}
