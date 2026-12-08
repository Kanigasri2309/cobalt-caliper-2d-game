/**
 * COBALT CALIPER - Canvas 2D Renderer
 * Renders all 5 distinct sector environments, entities, vernier caliper jaws,
 * live precision clamp gauge, hazards, particles, and attract-mode backdrop.
 */
(function (global) {
  "use strict";

  const { ARENA } = global.CobaltEntities;

  if (typeof CanvasRenderingContext2D !== "undefined" && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      const radius = Math.min(r || 0, Math.abs(w) / 2, Math.abs(h) / 2);
      this.beginPath();
      this.moveTo(x + radius, y);
      this.arcTo(x + w, y, x + w, y + h, radius);
      this.arcTo(x + w, y + h, x, y + h, radius);
      this.arcTo(x, y + h, x, y, radius);
      this.arcTo(x, y, x + w, y, radius);
      this.closePath();
      return this;
    };
  }

  class CobaltRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.ambientDots = Array.from({ length: 42 }, () => ({
        x: Math.random() * ARENA.width,
        y: Math.random() * ARENA.height,
        r: 1 + Math.random() * 2.2,
        speed: 10 + Math.random() * 24,
        alpha: 0.15 + Math.random() * 0.45,
      }));
    }

    renderMenuBackdrop(time) {
      const ctx = this.ctx;
      const grad = ctx.createLinearGradient(0, 0, 0, ARENA.height);
      grad.addColorStop(0, "#081733");
      grad.addColorStop(1, "#030916");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, ARENA.width, ARENA.height);

      this._drawGrid(ctx, "rgba(56, 189, 248, 0.07)");
      this._drawAmbientDots(ctx, time, "#38bdf8");
      this._drawVernierFrame(ctx, "#38bdf8");

      // Decorative rotating calibration rings in background
      ctx.save();
      ctx.translate(ARENA.width / 2, ARENA.height / 2);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 10]);
      ctx.rotate(time * 0.12);
      ctx.beginPath();
      ctx.arc(0, 0, 210, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(-time * 0.25);
      ctx.beginPath();
      ctx.arc(0, 0, 155, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    renderGame(state) {
      const ctx = this.ctx;
      const { level, time, player, parts, shards, hazards, particles, rings, popups, screenShake } = state;
      const theme = level.theme;

      ctx.save();
      if (screenShake > 0) {
        const mag = screenShake * 6;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      // 1. Sector Background Gradient
      const grad = ctx.createLinearGradient(0, 0, 0, ARENA.height);
      grad.addColorStop(0, theme.bgTop);
      grad.addColorStop(1, theme.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, ARENA.width, ARENA.height);

      // 2. Grid & Environment-Specific Details
      this._drawGrid(ctx, theme.gridColor);
      this._drawEnvironmentMotif(ctx, theme, time);
      this._drawAmbientDots(ctx, time, theme.accent);
      this._drawVernierFrame(ctx, theme.accent);

      // 3. Hazards (under entities for telegraphs)
      this._drawHazards(ctx, hazards, time);

      // 4. Shards
      shards.forEach((s) => this._drawShard(ctx, s, time));

      // 5. Parts & Defective Slag
      parts.forEach((p) => this._drawPart(ctx, p, theme, player.targetPart === p, time));

      // 6. Sovereign Core Boss (Level 5)
      if (hazards.coreBoss) {
        this._drawSovereignCore(ctx, hazards.coreBoss, player.targetPart === hazards.coreBoss, time);
      }

      // 7. Shockwaves & Particles
      rings.forEach((r) => {
        ctx.save();
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = Math.max(0, r.life / r.maxLife);
        ctx.lineWidth = r.lineWidth || 3;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      particles.forEach((pt) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 8. Player Cobalt Caliper
      this._drawPlayer(ctx, player, theme, time);

      // 9. Active Clamp Vernier Precision Gauge (drawn on top for maximum readability)
      if (player.isClamping && player.targetPart) {
        this._drawClampGauge(ctx, player.targetPart, player.clampMm);
      }

      // 10. Floating Feedback Popups
      popups.forEach((pop) => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, (pop.life / pop.maxLife) * 1.4);
        ctx.font = "bold 14px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#040914";
        ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      });

      ctx.restore();
    }

    _drawGrid(ctx, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 40; x < ARENA.width; x += 40) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ARENA.height);
      }
      for (let y = 40; y < ARENA.height; y += 40) {
        ctx.moveTo(0, y);
        ctx.lineTo(ARENA.width, y);
      }
      ctx.stroke();
    }

    _drawAmbientDots(ctx, time, color) {
      ctx.save();
      ctx.fillStyle = color;
      this.ambientDots.forEach((d) => {
        const y = (d.y + time * d.speed) % ARENA.height;
        ctx.globalAlpha = d.alpha;
        ctx.beginPath();
        ctx.arc(d.x, y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    _drawVernierFrame(ctx, accent) {
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(16, 58, ARENA.width - 32, ARENA.height - 82);

      // Ruler tick marks along bottom rim
      ctx.beginPath();
      for (let x = 30; x <= ARENA.width - 30; x += 12) {
        const major = x % 60 === 0;
        ctx.moveTo(x, ARENA.height - 24);
        ctx.lineTo(x, ARENA.height - (major ? 14 : 19));
      }
      ctx.stroke();
      ctx.restore();
    }

    _drawEnvironmentMotif(ctx, theme, time) {
      ctx.save();
      if (theme.envType === "bay") {
        // Gentle horizontal inspection tracks
        ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
        ctx.lineWidth = 2;
        [165, 290, 415].forEach((y) => {
          ctx.setLineDash([16, 14]);
          ctx.lineDashOffset = -time * 24;
          ctx.beginPath();
          ctx.moveTo(30, y);
          ctx.lineTo(ARENA.width - 30, y);
          ctx.stroke();
        });
      } else if (theme.envType === "conveyor") {
        // Dual magnetic conveyor lanes with moving chevron pulses
        [170, 385].forEach((y, idx) => {
          ctx.fillStyle = "rgba(37, 99, 235, 0.08)";
          ctx.fillRect(28, y - 34, ARENA.width - 56, 68);
          ctx.strokeStyle = "rgba(96, 165, 250, 0.25)";
          ctx.lineWidth = 2;
          ctx.strokeRect(28, y - 34, ARENA.width - 56, 68);

          ctx.strokeStyle = "rgba(125, 211, 252, 0.22)";
          const dir = idx === 0 ? 1 : -1;
          for (let x = 60; x < ARENA.width - 60; x += 80) {
            const ox = ((x + dir * time * 55) % (ARENA.width - 80) + (ARENA.width - 80)) % (ARENA.width - 80) + 40;
            ctx.beginPath();
            ctx.moveTo(ox - 8 * dir, y - 10);
            ctx.lineTo(ox + 6 * dir, y);
            ctx.lineTo(ox - 8 * dir, y + 10);
            ctx.stroke();
          }
        });
      } else if (theme.envType === "cryo") {
        // Crystalline ice facets in corners
        ctx.fillStyle = "rgba(34, 211, 238, 0.09)";
        [
          [20, 62, 130, 62, 20, 145],
          [ARENA.width - 20, 62, ARENA.width - 130, 62, ARENA.width - 20, 145],
          [20, ARENA.height - 26, 120, ARENA.height - 26, 20, ARENA.height - 110],
          [ARENA.width - 20, ARENA.height - 26, ARENA.width - 120, ARENA.height - 26, ARENA.width - 20, ARENA.height - 110],
        ].forEach((pts) => {
          ctx.beginPath();
          ctx.moveTo(pts[0], pts[1]);
          ctx.lineTo(pts[2], pts[3]);
          ctx.lineTo(pts[4], pts[5]);
          ctx.closePath();
          ctx.fill();
        });
      } else if (theme.envType === "forge") {
        // Glowing tectonic magma edge vents
        const glow = 0.14 + Math.sin(time * 3) * 0.05;
        ctx.fillStyle = `rgba(249, 115, 22, ${glow})`;
        ctx.fillRect(24, ARENA.height - 32, ARENA.width - 48, 8);
        ctx.fillRect(24, 58, ARENA.width - 48, 6);
      } else if (theme.envType === "singularity") {
        // Concentric cobalt-gold singularity field
        const cx = ARENA.width / 2;
        const cy = (ARENA.topY + ARENA.bottomY) / 2;
        ctx.strokeStyle = "rgba(251, 191, 36, 0.14)";
        ctx.lineWidth = 1.5;
        [95, 165, 240].forEach((r, i) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(time * (i % 2 === 0 ? 0.2 : -0.15));
          ctx.setLineDash([14, 10]);
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        });
      }
      ctx.restore();
    }

    _drawHazards(ctx, hazards, time) {
      // 1. Arc Pylons
      hazards.pylons.forEach((p) => {
        ctx.save();
        if (p.warning) {
          ctx.strokeStyle = "rgba(251, 191, 36, 0.7)";
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (p.active) {
          const grad = ctx.createRadialGradient(p.x, p.y, 6, p.x, p.y, p.radius);
          grad.addColorStop(0, "rgba(248, 113, 113, 0.6)");
          grad.addColorStop(1, "rgba(239, 68, 68, 0.08)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#f87171";
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
        // Pylon core post
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = p.active ? "#ef4444" : p.warning ? "#fbbf24" : "#60a5fa";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // 2. Sweeping Lasers
      hazards.lasers.forEach((l) => {
        ctx.save();
        const x1 = l.horizontal ? 24 : l.pos;
        const y1 = l.horizontal ? l.pos : 62;
        const x2 = l.horizontal ? ARENA.width - 24 : l.pos;
        const y2 = l.horizontal ? l.pos : ARENA.height - 28;

        if (l.state === "warn") {
          ctx.strokeStyle = "rgba(251, 191, 36, 0.75)";
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 8]);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        } else if (l.state === "beam") {
          ctx.strokeStyle = "rgba(239, 68, 68, 0.35)";
          ctx.lineWidth = 14;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.strokeStyle = "#fca5a5";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }

        // Emitter caps
        ctx.fillStyle = l.state === "beam" ? "#ef4444" : "#334155";
        ctx.beginPath();
        ctx.arc(x1, y1, 7, 0, Math.PI * 2);
        ctx.arc(x2, y2, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 3. Hydraulic Crushers
      hazards.crushers.forEach((c) => {
        ctx.save();
        const baseY = c.fromTop ? 58 : ARENA.height - 24;
        const dir = c.fromTop ? 1 : -1;

        if (c.state === "warn") {
          ctx.fillStyle = "rgba(251, 191, 36, 0.14)";
          ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
          ctx.setLineDash([6, 4]);
          const warnY = c.fromTop ? baseY : baseY - c.maxReach;
          ctx.fillRect(c.x - c.width / 2, warnY, c.width, c.maxReach);
          ctx.strokeRect(c.x - c.width / 2, warnY, c.width, c.maxReach);
        }

        const headY = baseY + dir * c.currentReach;
        const rectY = c.fromTop ? baseY : headY;
        const rectH = c.currentReach;

        ctx.fillStyle = "#334155";
        ctx.fillRect(c.x - 14, rectY, 28, rectH);

        ctx.fillStyle = c.state === "slam" ? "#ef4444" : "#475569";
        ctx.strokeStyle = c.state === "slam" ? "#fecaca" : "#94a3b8";
        ctx.lineWidth = 2;
        const capY = c.fromTop ? headY - 22 : headY;
        ctx.fillRect(c.x - c.width / 2, capY, c.width, 22);
        ctx.strokeRect(c.x - c.width / 2, capY, c.width, 22);
        ctx.restore();
      });

      // 4. Plasma Mines
      hazards.mines.forEach((m) => {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.rot + time * 1.5);
        ctx.fillStyle = "rgba(239, 68, 68, 0.25)";
        ctx.beginPath();
        ctx.arc(0, 0, m.radius + 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#dc2626";
        ctx.strokeStyle = "#fca5a5";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          const r = i % 2 === 0 ? m.radius + 3 : m.radius - 5;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
    }

    _drawShard(ctx, s, time) {
      ctx.save();
      const bobY = s.y + Math.sin(time * 4 + s.phase) * 4;
      ctx.translate(s.x, bobY);

      // Outer glow
      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
      glow.addColorStop(0, "rgba(56, 189, 248, 0.55)");
      glow.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();

      // Crystal diamond
      ctx.rotate(Math.sin(time * 2.5 + s.phase) * 0.2);
      ctx.fillStyle = "#2563eb";
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(10, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#7dd3fc";
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, 8);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _drawPart(ctx, p, theme, isTargeted, time) {
      ctx.save();
      ctx.translate(p.x, p.y);

      if (p.isSlag) {
        // Volatile Red-Amber Slag Core
        const pulse = 1 + Math.sin(time * 8 + p.pulse) * 0.08;
        ctx.scale(pulse, pulse);
        ctx.fillStyle = "rgba(239, 68, 68, 0.22)";
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.rotate(p.rot);
        ctx.fillStyle = "#991b1b";
        ctx.strokeStyle = "#fb923c";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI) / 5;
          const r = i % 2 === 0 ? 22 : 14;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.rotate(-p.rot);
        ctx.font = "bold 9px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#fde047";
        ctx.fillText("SLAG [E]", 0, 33);
        ctx.restore();
        return;
      }

      // Target highlight ring when caliper is in range
      if (isTargeted) {
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.rotate(p.rot);
      ctx.fillStyle = theme.partFill;
      ctx.strokeStyle = theme.partStroke;
      ctx.lineWidth = 2.2;

      if (p.shape === "ingot") {
        ctx.fillRect(-20, -13, 40, 26);
        ctx.strokeRect(-20, -13, 40, 26);
        ctx.fillStyle = "rgba(186, 230, 253, 0.25)";
        ctx.fillRect(-14, -7, 28, 14);
      } else if (p.shape === "cylinder") {
        ctx.beginPath();
        ctx.roundRect(-21, -14, 42, 28, 10);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.shape === "gear") {
        ctx.beginPath();
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          const r = i % 2 === 0 ? 22 : 16;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        // Octacore or Master Artifact
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          const r = 21;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = theme.accent;
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.rotate(-p.rot);
      ctx.font = "bold 11px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#e0f2fe";
      ctx.fillText(`${p.targetMm.toFixed(1)}mm`, 0, 34);
      ctx.restore();
    }

    _drawSovereignCore(ctx, boss, isTargeted, time) {
      ctx.save();
      ctx.translate(boss.x, boss.y);

      const pulse = 1 + Math.sin(time * 4) * 0.06;
      ctx.scale(pulse, pulse);

      if (!boss.unlocked) {
        // Shielded state while Master Artifacts remain
        ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, boss.radius + 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        // Active gold-cobalt core ready to calibrate
        const aura = ctx.createRadialGradient(0, 0, 8, 0, 0, boss.radius + 24);
        aura.addColorStop(0, "rgba(251, 191, 36, 0.5)");
        aura.addColorStop(1, "rgba(37, 99, 235, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, boss.radius + 24, 0, Math.PI * 2);
        ctx.fill();

        if (isTargeted) {
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.5;
          ctx.setLineDash([7, 4]);
          ctx.beginPath();
          ctx.arc(0, 0, boss.radius + 12, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      ctx.rotate(time * 0.8);
      ctx.fillStyle = boss.unlocked ? "#1d4ed8" : "#1e293b";
      ctx.strokeStyle = boss.unlocked ? "#fbbf24" : "#64748b";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? boss.radius : boss.radius - 10;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.rotate(-time * 0.8);
      ctx.font = "bold 11px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = boss.unlocked ? "#fef08a" : "#94a3b8";
      const label = boss.unlocked
        ? `CORE LOCK ${boss.locksDone}/${boss.locksRequired}`
        : "SHIELDED";
      ctx.fillText(label, 0, boss.radius + 26);
      ctx.restore();
    }

    _drawPlayer(ctx, player, theme, time) {
      // Thruster ion trail
      player.trail.forEach((t) => {
        ctx.save();
        ctx.globalAlpha = (t.life / t.maxLife) * 0.35;
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(t.x, t.y, 10 * (t.life / t.maxLife), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (player.invulnTimer > 0 && Math.floor(time * 16) % 2 === 0) {
        return; // Invulnerability blink
      }

      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.rotate(player.angle);

      // Soft cobalt aura
      const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 34);
      aura.addColorStop(0, "rgba(56, 189, 248, 0.35)");
      aura.addColorStop(1, "rgba(37, 99, 235, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();

      // Jaw separation visually maps from jawMm (10..70) to pixel offset
      const jawGap = 6 + (player.jawMm / 70) * 18;

      // Top Caliper Beam
      ctx.fillStyle = "#cbd5e1";
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-24, -18, 48, 8, 3);
      ctx.fill();
      ctx.stroke();

      // Scale ticks on beam
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1;
      for (let tx = -18; tx <= 18; tx += 6) {
        ctx.beginPath();
        ctx.moveTo(tx, -18);
        ctx.lineTo(tx, -13);
        ctx.stroke();
      }

      // Fixed Left Jaw
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath();
      ctx.moveTo(-jawGap - 5, -10);
      ctx.lineTo(-jawGap + 2, -10);
      ctx.lineTo(-jawGap + 2, 14);
      ctx.lineTo(-jawGap - 3, 21);
      ctx.lineTo(-jawGap - 5, 16);
      ctx.closePath();
      ctx.fill();

      // Sliding Right Cobalt Jaw
      ctx.fillStyle = theme.accent;
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(jawGap - 2, -21);
      ctx.lineTo(jawGap + 6, -21);
      ctx.lineTo(jawGap + 6, 16);
      ctx.lineTo(jawGap + 3, 21);
      ctx.lineTo(jawGap - 2, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Laser Vernier line between jaws
      ctx.strokeStyle = player.isClamping ? "#34d399" : "#38bdf8";
      ctx.lineWidth = 1.6;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(-jawGap + 2, 3);
      ctx.lineTo(jawGap - 2, 3);
      ctx.stroke();
      ctx.setLineDash([]);

      // Center Core LED
      ctx.fillStyle = player.purgeCooldown <= 0 ? "#38bdf8" : "#64748b";
      ctx.beginPath();
      ctx.arc(0, -14, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _drawClampGauge(ctx, target, clampMm) {
      const targetMm = target.targetMm;
      const tol = target.toleranceMm;
      const inZone = Math.abs(clampMm - targetMm) <= tol;
      const isPerfect = Math.abs(clampMm - targetMm) <= tol * 0.35;

      const barW = 136;
      const barH = 14;
      const bx = Math.max(24, Math.min(ARENA.width - barW - 24, target.x - barW / 2));
      const by = Math.max(66, target.y - 54);

      ctx.save();
      // Panel background
      ctx.fillStyle = "rgba(4, 10, 24, 0.92)";
      ctx.strokeStyle = inZone ? "#34d399" : "#38bdf8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx - 6, by - 18, barW + 12, barH + 26, 7);
      ctx.fill();
      ctx.stroke();

      // Gauge track (0 to 70mm)
      const maxMm = 70;
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(bx, by, barW, barH);

      // Tolerance Band
      const zoneStart = Math.max(0, (targetMm - tol) / maxMm) * barW;
      const zoneEnd = Math.min(1, (targetMm + tol) / maxMm) * barW;
      ctx.fillStyle = isPerfect ? "rgba(52, 211, 153, 0.9)" : "rgba(56, 189, 248, 0.65)";
      ctx.fillRect(bx + zoneStart, by, zoneEnd - zoneStart, barH);

      // Perfect Center Line
      const centerX = bx + (targetMm / maxMm) * barW;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(centerX - 1, by, 2, barH);

      // Sliding Caliper Needle
      const needleX = bx + Math.max(0, Math.min(1, clampMm / maxMm)) * barW;
      ctx.fillStyle = inZone ? "#34d399" : "#fde047";
      ctx.fillRect(needleX - 2, by - 3, 4, barH + 6);

      // Text readout
      ctx.font = "bold 11px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = inZone ? "#6ee7b7" : "#e0f2fe";
      const label = inZone
        ? (isPerfect ? "PERFECT! RELEASE!" : "IN ZONE - RELEASE!")
        : `${clampMm.toFixed(1)}mm / ${targetMm.toFixed(1)}mm`;
      ctx.fillText(label, bx + barW / 2, by - 5);

      // Shrinking visual ring around part
      const ringRadius = 10 + (clampMm / maxMm) * 44;
      const targetRingRadius = 10 + (targetMm / maxMm) * 44;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(target.x, target.y, targetRingRadius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = inZone ? "#34d399" : "#fde047";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(target.x, target.y, ringRadius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    }
  }

  global.CobaltRenderer = CobaltRenderer;
})(window);
