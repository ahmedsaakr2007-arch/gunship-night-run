# HUD field contract

Every number the HUD shows is read from live simulation state each frame. There
are no decorative or scripted values. This file is the interface between the
simulation (which writes fields) and the HUD (which only reads and renders).

Rules for everyone touching this:

- **Additive only.** Do not rename or repurpose a field below. Add a new field
  and a new row here instead. The other three games are built against this file.
- **The HUD never writes simulation state.** It reads, formats and draws.
- **Units are part of the contract.** A field changing units is a rename.
- Values are read at the moment of drawing, so a writer may update them at any
  rate; the HUD samples once per frame and formats text at 10 Hz.

Legend for writer: the module that assigns the field. Owner: the module that
owns its meaning and may change it.

## Mission state (owner: `src/game.js`, writer: `Game`)

`kills` and `primariesDestroyed` are written in exactly one place: the
`ctx.emit` handler when a `targetDestroyed` event arrives. Direct fire, splash
and ram all emit that event, so every destruction is counted once and only once.
`weapons.onHitFeedback` no longer counts anything; it only plays the explosion
and flashes the HUD.

| Field | Type | Units | Meaning | Shown as |
| --- | --- | --- | --- | --- |
| `game.state` | string | - | `title`, `playing`, `paused`, `complete`, `failed`, `timeout` | not drawn; `game.js` uses it to gate updates |
| `game.missionTime` | number | seconds, float | time since the sortie started, frozen while paused | `M:SS` top-left |
| `game.kills` | integer | count | every destroyed target, primaries and non-primaries, including splash and ram kills | `DESTROYED` count, top-right and debrief |
| `game.primaryTotal` | integer | count | targets whose `ENEMY[type].primary === true`, fixed at mission build | denominator, top-right |
| `game.primariesDestroyed` | integer | count | primary targets destroyed this run; drives mission completion | `PRIMARY` fraction numerator, top-right and debrief |
| `game.gunshipMode` | boolean | - | gunship orbit camera active | `GUNSHIP ORBIT` mode chip |
| `game.heli.assist` | boolean | - | flight assist on | `FLIGHT ASSIST` mode chip |
| `game.missileWarning` | number | seconds remaining | drone inbound warning timer | `DRONE INBOUND` warning |
| `game.lockedTarget` | Target or null | - | current soft-lock, only if `alive` | reticle lock ring, target bar highlight |
| `game.objectiveText()` | function returns string | - | one line of current objective text | objective line, bottom |
| `game.heli.state.x`, `.z` | number | world metres | aircraft position | minimap aircraft dot |
| `target.group.position.x`, `.z` | number | world metres | live target position | minimap target dots |
| `WORLD.size` | number | world metres | side length of the playable square | minimap scale |
| `WORLD.coastZ` | number | world metres | z of the coastline | minimap land/sea split |
| `ENEMY[type].color` | string | CSS colour | per-type minimap colour; a type without one falls back to red | minimap target dot colour |
| `game.input.reticlePx()` | function returns `{x, y}` | CSS pixels | aim point in viewport space | reticle position |

## Flight state (owner: `src/heli.js`, writer: `Helicopter`)

| Field | Type | Units | Meaning | Shown as |
| --- | --- | --- | --- | --- |
| `heli.state.hull` | number | hit points | current hull, max is `HELI.hull` | hull bar + `%` |
| `heli.state.fuel` | number | fuel units | current fuel, max is `HELI.fuel` | fuel bar + `%` |
| `heli.state.y` | number | metres | altitude above sea level | `ALT` readout, rounded to metres |
| `heli.state.speed` | number | metres per second | forward speed; HUD multiplies by 3.6 | `SPD` readout, km/h |
| `heli.state.heading` | number | radians | 0 to 2 pi; HUD converts to degrees 000-359 | `HDG` readout |
| `heli.state.outsideAO` | boolean | - | aircraft left the playable area | `LEAVING AO` warning |

## Weapons state (owner: `src/weapons.js`, writer: `Weapons`)

| Field | Type | Units | Meaning | Shown as |
| --- | --- | --- | --- | --- |
| `weapons.gunHeat` | number | heat units, 0 to `GUN.overheatLock` | chin gun heat | heat bar + `%`, or `OVERHEAT` |
| `weapons.overheated` | boolean | - | gun locked out until it cools | `OVERHEAT` text and `GUN OVERHEAT` warning |
| `weapons.ammo` | integer | rounds | 30 mm rounds remaining | `30MM` |
| `weapons.rockets` | integer | rockets | unguided rockets remaining | `RKT` |
| `weapons.missiles` | integer | missiles | guided missiles remaining | `MSL` |
| `weapons.flares` | integer | flares | countermeasures remaining | `FLR` |
| `weapons.laseProgress` | number | 0 to 1 | laser lock progress on the locked target | reticle lase ring |

## Targets (owner: `src/targets.js`, writer: `Target` instances, built from `ENEMY`)

| Field | Type | Units | Meaning | Shown as |
| --- | --- | --- | --- | --- |
| `target.alive` | boolean | - | false once destroyed; dead targets never draw | target bar visibility |
| `target.hp` | number | hit points | current health | target bar fill `hp / maxHp` |
| `target.maxHp` | number | hit points | health at spawn | target bar fill denominator |
| `target.type` | string | - | key into `ENEMY` | primary classification lookup |
| `target.cfg.name` | string | - | display name from `ENEMY[type].name` | target bar label, uppercased |
| `target.lockPoint(out)` | function returns Vector3 | world metres | the point the reticle locks to | reticle snap, target bar anchor |

## Input state (owner: `src/input.js`, writer: `Input`)

| Field | Type | Units | Meaning | Shown as |
| --- | --- | --- | --- | --- |
| `input.stick.active` | boolean | - | touch stick currently held | stick opacity |
| `input.stick.ox`, `input.stick.oy` | number | CSS pixels | stick origin where the thumb landed | stick base position |
| `input.stick.x`, `input.stick.y` | number | CSS pixels | current thumb position, clamped to 64 px | stick knob position |

## Primary target classification

`ENEMY[type].primary` is the only source of truth. It is explicit on every type
in `src/config.js`, and both `game.primaryTotal` and the HUD denominator derive
from it, so adding an enemy type cannot silently change the count. A mission
with zero primaries never auto-completes: the completion check requires
`primaryTotal > 0`.

## Debrief readouts

Two separate rows, never one fraction:

| Row | Source | Format |
| --- | --- | --- |
| `PRIMARY` | `primariesDestroyed / primaryTotal` | fraction, numerator clamped to the denominator |
| `DESTROYED` | `kills` | plain count, includes splash and ram kills, may exceed the primary total |

No fraction anywhere on screen may show a numerator larger than its
denominator. A total that can exceed its objective is a count, not a fraction.

## Lifecycle

Pause reasons are a set (`src/platform.js`): `wrapper`, `visibility`, `manual`.
The sim pauses when the set becomes non-empty and resumes only when it is empty,
so a wrapper resume can never lift a visibility or manual pause. Duplicate
signals are no-ops. `window` events `gunship:pause` and `gunship:resume`
(`CustomEvent`, empty detail) feed the `wrapper` reason.
