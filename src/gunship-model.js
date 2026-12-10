// Procedural gunship airframe.
//
// Everything here is built from parts at runtime: no downloaded mesh, no
// textures, no external files. The silhouette is an attack helicopter: stepped
// tandem cockpit under a framed canopy, nose sensor turret, stub wings with
// pylons carrying rocket pods and missile rails, a traversing chin gun, engine
// nacelles with intakes and exhausts, a tapering tail boom with a stabilator
// and a tail rotor, and a four-blade main rotor with real blade pitch.
//
// Node contract, used by heli.js:
//   rotor        main rotor, spins about Y
//   tailRotor    tail rotor, spins about X
//   turret       chin gun traverse, yaws about Y
//   turretBarrel chin gun elevation, pitches about X
//   exhaustGlow  additive exhaust disc
//   muzzle       local muzzle point for tracer/flash origin
//   hardpoints   pylon anchor positions for the weapon set
//
// Axis convention matches the rest of the game: +Z is forward, +Y is up.

import * as THREE from 'three';
import { mergeVC } from './merge.js';

const TAU = Math.PI * 2;

export function std(color, rough = 0.62, metal = 0.4, flat = true) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, flatShading: flat });
}

function edges(mesh, color = 0x0a0d10, opacity = 0.55) {
  const g = new THREE.EdgesGeometry(mesh.geometry, 24);
  const l = new THREE.LineSegments(
    g,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false })
  );
  l.position.copy(mesh.position);
  l.rotation.copy(mesh.rotation);
  l.scale.copy(mesh.scale);
  return l;
}

// A slab whose side profile is drawn in (length, height) and extruded across the
// width. Profile X becomes world Z, profile Y stays up, width runs across X.
export function sideSlab(pts, width, material) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false, steps: 1 });
  geo.rotateY(-Math.PI / 2);
  geo.translate(width / 2, 0, 0);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

// A flat plate whose plan form is drawn in (span, chord) and given a thickness.
export function planform(pts, thickness, material) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, steps: 1 });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, thickness / 2, 0);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

export function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  return m;
}

export function cyl(rt, rb, h, seg, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  m.position.set(x, y, z);
  return m;
}


// Lofted body: cross-sections along Z, each (z, halfWidth, top, bottom), joined
// into one smooth skin. Superellipse sections give a rounded but not tubular
// shape. Ends are capped. xOff shifts the whole loft sideways.
export function loft(secs, material, { seg = 16, n = 2.5, xOff = 0 } = {}) {
  const pos = [];
  const idx = [];
  for (const [z, hw, top, bot] of secs) {
    const cy = (top + bot) / 2;
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * TAU;
      const c = Math.cos(a), s = Math.sin(a);
      const ex = Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      const ey = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
      const h = s >= 0 ? (top - bot) / 2 : (top - bot) / 2;
      pos.push(xOff + ex * hw, cy + ey * h, z);
    }
  }
  const S = secs.length;
  for (let k = 0; k < S - 1; k++) {
    for (let i = 0; i < seg; i++) {
      const a = k * seg + i, b = k * seg + (i + 1) % seg;
      const c = (k + 1) * seg + i, d = (k + 1) * seg + (i + 1) % seg;
      idx.push(a, c, b, b, c, d);
    }
  }
  for (const [k, flip] of [[0, true], [S - 1, false]]) {
    const z = secs[k][0], cy = (secs[k][2] + secs[k][3]) / 2;
    const ci = pos.length / 3;
    pos.push(xOff, cy, z);
    for (let i = 0; i < seg; i++) {
      const a = k * seg + i, b = k * seg + (i + 1) % seg;
      if (flip) idx.push(ci, a, b); else idx.push(ci, b, a);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}


// Lofted airfoil wing: sections run outboard along X, each with a real cambered
// section (NACA-style thickness and camber lines) instead of a flat plate. The
// ring is closed and the tip is capped, so the wing reads as a wing from any
// angle: taper, dihedral and a rounded leading edge.
function wingMesh(side, secs, material, n = 14) {
  const pos = [], idx = [];
  const ring = [];
  const camber = 0.025, cpos = 0.35;
  for (const s of secs) {
    const start = pos.length / 3;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const yt = 5 * s.thick * (0.2969 * Math.sqrt(u) - 0.1260 * u - 0.3516 * u * u
        + 0.2843 * u * u * u - 0.1015 * u * u * u * u);
      const yc = camber * (u < cpos
        ? (2 * cpos * u - u * u) / (cpos * cpos)
        : ((1 - 2 * cpos) + 2 * cpos * u - u * u) / ((1 - cpos) * (1 - cpos)));
      pos.push(side * s.x, s.y + yc + yt, s.zc - s.chord * u);
    }
    for (let i = n - 1; i >= 0; i--) {
      const u = i / (n - 1);
      const yt = 5 * s.thick * (0.2969 * Math.sqrt(u) - 0.1260 * u - 0.3516 * u * u
        + 0.2843 * u * u * u - 0.1015 * u * u * u * u);
      const yc = camber * (u < cpos
        ? (2 * cpos * u - u * u) / (cpos * cpos)
        : ((1 - 2 * cpos) + 2 * cpos * u - u * u) / ((1 - cpos) * (1 - cpos)));
      pos.push(side * s.x, s.y + yc - yt, s.zc - s.chord * u);
    }
    ring.push(start);
  }
  const R = n * 2;
  for (let k = 0; k < secs.length - 1; k++) {
    for (let i = 0; i < R; i++) {
      const a = ring[k] + i, b = ring[k] + (i + 1) % R;
      const c = ring[k + 1] + i, d = ring[k + 1] + (i + 1) % R;
      if (side > 0) idx.push(a, c, b, b, c, d);
      else idx.push(a, b, c, b, d, c);
    }
  }
  // cap the tip
  const tip = secs[secs.length - 1];
  const ci = pos.length / 3;
  pos.push(side * tip.x, tip.y, tip.zc - tip.chord * 0.5);
  const base = ring[secs.length - 1];
  for (let i = 0; i < R; i++) {
    const a = base + i, b = base + (i + 1) % R;
    if (side > 0) idx.push(ci, a, b); else idx.push(ci, b, a);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

// Thin tube following a list of [x,y,z] points: canopy frames, rails.
function tube(points, r, material, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(6, points.length * 3), r, 5, closed), material);
}

export function buildGunship() {
  const root = new THREE.Group();

  const hull = std(0x6f7d68, 0.55, 0.22);
  const skin = std(0x6f7d68, 0.5, 0.2, false);
  skin.emissive = new THREE.Color(0x10160f);      // olive drab body
  const hullDark = std(0x4a5446, 0.66, 0.26);   // shadowed panels
  const metal = std(0x23282c, 0.55, 0.6);      // gear, guns, fittings
  const black = std(0x11151a, 0.85, 0.3);
  const rocketBody = std(0x8a8f78, 0.6, 0.3);
  const rocketTip = std(0xd9742a, 0.5, 0.3);
  const glass = new THREE.MeshStandardMaterial({
    color: 0x16242e, roughness: 0.12, metalness: 0.9, flatShading: true,
    emissive: 0x1b3a52, emissiveIntensity: 0.5,
  });

  // ---------------------------------------------------------------- fuselage
  const FUS = [
    [4.15, 0.05, 0.02, -0.18], [3.95, 0.2, 0.08, -0.26], [3.65, 0.34, 0.18, -0.32],
    [3.3, 0.43, 0.3, -0.36], [2.8, 0.52, 0.44, -0.38], [2.1, 0.58, 0.55, -0.4],
    [1.3, 0.6, 0.6, -0.44],
    [0.4, 0.68, 0.64, -0.52], [-0.6, 0.68, 0.68, -0.52], [-1.6, 0.6, 0.64, -0.42],
    [-2.3, 0.42, 0.56, -0.2], [-2.8, 0.3, 0.5, -0.06],
  ];
  const fuselage = loft(FUS, skin, { seg: 18, n: 2.6 });
  root.add(fuselage);
  // lower belly keel plate and side panel seams
  const keel = loft([[2.9, 0.2, -0.3, -0.44], [1.0, 0.36, -0.4, -0.6], [-1.2, 0.34, -0.42, -0.62], [-2.0, 0.2, -0.26, -0.4]], hullDark, { seg: 12, n: 2.4 });
  root.add(keel);
  for (const side of [-1, 1]) {
    for (const z of [1.7, 0.9, -0.1, -1.1]) {
      const seam = box(0.02, 0.5, 0.025, black, side * (z > 0.3 ? 0.62 : 0.68) , 0.05, z);
      seam.scale.y = z > 1 ? 0.8 : 1;
      root.add(seam);
    }
    const stripe = box(0.02, 0.05, 2.2, black, side * 0.69, 0.18, -0.4);
    root.add(stripe);
  }

  for (const side of [-1, 1]) {
    const sponson = box(0.26, 0.5, 2.1, hullDark, side * 0.72, -0.12, -0.75);
    root.add(sponson, edges(sponson, 0x0a0d10, 0.35));
    // avionics bay door with a visible seam
    const door = box(0.05, 0.34, 1.1, metal, side * 0.86, -0.1, -0.6);
    root.add(door);
  }

  // nose sensor turret (TADS/PNVS style) under the forward fuselage
  const sensorYaw = new THREE.Group();
  sensorYaw.position.set(0, -0.3, 3.72);
  const sensorDrum = cyl(0.26, 0.28, 0.34, 12, metal);
  sensorDrum.rotation.z = Math.PI / 2;
  sensorYaw.add(sensorDrum);
  for (const dz of [0.11, -0.11]) {
    const lens = cyl(0.12, 0.12, 0.06, 10, black);
    lens.rotation.z = Math.PI / 2;
    lens.position.set(dz > 0 ? 0.2 : 0.2, 0, dz);
    lens.position.x = 0.19;
    lens.rotation.set(0, 0, Math.PI / 2);
    sensorYaw.add(lens);
  }
  root.add(sensorYaw);

  // ----------------------------------------------------------------- canopy
  // Faceted glass with real framing: centre spine, two longitudinal rails and
  // three hoops, so it reads as a canopy rather than a bubble at phone size.
  const CAN = [
    [3.35, 0.27, 0.40, 0.28], [2.95, 0.40, 0.68, 0.40], [2.5, 0.45, 0.78, 0.50],
    [2.15, 0.43, 0.72, 0.53], [1.8, 0.47, 0.98, 0.56], [1.2, 0.5, 1.04, 0.6],
    [0.6, 0.42, 0.82, 0.62], [0.2, 0.3, 0.68, 0.62],
  ];
  const canopy = loft(CAN, glass, { seg: 14, n: 2.2 });
  root.add(canopy);
  const frameMat = black;
  for (const [z, hw, top, bot] of CAN.slice(1, 7)) {
    const cy = (top + bot) / 2, h = (top - bot) / 2;
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (i / 8);
      pts.push([Math.cos(a) * (hw + 0.012), cy + Math.sin(a) * (h + 0.012), z]);
    }
    root.add(tube(pts, 0.022, frameMat));
  }
  root.add(tube(CAN.map(([z, hw, top, bot]) => [0, top + 0.012, z]), 0.026, frameMat));
  for (const side of [-1, 1]) {
    root.add(tube(CAN.slice(1).map(([z, hw, top, bot]) => [side * hw * 0.8, (top + bot) / 2 + (top - bot) * 0.3, z]), 0.018, frameMat));
  }
  // chin window pair
  for (const side of [-1, 1]) {
    const chin = box(0.34, 0.05, 0.5, glass, side * 0.26, 0.06, 2.95);
    chin.rotation.x = 0.5;
    root.add(chin);
  }

  // ----------------------------------------------------------- engine deck
  for (const side of [-1, 1]) {
    const nacelle = loft([[0.55, 0.14, 0.92, 0.7], [0.3, 0.26, 1.02, 0.56], [-0.5, 0.3, 1.06, 0.52], [-1.3, 0.27, 1.02, 0.56], [-1.85, 0.18, 0.96, 0.7]], skin, { seg: 14, n: 2.3, xOff: side * 0.42 });
    root.add(nacelle);
    const intake = cyl(0.24, 0.24, 0.1, 12, black, side * 0.42, 0.8, 0.44);
    intake.rotation.x = Math.PI / 2;
    root.add(intake);
    const intakeLip = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 6, 14), metal);
    intakeLip.position.set(side * 0.42, 0.8, 0.46);
    root.add(intakeLip);
    const exhaust = cyl(0.19, 0.22, 0.62, 10, metal, side * 0.42, 0.86, -1.5);
    exhaust.rotation.x = Math.PI / 2 - 0.16;
    root.add(exhaust);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 6, 12), black);
    lip.position.set(side * 0.42, 0.92, -1.8);
    lip.rotation.x = 0.16;
    root.add(lip);
  }
  const deckSpine = box(0.42, 0.34, 2.2, hullDark, 0, 0.92, -0.5);
  root.add(deckSpine, edges(deckSpine, 0x0a0d10, 0.35));

  // IR jammer / mast sight block on top
  const mast = cyl(0.16, 0.18, 0.34, 10, metal, 0, 1.16, -0.1);
  root.add(mast);

  // ------------------------------------------------------------ stub wings
  const wingRoot = 0.62;
  const wingTip = 3.05;
  const hardpoints = [];
  const rocketRacks = { 1: [], '-1': [] };
  const missileRacks = { 1: [], '-1': [] };
  const aamRacks = { 1: [], '-1': [] };
  for (const side of [-1, 1]) {
    // tapered, cambered airfoil with a touch of anhedral
    const wing = wingMesh(side, [
      { x: wingRoot, chord: 1.62, thick: 0.09, zc: 0.10, y: 0.03 },
      { x: 1.30, chord: 1.50, thick: 0.075, zc: 0.09, y: -0.01 },
      { x: 2.10, chord: 1.32, thick: 0.06, zc: 0.08, y: -0.06 },
      { x: 2.70, chord: 1.12, thick: 0.05, zc: 0.07, y: -0.10 },
      { x: wingTip, chord: 0.94, thick: 0.04, zc: 0.06, y: -0.12 },
    ], hull);
    root.add(wing);
    // flap and aileron hinge line, so the wing surface is not one blank shape
    for (const [hx, hz, hw] of [[1.5, -0.42, 0.02], [2.5, -0.30, 0.02]]) {
      const hinge = box(hw, 0.02, 0.7, hullDark, side * hx, 0.0 - hx * 0.045, hz);
      root.add(hinge);
    }

    // wingtip fairing + nav light
    const tipFairing = box(0.12, 0.2, 0.8, hullDark, side * (wingTip - 0.02), 0.02, 0.2);
    tipFairing.rotation.z = side * 0.06;
    root.add(tipFairing);
    const nav = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 8, 6),
      new THREE.MeshBasicMaterial({ color: side < 0 ? 0xff2a1a : 0x22ff5a, toneMapped: false })
    );
    nav.position.set(side * (wingTip + 0.02), 0.02, 0.55);
    root.add(nav);

    // air-to-air rounds on the wingtip stations: slim, pale, red seeker head
    for (const ay of [-0.04, -0.3]) {
      const a = new THREE.Group();
      a.position.set(side * 3.2, ay, 0.25);
      const ab = cyl(0.055, 0.055, 1.9, 8, std(0xcfd2c8, 0.5, 0.3));
      ab.rotation.x = Math.PI / 2;
      const an = cyl(0.004, 0.055, 0.3, 8, std(0xc2412b, 0.5, 0.3), 0, 0, 1.05);
      an.rotation.x = Math.PI / 2;
      a.add(ab, an);
      for (let f = 0; f < 4; f++) {
        const fn = box(0.015, 0.2, 0.2, metal, 0, 0, -0.8);
        fn.rotation.z = (f / 4) * TAU + Math.PI / 4;
        a.add(fn);
      }
      root.add(a);
      aamRacks[side].push({ mesh: a, local: new THREE.Vector3(side * 3.2, ay, 1.4) });
    }

    // inboard pylon: rocket pod
    const innerX = side * 1.45;
    const outerX = side * 2.5;
    for (const [px, kind] of [[innerX, 'pod'], [outerX, 'rail']]) {
      const pylon = box(0.16, 0.3, 0.62, hullDark, px, -0.2, 0.18);
      root.add(pylon, edges(pylon, 0x0a0d10, 0.3));
      hardpoints.push({ kind, side, position: new THREE.Vector3(px, -0.38, 0.2) });
    }

    // 19-tube rocket pod: visible tube mouths on the front face
    const pod = cyl(0.29, 0.29, 1.5, 16, hullDark, innerX, -0.44, 0.3);
    pod.rotation.x = Math.PI / 2;
    root.add(pod, edges(pod, 0x0a0d10, 0.4));
    // tapered nose ring and a recessed face, so the pod reads as a loaded
    // launcher rather than a cylinder with dots on the front
    const podNose = cyl(0.22, 0.29, 0.16, 16, hullDark, innerX, -0.44, 1.11);
    podNose.rotation.x = -Math.PI / 2;
    root.add(podNose);
    const podFace = cyl(0.205, 0.205, 0.03, 16, black, innerX, -0.44, 1.02);
    podFace.rotation.x = Math.PI / 2;
    root.add(podFace);
    const podCap = cyl(0.24, 0.27, 0.1, 16, metal, innerX, -0.44, -0.48);
    podCap.rotation.x = Math.PI / 2;
    root.add(podCap);
    const tubeOffsets = [];
    for (let ring = 0; ring < 2; ring++) {
      const r = ring === 0 ? 0.085 : 0.175;
      const n = ring === 0 ? 1 : 6;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU;
        tubeOffsets.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
    }
    for (const [tx, ty] of tubeOffsets) {
      // tube mouth: a rim ring proud of the recessed face, dark bore behind it
      const rim = cyl(0.052, 0.052, 0.05, 8, metal, innerX + tx, -0.44 + ty, 1.04);
      rim.rotation.x = Math.PI / 2;
      const tube = cyl(0.042, 0.042, 0.12, 8, black, innerX + tx, -0.44 + ty, 1.05);
      tube.rotation.x = Math.PI / 2;
      root.add(rim, tube);
      // the round itself: visible while the tube is loaded, hidden once fired
      const round = new THREE.Group();
      const rb = cyl(0.036, 0.036, 0.2, 6, rocketBody);
      rb.rotation.x = Math.PI / 2;
      const rn = cyl(0.002, 0.036, 0.09, 6, rocketTip);
      rn.rotation.x = Math.PI / 2;
      rn.position.z = 0.145;
      round.add(rb, rn);
      round.position.set(innerX + tx, -0.44 + ty, 1.12);
      root.add(round);
      rocketRacks[side].push({ mesh: round, local: new THREE.Vector3(innerX + tx, -0.44 + ty, 1.26) });
    }

    // outboard rail with two missiles
    const rail = box(0.1, 0.1, 1.1, metal, outerX, -0.36, 0.3);
    root.add(rail);
    for (const mz of [0.72, 0.12]) {
      const m = new THREE.Group();
      m.position.set(outerX, -0.5, mz);
      const body = cyl(0.075, 0.075, 1.15, 10, std(0x4a5040, 0.7, 0.25));
      body.rotation.x = Math.PI / 2;
      const warhead = cyl(0.005, 0.075, 0.22, 10, std(0x5a6048, 0.6, 0.3), 0, 0, 0.68);
      warhead.rotation.x = -Math.PI / 2;
      const seeker = cyl(0.04, 0.04, 0.06, 8, black, 0, 0, 0.8);
      seeker.rotation.x = Math.PI / 2;
      m.add(body, warhead, seeker);
      for (let f = 0; f < 4; f++) {
        const fin = box(0.02, 0.16, 0.16, metal, 0, 0, -0.5);
        fin.rotation.z = (f / 4) * TAU;
        m.add(fin);
      }
      root.add(m);
      missileRacks[side].push({ mesh: m, local: new THREE.Vector3(outerX, -0.5, mz + 0.9) });
    }
  }

  // ------------------------------------------------------------- chin gun
  // Traversing turret: a yoke that yaws, with the gun elevating inside it.
  const turret = new THREE.Group();
  turret.position.set(0, -0.62, 1.55);
  const yoke = box(0.46, 0.24, 0.5, metal, 0, 0, 0);
  turret.add(yoke, edges(yoke, 0x0a0d10, 0.4));
  for (const side of [-1, 1]) {
    const cheek = box(0.08, 0.3, 0.42, hullDark, side * 0.24, -0.1, 0.02);
    turret.add(cheek);
  }
  const turretBarrel = new THREE.Group();
  turretBarrel.position.set(0, -0.12, 0.1);
  const receiver = box(0.3, 0.26, 0.62, metal, 0, 0, 0.12);
  turretBarrel.add(receiver, edges(receiver, 0x0a0d10, 0.35));
  const gunBody = cyl(0.1, 0.11, 0.5, 10, metal, 0, 0, 0.52);
  gunBody.rotation.x = Math.PI / 2;
  turretBarrel.add(gunBody);
  const barrel = cyl(0.045, 0.05, 1.15, 8, black, 0, 0, 1.25);
  barrel.rotation.x = Math.PI / 2;
  turretBarrel.add(barrel);
  const muzzleBrake = cyl(0.07, 0.07, 0.14, 8, metal, 0, 0, 1.85);
  muzzleBrake.rotation.x = Math.PI / 2;
  turretBarrel.add(muzzleBrake);
  turret.add(turretBarrel);
  root.add(turret);
  const muzzle = new THREE.Vector3(0, -0.74, 3.55);

  // -------------------------------------------------------------- tail boom
  const boom = loft([
    [-2.6, 0.3, 0.52, -0.04], [-3.4, 0.25, 0.5, 0.0], [-4.4, 0.2, 0.44, 0.04],
    [-5.4, 0.15, 0.4, 0.08], [-6.2, 0.1, 0.36, 0.1],
  ], skin, { seg: 12, n: 2.4 });
  root.add(boom);
  for (const z of [-3.2, -4.1, -5.0]) {
    const t = (-z - 2.6) / 3.6;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3 - t * 0.16, 0.012, 4, 14), black);
    ring.position.set(0, 0.24 - t * 0.04, z); root.add(ring);
  }
  // vertical fin, with a hard leading edge
  const fin = sideSlab([
    [-6.4, 0.2], [-6.55, 1.55], [-6.9, 1.6], [-6.95, 0.2],
  ], 0.14, hull);
  root.add(fin, edges(fin));
  // stabilator
  const stab = box(2.5, 0.09, 0.6, hull, 0, 0.36, -5.75);
  root.add(stab, edges(stab, 0x0a0d10, 0.4));

  // tail rotor on its own node, blades pitched
  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.24, 1.16, -6.72);
  const trHub = cyl(0.1, 0.1, 0.16, 10, metal);
  trHub.rotation.z = Math.PI / 2;
  tailRotor.add(trHub);
  for (let i = 0; i < 4; i++) {
    const holder = new THREE.Group();
    holder.rotation.x = (i / 4) * TAU;
    const blade = box(0.035, 1.32, 0.11, black, 0, 0.68, 0);
    blade.rotation.y = 0.22;    // blade pitch
    holder.add(blade);
    tailRotor.add(holder);
  }
  root.add(tailRotor);

  // ----------------------------------------------------------- main rotor
  const rotor = new THREE.Group();
  rotor.position.set(0, 1.36, -0.1);
  const mastCollar = cyl(0.17, 0.2, 0.5, 12, metal, 0, -0.2, 0);
  rotor.add(mastCollar);
  const hub = cyl(0.31, 0.34, 0.24, 14, metal, 0, 0.08, 0);
  rotor.add(hub, edges(hub, 0x0a0d10, 0.4));
  // swashplate stack under the hub: the part that makes a rotor head read
  const swashLower = cyl(0.26, 0.26, 0.045, 16, hullDark, 0, -0.08, 0);
  const swashUpper = cyl(0.25, 0.25, 0.05, 16, metal, 0, -0.02, 0);
  rotor.add(swashLower, swashUpper);
  const hubCapTop = cyl(0.1, 0.13, 0.1, 10, hullDark, 0, 0.24, 0);
  rotor.add(hubCapTop);
  for (let i = 0; i < 4; i++) {
    const holder = new THREE.Group();
    holder.rotation.y = (i / 4) * TAU;
    // blade cuff: a wide yoke at the hub with a tapered grip out to the blade
    const cuff = box(0.2, 0.15, 0.2, metal, 0, 0.08, 0.36);
    const grip = box(0.13, 0.1, 0.34, hullDark, 0, 0.08, 0.56);
    const boltA = cyl(0.035, 0.035, 0.24, 8, metal, 0, 0.08, 0.42);
    boltA.rotation.z = Math.PI / 2;
    // pitch link from the swashplate up to the cuff
    const link = cyl(0.018, 0.018, 0.3, 6, metal, 0, -0.02, 0.28);
    link.rotation.x = -0.18;
    holder.add(cuff, grip, boltA, link);
    const blade = box(0.3, 0.06, 3.7, black, 0, 0.06, 2.3);
    blade.rotation.z = 0.16;      // blade pitch, visible in the hub close-up
    holder.add(blade);
    const tipCap = box(0.3, 0.07, 0.22, std(0x3a4148, 0.6, 0.5), 0, 0.06, 4.2);
    holder.add(tipCap);
    rotor.add(holder);
  }
  // scissor link, a small detail that reads at close range
  const scissor = box(0.05, 0.3, 0.05, metal, 0.12, -0.06, 0.16);
  rotor.add(scissor);
  root.add(rotor);

  // rotor disc, filled in by heli.js with its blur texture
  const rotorDisc = new THREE.Group();
  rotorDisc.position.set(0, 1.46, -0.1);
  root.add(rotorDisc);

  // ------------------------------------------------------------ landing gear
  for (const side of [-1, 1]) {
    const strut = cyl(0.05, 0.05, 0.72, 8, metal, side * 0.66, -0.85, 0.55);
    strut.rotation.z = side * 0.14;
    root.add(strut);
    const wheel = cyl(0.26, 0.26, 0.14, 12, black, side * 0.74, -1.16, 0.55);
    wheel.rotation.z = Math.PI / 2;
    root.add(wheel);
    const hubCap = cyl(0.1, 0.1, 0.16, 8, metal, side * 0.74, -1.16, 0.55);
    hubCap.rotation.z = Math.PI / 2;
    root.add(hubCap);
  }
  const tailStrut = cyl(0.045, 0.045, 0.42, 8, metal, 0, -0.28, -5.35);
  root.add(tailStrut);
  const tailWheel = cyl(0.14, 0.14, 0.1, 10, black, 0, -0.5, -5.35);
  tailWheel.rotation.z = Math.PI / 2;
  root.add(tailWheel);

  // --------------------------------------------------------- small greebles
  // pitot, antennas, chaff dispenser: cheap, and they break the outline up
  const pitot = cyl(0.02, 0.02, 0.5, 6, metal, 0.32, 0.1, 3.5);
  pitot.rotation.x = Math.PI / 2;
  root.add(pitot);
  const antenna = box(0.03, 0.34, 0.16, metal, 0, -0.62, -2.6);
  root.add(antenna);
  for (const side of [-1, 1]) {
    const chaff = box(0.18, 0.16, 0.3, hullDark, side * 0.5, -0.4, -1.9);
    root.add(chaff);
  }

  // exhaust glow, kept as its own mesh so heli.js can drive its opacity
  const exhaustGlow = new THREE.Mesh(
    new THREE.CircleGeometry(0.2, 12),
    new THREE.MeshBasicMaterial({
      color: 0xff6a2a, transparent: true, opacity: 0.55, toneMapped: false,
      blending: THREE.AdditiveBlending, depthWrite: false,
    })
  );
  exhaustGlow.position.set(0, 0.9, -1.86);
  exhaustGlow.rotation.y = Math.PI;
  root.add(exhaustGlow);

  // Firing order alternates left and right. The racks are returned reversed so
  // "rack[i] is loaded while i < roundsLeft" and the last index fires first.
  const interleave = (r) => {
    const out = [];
    const n = Math.max(r[1].length, r[-1].length);
    for (let i = 0; i < n; i++) { if (r[-1][i]) out.push(r[-1][i]); if (r[1][i]) out.push(r[1][i]); }
    return out.reverse();
  };
  const rocketRounds = interleave(rocketRacks);
  const missileRounds = interleave(missileRacks);
  const aamRounds = interleave(aamRacks);

  // one draw for the whole static airframe; rotors, turret, glow and the
  // loaded rounds stay separate because they move or toggle
  for (const r of [...rocketRounds, ...missileRounds, ...aamRounds]) mergeVC(r.mesh);
  mergeVC(rotor); mergeVC(tailRotor);
  mergeVC(turret, { keep: [turretBarrel] }); mergeVC(turretBarrel);
  const keepRounds = [...rocketRounds, ...missileRounds, ...aamRounds].map((r) => r.mesh);
  mergeVC(root, { keep: [rotor, tailRotor, turret, rotorDisc, exhaustGlow, ...keepRounds], rough: 0.55, metal: 0.25 });

  return { root, rotor, rotorDisc, tailRotor, turret, turretBarrel, exhaustGlow, muzzle, hardpoints, rocketRounds, missileRounds, aamRounds };
}
