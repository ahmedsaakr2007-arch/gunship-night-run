// Scoring seam.
// Gameplay scoring is owned by another team. This module is the contract they
// plug into; nothing else in the game computes points.
//
// Contract (see README-SCORING.md):
//   sink.reset(missionMeta)
//   sink.onEvent(event)        // see EVENTS below
//   sink.finish(result) -> summary object shown on the debrief screen
//
// Swap it at runtime:  window.GUNSHIP.setScoreSink(mySink)
//
// EVENTS emitted by the sim:
//   { type:'missionStart', mission }
//   { type:'shotFired', weapon:'gun'|'rocket'|'missile', rounds }
//   { type:'shotHit', weapon, target, damage, killed }
//   { type:'targetDestroyed', target, targetType, points, weapon, position }
//   { type:'playerDamaged', amount, source, hull }
//   { type:'playerDestroyed' }
//   { type:'flareUsed', remaining }
//   { type:'missionEnd', outcome:'complete'|'failed'|'timeout', time }

export const EVENTS = [
  'missionStart', 'shotFired', 'shotHit', 'targetDestroyed',
  'playerDamaged', 'playerDestroyed', 'flareUsed', 'missionEnd',
];

// Default local sink: enough to run the debrief on its own.
// Replace wholesale when the real scoring system lands.
export class LocalScoreSink {
  constructor() { this.reset(null); }

  reset(mission) {
    this.mission = mission || null;
    this.kills = 0;
    this.points = 0;
    this.shotsFired = 0;
    this.shotsHit = 0;
    this.damageTaken = 0;
    this.flaresUsed = 0;
    this.startedAt = performance.now();
    this.log = [];
  }

  onEvent(e) {
    switch (e.type) {
      case 'shotFired':
        this.shotsFired += e.rounds || 1;
        break;
      case 'shotHit':
        this.shotsHit += 1;
        break;
      case 'targetDestroyed':
        this.kills += 1;
        this.points += e.points || 0;
        break;
      case 'playerDamaged':
        this.damageTaken += e.amount || 0;
        break;
      case 'flareUsed':
        this.flaresUsed += 1;
        break;
      default:
        break;
    }
    this.log.push(e);
    if (this.log.length > 400) this.log.shift();
  }

  finish(result) {
    const acc = this.shotsFired ? this.shotsHit / this.shotsFired : 0;
    const hull = result && typeof result.hull === 'number' ? result.hull : 0;
    return {
      points: Math.round(this.points),
      kills: this.kills,
      accuracy: acc,
      time: result ? result.time : 0,
      hull,
      damageTaken: Math.round(this.damageTaken),
      stars: starRating(acc, hull, result ? result.time : 0),
    };
  }
}

function starRating(accuracy, hull, time) {
  let stars = 1;
  if (accuracy >= 0.2) stars += 1;
  if (hull >= 55) stars += 1;
  if (time > 0 && time < 190) stars += 1;
  return Math.min(4, stars);
}
