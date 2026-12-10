# Gunship Night Run - vertical slice

Three.js / WebGL, portrait and landscape, touch and keyboard+mouse.
Everything is procedural: geometry, window and street textures, VFX, audio.
No CDN, no remote fonts, no analytics, no third-party assets.

## Build

    npm install
    npm run build          # -> dist/  (base './', works from a subfolder or a WebView)
    npm run dev            # local dev server
    node test/serve.mjs . 8123   # serve the repo; open /dist/

`npm run build` is the one command. `node build-standalone.mjs` also produces
`gunship-night-run.html`, a single self-contained file.

## Deploy (free static host)

Cloudflare Pages, same account as the company site:

    npx wrangler pages deploy dist --project-name gunship-night-run

Needs a `CLOUDFLARE_API_TOKEN` with Pages:Edit (dashboard -> My Profile ->
API Tokens), plus `CLOUDFLARE_ACCOUNT_ID`. Output: https://gunship-night-run.pages.dev
Works as-is on Netlify/Vercel/GitHub Pages too, because every path is relative.

## Android wrapper

The built `dist/` is a plain static site, so Capacitor can own it directly:

    npx cap add android
    # capacitor.config.ts -> webDir: 'dist'
    npx cap sync android && npx cap open android

`src/platform.js` is the seam: `Platform.isNative()`, pause/resume events
(visibilitychange and the native lifecycle), `Platform.dpr(cap)` and vibration.
No orientation lock is required; the layout adapts (see below).

## Scoring seam

`src/score.js` owns the contract, nothing else computes points:

    window.GUNSHIP.api.setScoreSink(sink)
    sink.reset(mission) | sink.onEvent(event) | sink.finish(result) -> summary

Events: missionStart, shotFired, shotHit, targetDestroyed, playerDamaged,
playerDestroyed, flareUsed, missionEnd. `LocalScoreSink` is a placeholder that
only exists so the debrief screen has numbers.

## HUD scaling rule

HUD is designed against a 390x844 box (844x390 in landscape). On every resize:

    s = clamp(min(vw / designW, vh / designH), 0.78, 1.30)

is written to `--s`; the HUD font-size carries it and every other HUD size is in
em, so the whole overlay scales as one piece. Elements anchor to the safe-area
insets (`env(safe-area-inset-*)`), never to fixed pixel boxes, so nothing crops
on a narrow or notched phone. The canvas always fills the viewport; only the
camera FOV adapts to the aspect.

## WebGL context loss

`game.js` listens for `webglcontextlost` (preventDefault, sim freezes) and
`webglcontextrestored` (re-uploads textures, resizes, redraws one frame). All
gameplay state is plain JS in `Game`/`Helicopter`, so score, health, fuel,
ammo and the target list survive. Verified with WEBGL_lose_context on desktop
Chrome: `test/context-loss.mjs`.

## Tests

    node test/run.mjs            # 25 gameplay/HUD/console checks (needs server on 8123)
    node test/context-loss.mjs   # forced context loss and recovery
    node test/capture.mjs 390 844 2 captures

Note: the CI box has no GPU, so frame timings there come from SwiftShader
software rasterisation and are not a phone measurement. The render budget is
23-80 draw calls and 15-18k triangles per frame, with adaptive pixel ratio.
