// Procedural audio: rotor, gun, explosions, lock tone. No sample files, all
// synthesised with WebAudio so the build stays asset free.

export class Audio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.ready = false;
    this.lastGun = 0;
    this.lastEnemy = 0;
  }

  init() {
    if (this.ready) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
    } catch (_) {
      return;
    }
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.32;
    this.master.connect(this.ctx.destination);
    this.noiseBuf = this.makeNoise(2);
    this.startRotor();
    this.ready = true;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  makeNoise(seconds) {
    const len = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  startRotor() {
    const c = this.ctx;
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 120;
    bp.Q.value = 0.7;
    const gain = c.createGain();
    gain.gain.value = 0.12;
    // rotor thump
    const lfo = c.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 13;
    const lfoGain = c.createGain();
    lfoGain.gain.value = 0.09;
    lfo.connect(lfoGain).connect(gain.gain);
    src.connect(bp).connect(gain).connect(this.master);
    src.start();
    lfo.start();
    this.rotorGain = gain;
    this.rotorFilter = bp;

    // turbine whine
    const osc = c.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 92;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 520;
    const og = c.createGain();
    og.gain.value = 0.05;
    osc.connect(lp).connect(og).connect(this.master);
    osc.start();
    this.turbine = osc;
  }

  setFlight(speed, climb) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.rotorFilter.frequency.setTargetAtTime(110 + speed * 2.2, t, 0.2);
    this.turbine.frequency.setTargetAtTime(86 + speed * 1.6 + climb * 8, t, 0.3);
  }

  noiseBurst(dur, freq, q, gain, type = 'bandpass', sweepTo) {
    if (!this.ready || this.muted) return;
    const c = this.ctx;
    const now = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = 1 + Math.random() * 0.3;
    const f = c.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, now);
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, now + dur);
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(gain, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  gun() {
    if (!this.ready || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.lastGun < 0.045) return;
    this.lastGun = now;
    this.noiseBurst(0.07, 1400, 1.2, 0.35);
    const c = this.ctx;
    const osc = c.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.06);
    const g = c.createGain();
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(g).connect(this.master);
    osc.start(now); osc.stop(now + 0.09);
  }

  enemyShot(dist) {
    if (!this.ready || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.lastEnemy < 0.06) return;
    this.lastEnemy = now;
    const v = Math.max(0.04, 0.28 - dist / 2400);
    this.noiseBurst(0.09, 700, 2, v);
  }

  explosion(scale = 1) {
    if (!this.ready || this.muted) return;
    this.noiseBurst(0.55 * scale + 0.2, 220, 0.8, 0.45 * scale, 'lowpass', 60);
    const c = this.ctx;
    const now = c.currentTime;
    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.5);
    const g = c.createGain();
    g.gain.setValueAtTime(0.4 * scale, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    osc.connect(g).connect(this.master);
    osc.start(now); osc.stop(now + 0.62);
  }

  rocket() {
    this.noiseBurst(0.4, 900, 0.6, 0.28, 'bandpass', 220);
  }

  missile() {
    this.noiseBurst(0.6, 1200, 0.5, 0.22, 'bandpass', 300);
  }

  flare() {
    this.noiseBurst(0.5, 2600, 0.4, 0.2, 'highpass', 600);
  }

  beep(freq = 880, dur = 0.07, vol = 0.12) {
    if (!this.ready || this.muted) return;
    const c = this.ctx;
    const now = c.currentTime;
    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g).connect(this.master);
    osc.start(now); osc.stop(now + dur + 0.02);
  }

  overheat() { this.beep(240, 0.18, 0.18); }
  lock() { this.beep(1320, 0.05, 0.08); }
  warn() { this.beep(180, 0.25, 0.16); }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.32;
  }
}
