/* ==========================================================================
   Saja 2026 Wrapped — High-DPI Canvas Atmospheric & Celebration Engine
   Per-chapter particles, interactive heart/star click bursts, snow & fireworks
   ========================================================================== */

(function () {
  class AtmosphereEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.mode = 'stardust';
      this.ambient = [];
      this.bursts = [];
      this.fireworks = [];
      this.autoFireworkTick = 0;

      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.populateAmbient();
      this.loop();
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    setMode(mode) {
      if (this.mode === mode) return;
      this.mode = mode;
      this.populateAmbient();
    }

    populateAmbient() {
      const count = this.width < 640 ? 34 : 58;
      this.ambient = [];
      for (let i = 0; i < count; i++) {
        this.ambient.push(this.createAmbientParticle(true));
      }
    }

    createAmbientParticle(randomY) {
      const w = this.width;
      const h = this.height;
      const m = this.mode;

      if (m === 'winter' || m === 'christmas') {
        return {
          kind: 'snow',
          x: Math.random() * w,
          y: randomY ? Math.random() * h : -12,
          r: 1.4 + Math.random() * 3.4,
          vx: (Math.random() - 0.5) * 0.55,
          vy: 0.45 + Math.random() * 1.15,
          alpha: 0.3 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          color: m === 'christmas' && Math.random() < 0.22 ? '#fae0a2' : '#ffffff'
        };
      }

      if (m === 'spring') {
        const pinks = ['#ffc7de', '#ffd8e8', '#f9a8cb', '#fff0f5'];
        return {
          kind: 'petal',
          x: Math.random() * w,
          y: randomY ? Math.random() * h : -16,
          r: 4 + Math.random() * 4.5,
          vx: 0.3 + Math.random() * 0.7,
          vy: 0.55 + Math.random() * 0.9,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.04,
          alpha: 0.42 + Math.random() * 0.48,
          phase: Math.random() * Math.PI * 2,
          color: pinks[Math.floor(Math.random() * pinks.length)]
        };
      }

      if (m === 'autumn') {
        const leaves = ['#f3a36d', '#e47a5c', '#f5cb86', '#d8665b'];
        return {
          kind: 'petal',
          x: Math.random() * w,
          y: randomY ? Math.random() * h : -16,
          r: 4.5 + Math.random() * 5,
          vx: -0.4 + Math.random() * 0.9,
          vy: 0.5 + Math.random() * 0.85,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.045,
          alpha: 0.42 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          color: leaves[Math.floor(Math.random() * leaves.length)]
        };
      }

      if (m === 'summer' || m === 'fireflies') {
        return {
          kind: 'firefly',
          x: Math.random() * w,
          y: randomY ? Math.random() * h : h + 10,
          r: 1.8 + Math.random() * 2.8,
          vx: (Math.random() - 0.5) * 0.45,
          vy: -(0.22 + Math.random() * 0.55),
          alpha: 0.3 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() < 0.35 ? '#ffb5cb' : '#fae09e'
        };
      }

      if (m === 'blush') {
        return {
          kind: Math.random() < 0.38 ? 'heart' : 'star',
          x: Math.random() * w,
          y: randomY ? Math.random() * h : h + 14,
          r: 3 + Math.random() * 4.2,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -(0.25 + Math.random() * 0.55),
          alpha: 0.24 + Math.random() * 0.52,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() < 0.55 ? '#ffb8cf' : '#fad89d'
        };
      }

      if (m === 'vintage') {
        return {
          kind: 'orb',
          x: Math.random() * w,
          y: randomY ? Math.random() * h : h + 14,
          r: 1.5 + Math.random() * 3.8,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(0.16 + Math.random() * 0.38),
          alpha: 0.2 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() < 0.6 ? '#f5ca92' : '#f2a996'
        };
      }

      // Default: stardust / constellation / fireworks ambient
      return {
        kind: Math.random() < 0.2 ? 'heart' : 'star',
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 12,
        r: 1.5 + Math.random() * 2.8,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -(0.15 + Math.random() * 0.42),
        alpha: 0.28 + Math.random() * 0.62,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() < 0.5 ? '#f8c3d4' : '#f9dd9d'
      };
    }

    burst(x, y, kind) {
      const count = kind === 'grand' ? 28 : 14;
      const palette = ['#ffb6cd', '#fae0a2', '#ffffff', '#ff94b8', '#ffd29e'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = (kind === 'grand' ? 2.4 : 1.5) + Math.random() * 3.4;
        this.bursts.push({
          kind: kind === 'snow' ? 'snow' : Math.random() < 0.45 ? 'heart' : 'star',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          r: 2.5 + Math.random() * 3.8,
          life: 1,
          decay: 0.014 + Math.random() * 0.015,
          color: kind === 'snow' ? '#ffffff' : palette[Math.floor(Math.random() * palette.length)]
        });
      }
    }

    snowStorm() {
      for (let i = 0; i < 36; i++) {
        this.bursts.push({
          kind: 'snow',
          x: Math.random() * this.width,
          y: -10 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 1.5 + Math.random() * 2.4,
          r: 2 + Math.random() * 4,
          life: 1.2,
          decay: 0.005,
          color: Math.random() < 0.25 ? '#fae0a2' : '#ffffff'
        });
      }
    }

    launchFirework(x, y) {
      const cx = x != null ? x : this.width * (0.18 + Math.random() * 0.64);
      const cy = y != null ? y : this.height * (0.16 + Math.random() * 0.44);
      const palettes = [
        ['#fae0a4', '#ffb5cc', '#ffffff'],
        ['#ffc2d8', '#ffdca2', '#f793b8'],
        ['#c8d6ff', '#fae0a4', '#ffffff']
      ];
      const colors = palettes[Math.floor(Math.random() * palettes.length)];
      const count = 34;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.6 + Math.random() * 4.4;
        this.fireworks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.8 + Math.random() * 2.4,
          life: 1,
          decay: 0.011 + Math.random() * 0.011,
          color: colors[i % colors.length],
          isHeart: i % 7 === 0
        });
      }
    }

    drawHeart(ctx, x, y, size) {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.45);
      ctx.bezierCurveTo(0, -s * 0.4, -s * 1.4, -s * 0.4, -s * 1.4, s * 0.45);
      ctx.bezierCurveTo(-s * 1.4, s * 1.25, 0, s * 1.7, 0, s * 2.1);
      ctx.bezierCurveTo(0, s * 1.7, s * 1.4, s * 1.25, s * 1.4, s * 0.45);
      ctx.bezierCurveTo(s * 1.4, -s * 0.4, 0, -s * 0.4, 0, s * 0.45);
      ctx.fill();
      ctx.restore();
    }

    drawSparkle(ctx, x, y, size) {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, -size * 1.5);
      ctx.quadraticCurveTo(size * 0.25, -size * 0.25, size * 1.5, 0);
      ctx.quadraticCurveTo(size * 0.25, size * 0.25, 0, size * 1.5);
      ctx.quadraticCurveTo(-size * 0.25, size * 0.25, -size * 1.5, 0);
      ctx.quadraticCurveTo(-size * 0.25, -size * 0.25, 0, -size * 1.5);
      ctx.fill();
      ctx.restore();
    }

    drawPetal(ctx, x, y, size, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    loop() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Gentle automatic fireworks on finale page
      if (this.mode === 'fireworks') {
        this.autoFireworkTick += 1;
        if (this.autoFireworkTick % 95 === 0) {
          this.launchFirework();
        }
      }

      // Constellation subtle lines on Page 2
      if (this.mode === 'constellation') {
        ctx.strokeStyle = 'rgba(205, 215, 255, 0.08)';
        ctx.lineWidth = 1;
        for (let i = 0; i < this.ambient.length; i++) {
          const a = this.ambient[i];
          for (let j = i + 1; j < this.ambient.length; j++) {
            const b = this.ambient[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            if (dx * dx + dy * dy < 13500) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Update & draw ambient particles
      for (let i = 0; i < this.ambient.length; i++) {
        const p = this.ambient[i];
        p.phase += 0.024;
        p.x += p.vx + Math.sin(p.phase) * 0.25;
        p.y += p.vy;
        if (p.rot !== undefined) p.rot += p.vrot;

        if (p.vy > 0 && p.y > this.height + 20) {
          this.ambient[i] = this.createAmbientParticle(false);
          continue;
        }
        if (p.vy < 0 && p.y < -20) {
          this.ambient[i] = this.createAmbientParticle(false);
          continue;
        }
        if (p.x < -25) p.x = this.width + 20;
        if (p.x > this.width + 25) p.x = -20;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase * 1.4);
        ctx.globalAlpha = Math.max(0.08, p.alpha * twinkle);
        ctx.fillStyle = p.color;

        if (p.kind === 'heart') {
          this.drawHeart(ctx, p.x, p.y, p.r);
        } else if (p.kind === 'petal') {
          this.drawPetal(ctx, p.x, p.y, p.r, p.rot);
        } else if (p.kind === 'star') {
          this.drawSparkle(ctx, p.x, p.y, p.r);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Update & draw interactive bursts
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const b = this.bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += b.kind === 'snow' ? 0.015 : 0.055;
        b.vx *= 0.985;
        b.life -= b.decay;
        if (b.life <= 0) {
          this.bursts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.min(1, b.life);
        ctx.fillStyle = b.color;
        if (b.kind === 'heart') {
          this.drawHeart(ctx, b.x, b.y, b.r);
        } else if (b.kind === 'star') {
          this.drawSparkle(ctx, b.x, b.y, b.r);
        } else {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Update & draw fireworks
      for (let i = this.fireworks.length - 1; i >= 0; i--) {
        const f = this.fireworks[i];
        f.x += f.vx;
        f.y += f.vy;
        f.vx *= 0.97;
        f.vy = f.vy * 0.97 + 0.042;
        f.life -= f.decay;
        if (f.life <= 0) {
          this.fireworks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, f.life);
        ctx.fillStyle = f.color;
        if (f.isHeart) {
          this.drawHeart(ctx, f.x, f.y, f.r * 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(() => this.loop());
    }
  }

  window.SajaAtmosphere = AtmosphereEngine;
})();
