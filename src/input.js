// Input: left thumb = flight (yaw + climb), right thumb = aim, right buttons =
// weapons. Mouse + keyboard mirror the same state so the slice is testable on
// a desktop without changing the game code.

export class Input {
  constructor(container) {
    this.container = container;
    this.state = {
      yaw: 0, climb: 0,
      aim: { x: 0, y: 0 },      // pixels from screen centre
      fire: false,
    };
    this.pressed = new Set();
    this.held = new Set();
    this.stick = { active: false, id: null, ox: 0, oy: 0, x: 0, y: 0 };
    this.aimTouch = { active: false, id: null, lastX: 0, lastY: 0 };
    this.mouse = { x: 0, y: 0, active: false };
    this.keys = new Set();
    this.enabled = false;
    this.aimLimit = 0.42;
    this.bind();
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) {
      this.state.yaw = 0; this.state.climb = 0; this.state.fire = false;
      this.stick.active = false;
      this.aimTouch.active = false;
      this.held.clear();
    }
  }

  consume(action) {
    if (this.pressed.has(action)) { this.pressed.delete(action); return true; }
    return false;
  }

  bind() {
    const el = this.container;
    const half = () => window.innerWidth * 0.5;

    el.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      if (e.target.closest('[data-action]')) return;
      // a mouse drives the reticle directly and the keyboard flies; the virtual
      // stick is touch only
      if (e.pointerType === 'mouse') {
        const r0 = el.getBoundingClientRect();
        this.state.aim.x = e.clientX - r0.left - r0.width / 2;
        this.state.aim.y = e.clientY - r0.top - r0.height / 2;
        return;
      }
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < half()) {
        if (this.stick.active) return;
        this.stick.active = true;
        this.stick.id = e.pointerId;
        this.stick.ox = x; this.stick.oy = y;
        this.stick.x = x; this.stick.y = y;
        el.setPointerCapture?.(e.pointerId);
      } else {
        if (this.aimTouch.active) return;
        this.aimTouch.active = true;
        this.aimTouch.id = e.pointerId;
        this.aimTouch.lastX = e.clientX;
        this.aimTouch.lastY = e.clientY;
      }
    });

    el.addEventListener('pointermove', (e) => {
      if (!this.enabled) return;
      if (this.stick.active && e.pointerId === this.stick.id) {
        const r = el.getBoundingClientRect();
        this.stick.x = e.clientX - r.left;
        this.stick.y = e.clientY - r.top;
      } else if (this.aimTouch.active && e.pointerId === this.aimTouch.id) {
        const dx = e.clientX - this.aimTouch.lastX;
        const dy = e.clientY - this.aimTouch.lastY;
        this.aimTouch.lastX = e.clientX;
        this.aimTouch.lastY = e.clientY;
        const sens = 1.35;
        this.state.aim.x += dx * sens;
        this.state.aim.y += dy * sens;
      } else if (e.pointerType === 'mouse') {
        const r = el.getBoundingClientRect();
        this.mouse.x = e.clientX - r.left;
        this.mouse.y = e.clientY - r.top;
        this.mouse.active = true;
        if (e.buttons === 0) {
          // mouse steering: absolute offset from centre, no drag needed
          this.state.aim.x = this.mouse.x - r.width / 2;
          this.state.aim.y = this.mouse.y - r.height / 2;
        }
      }
    });

    const end = (e) => {
      if (e.pointerId === this.stick.id) {
        this.stick.active = false;
        this.stick.id = null;
      }
      if (e.pointerId === this.aimTouch.id) {
        this.aimTouch.active = false;
        this.aimTouch.id = null;
      }
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('pointerleave', end);

    // action buttons
    document.querySelectorAll('[data-action]').forEach((btn) => {
      const action = btn.dataset.action;
      const down = (e) => {
        e.preventDefault();
        if (!this.enabled) return;
        btn.classList.add('is-down');
        this.held.add(action);
        this.pressed.add(action);
      };
      const up = (e) => {
        e.preventDefault();
        btn.classList.remove('is-down');
        this.held.delete(action);
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
    });

    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      const map = {
        KeyQ: 'orbit', KeyT: 'thermal', KeyR: 'rockets', KeyF: 'flares',
        KeyE: 'missiles', KeyG: 'aam', Escape: 'pause', KeyH: 'assist',
        Digit1: 'sel-rockets', Digit2: 'sel-missiles', Digit3: 'sel-aam', KeyX: 'fire2', Enter: 'fire2',
      };
      if (map[e.code]) { this.pressed.add(map[e.code]); }
      if (e.code === 'Space') { e.preventDefault(); this.held.add('fire'); }
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'Space') this.held.delete('fire');
    });
  }

  update(dt) {
    const st = this.state;
    // stick
    if (this.stick.active) {
      const dx = this.stick.x - this.stick.ox;
      const dy = this.stick.y - this.stick.oy;
      const max = 64;
      const len = Math.hypot(dx, dy);
      const k = len > max ? max / len : 1;
      st.yaw = (dx * k) / max;
      st.climb = -(dy * k) / max;
    } else {
      st.yaw *= Math.exp(-14 * dt);
      st.climb *= Math.exp(-14 * dt);
    }

    // keyboard overrides
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) st.yaw = -1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) st.yaw = 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) st.climb = 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) st.climb = -1;

    // clamp aim to a circle
    const h = window.innerHeight;
    const limit = this.aimLimit * h;
    const len = Math.hypot(st.aim.x, st.aim.y);
    if (len > limit) {
      st.aim.x = (st.aim.x / len) * limit;
      st.aim.y = (st.aim.y / len) * limit;
    }

    st.fire = this.held.has('fire');
  }

  // screen position of the reticle, in CSS pixels
  reticlePx() {
    return {
      x: window.innerWidth / 2 + this.state.aim.x,
      y: window.innerHeight / 2 + this.state.aim.y,
    };
  }

  aimNdc() {
    const p = this.reticlePx();
    return {
      x: (p.x / window.innerWidth) * 2 - 1,
      y: -(p.y / window.innerHeight) * 2 + 1,
    };
  }
}
