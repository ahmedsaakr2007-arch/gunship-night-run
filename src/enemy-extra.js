// Extra enemy kinds. Merged into the shared ENEMY table at import time so
// config.js (owned by the scoring layer) stays untouched. All entries are
// additive and non-primary: they do not change the mission's primary count.
import { ENEMY } from './config.js';

Object.assign(ENEMY, {
  jet: {
    name: 'Interceptor', hp: 120, radius: 6.5, points: 140, primary: false, color: '#ff5a3b',
    range: 520, burst: 6, burstGap: 0.08, cooldown: 2.6, damage: 2.6, accuracy: 0.28,
    speed: 62, orbitRadius: 230, altitude: 105,
  },
  soldier: {
    name: 'Infantry', hp: 14, radius: 1.7, points: 10, primary: false, color: '#ffb02e',
    range: 230, burst: 3, burstGap: 0.11, cooldown: 2.2, damage: 0.5, accuracy: 0.14,
  },
});
