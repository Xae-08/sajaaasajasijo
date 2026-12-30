/* ==========================================================================
   Saja 2026 Wrapped — Gentle Web Audio Music Box & Tactile Chimes
   Zero external audio dependencies; warm low-passed Rhodes & music box tones
   ========================================================================== */

(function () {
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.timer = null;
      this.step = 0;
      this.trackIndex = 0;

      // 5 dreamy major7 / add9 chord progressions (frequencies in Hz)
      this.progressions = [
        // 0: Soft midnight romance (Fmaj7 - Dm9 - Bbmaj7 - C9)
        [
          [174.61, 220.0, 261.63, 329.63, 392.0],
          [146.83, 220.0, 261.63, 329.63, 440.0],
          [233.08, 293.66, 349.23, 440.0, 523.25],
          [196.0, 261.63, 329.63, 392.0, 493.88]
        ],
        // 1: Late night warm vinyl (Cmaj7 - Am9 - Fmaj7 - G6)
        [
          [261.63, 329.63, 392.0, 493.88, 587.33],
          [220.0, 261.63, 329.63, 392.0, 493.88],
          [174.61, 220.0, 261.63, 329.63, 440.0],
          [196.0, 246.94, 329.63, 392.0, 493.88]
        ],
        // 2: Butterflies blush (Ebmaj7 - Cm9 - Abmaj7 - Bb6)
        [
          [311.13, 392.0, 466.16, 587.33, 698.46],
          [261.63, 311.13, 392.0, 466.16, 587.33],
          [207.65, 261.63, 311.13, 392.0, 466.16],
          [233.08, 293.66, 392.0, 466.16, 587.33]
        ],
        // 3: Cozy winter / christmas bells (Gmaj7 - Em9 - Cmaj7 - D6)
        [
          [196.0, 246.94, 293.66, 369.99, 440.0],
          [164.81, 246.94, 293.66, 369.99, 493.88],
          [261.63, 329.63, 392.0, 493.88, 659.25],
          [293.66, 369.99, 440.0, 587.33, 659.25]
        ],
        // 4: Staying right here (Dmaj7 - Bm9 - Gmaj7 - A6)
        [
          [293.66, 369.99, 440.0, 554.37, 659.25],
          [246.94, 293.66, 369.99, 440.0, 554.37],
          [196.0, 246.94, 293.66, 369.99, 493.88],
          [220.0, 277.18, 369.99, 440.0, 554.37]
        ]
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    start() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.enabled = true;
      if (!this.timer) {
        this.playAmbientStep();
        this.timer = setInterval(() => this.playAmbientStep(), 2400);
      }
    }

    stop() {
      this.enabled = false;
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }

    toggle() {
      if (this.enabled) {
        this.stop();
      } else {
        this.start();
        this.playEffect('chime');
      }
      return this.enabled;
    }

    setTrack(index) {
      this.trackIndex = index % this.progressions.length;
      if (this.enabled) {
        this.playAmbientStep();
      }
    }

    playTone(freq, startTime, duration, volume, type) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    }

    playAmbientStep() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const prog = this.progressions[this.trackIndex];
      const chord = prog[this.step % prog.length];
      this.step += 1;

      // Soft warm pad chord
      chord.slice(0, 3).forEach((freq, idx) => {
        this.playTone(freq, now + idx * 0.14, 2.6, 0.024, 'sine');
      });

      // Gentle music box top twinkle
      const topFreq = chord[3] * 2;
      const altFreq = chord[4] * 2;
      this.playTone(topFreq, now + 0.55, 1.4, 0.014, 'triangle');
      this.playTone(altFreq, now + 1.25, 1.3, 0.011, 'sine');
    }

    playEffect(kind) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (kind === 'page') {
        this.playTone(392.0, now, 0.35, 0.028, 'sine');
        this.playTone(523.25, now + 0.07, 0.45, 0.026, 'sine');
      } else if (kind === 'chime') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.playTone(f, now + i * 0.065, 0.75, 0.028, 'sine');
        });
      } else if (kind === 'flip') {
        this.playTone(440.0, now, 0.25, 0.028, 'triangle');
        this.playTone(587.33, now + 0.05, 0.32, 0.024, 'sine');
      } else if (kind === 'unwrap') {
        [440.0, 554.37, 659.25, 880.0, 1108.73].forEach((f, i) => {
          this.playTone(f, now + i * 0.075, 0.9, 0.032, 'triangle');
        });
      } else if (kind === 'stamp') {
        this.playTone(329.63, now, 0.22, 0.038, 'triangle');
        this.playTone(659.25, now + 0.06, 0.4, 0.026, 'sine');
      } else if (kind === 'firework') {
        [587.33, 783.99, 987.77, 1174.66].forEach((f, i) => {
          this.playTone(f, now + i * 0.045, 0.85, 0.024, 'sine');
        });
      } else {
        this.playTone(587.33, now, 0.3, 0.024, 'sine');
      }
    }
  }

  window.SajaAudio = new SoundEngine();
})();
