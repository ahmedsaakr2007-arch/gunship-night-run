// Gunship Night Run - tuning constants.
// Every gameplay number lives here so the scoring/packaging team can retune
// without touching systems code. Units: metres, seconds, degrees.

export const WORLD = {
  size: 1500,          // play area is size x size, centred on origin
  coastZ: -260,        // water is z < coastZ, land is z > coastZ
  groundY: 0,
  fogDensity: 0.0016,
  boundsWarn: 60,      // metres from the edge where the AO warning shows
};

export const HELI = {
  start: { x: 0, y: 95, z: 470 },
  startHeading: 180,        // degrees, 180 = facing -Z (toward the sea/port)
  cruiseSpeed: 26,
  minSpeed: 12,
  maxSpeed: 44,
  accel: 9,
  maxYawRate: 62,           // deg/s at full stick
  yawAccel: 240,            // deg/s^2
  maxClimb: 20,             // m/s
  climbAccel: 55,
  minAltitude: 6,
  maxAltitude: 250,
  bankAngle: 26,            // visual roll at full stick
  pitchAngle: 9,
  hull: 100,
  fuel: 100,
  fuelBurn: 0.30,           // % per second
  assistLevelRate: 55,      // deg/s of auto-level roll recovery
};

export const CAMERA = {
  fovPortrait: 64,
  fovLandscape: 58,
  distance: 19,
  height: 7.2,
  lookAhead: 26,
  lookUp: 2.5,
  lag: 7.5,                 // position smoothing
  orbitRadius: 150,
  orbitHeight: 55,
  shakeDecay: 5.5,
};

export const GUN = {
  damage: 7,
  rate: 11,                 // rounds per second
  heatPerShot: 5.2,
  coolRate: 22,             // heat units per second
  overheatLock: 100,
  resumeHeat: 45,
  spread: 0.010,            // radians of cone
  range: 700,
  muzzleSpeed: 900,
  ammo: 1400,
};

export const ROCKETS = {
  count: 14,
  salvo: 2,
  interval: 0.16,           // seconds between rockets in a salvo
  cooldown: 0.9,
  speed: 190,
  damage: 65,
  splash: 11,
  splashDamage: 34,
  gravity: 9,
};

export const MISSILES = {
  count: 4,
  laseTime: 2.0,            // seconds of held lock before launch is allowed
  speed: 260,
  turnRate: 3.2,            // rad/s
  damage: 220,
  splash: 14,
  cooldown: 2.2,
};

export const FLARES = {
  count: 8,
  cooldown: 0.8,
  duration: 2.6,
  radius: 70,
};

export const AIM = {
  softLockAngle: 0.115,     // radians from the aim ray that counts as "on target"
  snap: 0.55,               // how much the reticle snaps toward a lock
  radiusPx: 0.42,           // aim offset clamp, fraction of viewport height
};

export const ENEMY = {
  aaa: {
    name: 'AA gun', hp: 90, radius: 4.5, points: 150, primary: true, color: '#ff3b30',
    range: 620, burst: 5, burstGap: 0.12, cooldown: 1.9, damage: 3.4, accuracy: 0.36,
  },
  apc: {
    name: 'Armoured vehicle', hp: 160, radius: 4.2, points: 120, primary: true, color: '#ff7a3b',
    range: 340, burst: 4, burstGap: 0.1, cooldown: 1.5, damage: 2.2, accuracy: 0.3, speed: 5.5,
  },
  mg: {
    name: 'Rooftop MG', hp: 70, radius: 3.6, points: 80, primary: true, color: '#ff3b30',
    range: 300, burst: 6, burstGap: 0.09, cooldown: 1.7, damage: 1.6, accuracy: 0.24,
  },
  drone: {
    name: 'Suicide drone', hp: 45, radius: 3.2, points: 100, primary: false, color: '#ff2d6f',
    speed: 34, damage: 26, trigger: 14,
  },
  tank: {
    name: 'Fuel tank', hp: 120, radius: 8, points: 60, blast: 46, blastRadius: 26, primary: false, color: '#c98a2a',
  },
};

export const MISSION = {
  id: 'port-strike',
  title: 'Port Strike',
  subtitle: 'Disable the supply line before it reaches the harbour',
  brief: [
    'Two AA sites and two armoured columns are holding the north quay.',
    'Rooftop guns cover the warehouses. Drones launch once you are spotted.',
    'Flatten the six marked targets, then bring the aircraft home.',
  ],
  timeLimit: 300,           // seconds before the sortie is scrubbed
};

export const QUALITY = {
  dprCap: 2,
  shadowMap: false,
  particles: 900,
};
