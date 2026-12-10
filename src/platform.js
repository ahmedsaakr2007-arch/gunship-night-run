// Platform seam.
// The web build runs as a plain page; the Android build wraps the same files in
// a Capacitor WebView. Everything here is about surviving that shell: no
// network calls, no absolute paths, and a pause/resume signal the shell can
// drive from the native lifecycle.

const listeners = { pause: [], resume: [] };

export const Platform = {
  isNative() {
    return Boolean(
      (typeof window !== 'undefined' && (window.Capacitor || window.cordova)) ||
      (typeof navigator !== 'undefined' && /wv\)/.test(navigator.userAgent || ''))
    );
  },

  on(event, fn) {
    if (!listeners[event]) return () => {};
    listeners[event].push(fn);
    return () => {
      const i = listeners[event].indexOf(fn);
      if (i >= 0) listeners[event].splice(i, 1);
    };
  },

  emit(event) {
    (listeners[event] || []).forEach((fn) => fn());
  },

  // Called by the native shell (or the browser on tab hide).
  pause() { Platform.emit('pause'); },
  resume() { Platform.emit('resume'); },

  // Device pixel ratio for the renderer, capped for thermals.
  dpr(cap) {
    const raw = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
    return Math.min(raw, cap || 2);
  },

  vibrate(ms) {
    try {
      if (navigator.vibrate && Platform.isNative()) navigator.vibrate(ms);
    } catch (_) { /* ignore */ }
  },
};

// ---- pause reasons -------------------------------------------------------
// A run is paused while at least one reason is held. Wrapper, visibility and a
// manual pause are separate entries, so clearing one can never resume a run
// that is still held for another. Adding a reason twice is a no-op, which makes
// duplicate wrapper signals harmless.
const pauseReasons = new Set();

Platform.pauseWith = (reason) => {
  if (pauseReasons.has(reason)) return;
  pauseReasons.add(reason);
  if (pauseReasons.size === 1) Platform.emit('pause');
};
Platform.resumeWith = (reason) => {
  if (!pauseReasons.delete(reason)) return;
  if (pauseReasons.size === 0) Platform.emit('resume');
};
// Any path that actually resumes the game drops a stale manual reason, so a
// leftover entry can never strand the player after a real visibility pause.
Platform.clearReason = (reason) => { pauseReasons.delete(reason); };
Platform.pauseReasons = () => Array.from(pauseReasons);
Platform.isHeld = () => pauseReasons.size > 0;

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) Platform.pauseWith('visibility');
    else Platform.resumeWith('visibility');
  });
}

if (typeof window !== 'undefined') {
  // wrapper contract: CustomEvent, empty detail, fires only on transitions.
  // Listeners are idempotent anyway, so a duplicate or a replay cannot double-pause.
  window.addEventListener('gunship:pause', () => Platform.pauseWith('wrapper'));
  window.addEventListener('gunship:resume', () => Platform.resumeWith('wrapper'));
}
