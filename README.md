# Rotor Sun

A helicopter gunship game that runs in the browser. Three rounds over a desert airbase, flown from the pad, with damage on what you hit and in-game money only.

Play: https://ahmedsaakr2007-arch.github.io/gunship-night-run/ — the landing page is in `landing/`, the game itself is `index.html`.

## What it is

- Three rounds against a three-minute clock each: clear the air defences, then the armour, then the installation.
- Two aircraft, each with its own speed, turn rate and hull: an Apache and a Mi-24 Hind.
- Rounds pay out, the shop spends it on upgrades, and nothing here takes a card.
- A five-step tutorial over the live mission, in English and Arabic.
- Touch on a phone or tablet, keyboard and mouse on a desktop, portrait or landscape.

## Controls

Touch: the left circle flies (push, twist, climb), dragging anywhere else swings the camera, and the right cluster has GUN, RKT, MSL, AAM and FLR, with ORBIT / ASSIST / THERM for the camera modes.

Keyboard and mouse: W / S throttle, A / D turn, arrow keys climb and descend, the mouse aims, Space fires, 1 / 2 / 3 are rockets, missiles and air to air, R / E / G or F fire those three, T / H / Q are thermal, assist and orbit, ESC pauses.

## Files

- `index.html` and `assets/` the built game
- `landing/` the landing page and its four frames
- `models/` the two aircraft models, `textures/` the ground textures
- `review/` an earlier build of the same game, kept as it was

## Running it locally

It is a static build, so serve the folder and open it:

    python3 -m http.server

## Credits and licences

Apache: "Attack Chopper" by Cheese Animal Productions, licensed CC BY 4.0, via OpenGameArt. Mi-24: "Mil Mi-24D" by mgg8 / KitBash SF Operations, dedicated to the public domain under CC0 1.0. Textures: ambientCG, CC0. Scene, effects, sound and interface: made for this project. Built with three.js.

The code and the page are MIT, in [LICENSE](LICENSE). The models and the textures stay under their own licences, named above.
