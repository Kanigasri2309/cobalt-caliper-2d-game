/**
 * COBALT CALIPER - Game Entities & Spawners
 */
(function (global) {
  "use strict";

  const ARENA = {
    width: 960,
    height: 540,
    padX: 48,
    topY: 78,
    bottomY: 492,
  };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  class PlayerCaliper {
    constructor() {
      this.x = ARENA.width / 2;
      this.y = ARENA.height / 2 + 20;
      this.vx = 0;
      this.vy = 0;
      this.radius = 24;
      this.speed = 335;
      this.jawMm = 68;
      this.targetPart = null;
      this.isClamping = false;
      this.clampMm = 68;
      this.purgeCooldown = 0;
      this.invulnTimer = 0;
      this.angle = 0;
      this.trail = [];
    }

    update(dt, input) {
      let dx = 0;
      let dy = 0;
      if (input.left) dx -= 1;
      if (input.right) dx += 1;
      if (input.up) dy -= 1;
      if (input.down) dy += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;
        this.vx += dx * this.speed * 9.5 * dt;
        this.vy += dy * this.speed * 9.5 * dt;
        const speedMag = Math.hypot(this.vx, this.vy);
        if (speedMag > this.speed) {
          this.vx = (this.vx / speedMag) * this.speed;
          this.vy = (this.vy / speedMag) * this.speed;
        }
        global.CobaltAudio.playMove();
      } else {
        const damping = Math.pow(0.0012, dt);
        this.vx *= damping;
        this.vy *= damping;
        if (Math.hypot(this.vx, this.vy) < 4) {
          this.vx = 0;
          this.vy = 0;
        }
      }

      // Gently slow movement while actively clamping a part so jaws stay centered
      const moveScale = this.isClamping && this.targetPart ? 0.35 : 1;
      this.x += this.vx * moveScale * dt;
      this.y += this.vy * moveScale * dt;

      this.x = clamp(this.x, ARENA.padX, ARENA.width - ARENA.padX);
      this.y = clamp(this.y, ARENA.topY, ARENA.bottomY);

      if (Math.hypot(this.vx, this.vy) > 25) {
        this.angle = clamp(this.vx * 0.0008, -0.18, 0.18);
        if (Math.random() < 0.65) {
          this.trail.push({ x: this.x, y: this.y, life: 0.28, maxLife: 0.28 });
        }
      } else {
        this.angle *= 0.88;
      }

      for (let i = this.trail.length - 1; i >= 0; i--) {
        this.trail[i].life -= dt;
        if (this.trail[i].life <= 0) this.trail.splice(i, 1);
      }

      if (this.purgeCooldown > 0) this.purgeCooldown = Math.max(0, this.purgeCooldown - dt);
      if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);

      // Smooth idle jaw animation when not clamping
      if (!this.isClamping) {
        this.jawMm += (66 - this.jawMm) * Math.min(1, dt * 12);
      }
    }
  }

  function spawnPart(level, forceType) {
    const isSlag =
      forceType === "slag"
        ? true
        : forceType === "valid"
        ? false
        : Math.random() < (level.hazards.slagRate || 0);

    const fromLeft = Math.random() < 0.5;
    const laneY = rand(ARENA.topY + 26, ARENA.bottomY - 26);
    const speed = rand(level.partSpeedRange[0], level.partSpeedRange[1]);
    const baseMm = Math.round(rand(22, 46) * 2) / 2;

    return {
      id: Math.random().toString(36).slice(2),
      isSlag,
      shape: level.partShape,
      x: fromLeft ? -34 : ARENA.width + 34,
      y: laneY,
      vx: fromLeft ? speed : -speed,
      vy: rand(-14, 14),
      radius: 24,
      baseMm,
      targetMm: baseMm,
      toleranceMm: level.toleranceMm,
      oscPhase: rand(0, Math.PI * 2),
      rot: rand(0, Math.PI * 2),
      rotSpeed: rand(-1.3, 1.3),
      pulse: rand(0, Math.PI * 2),
      alive: true,
    };
  }

  function spawnShard(existingShards) {
    let x = rand(ARENA.padX + 36, ARENA.width - ARENA.padX - 36);
    let y = rand(ARENA.topY + 32, ARENA.bottomY - 32);

    // Avoid spawning directly inside the center Sovereign Core zone or overlapping another shard
    for (let attempt = 0; attempt < 6; attempt++) {
      const tooClose = existingShards.some((s) => Math.hypot(s.x - x, s.y - y) < 75);
      if (!tooClose) break;
      x = rand(ARENA.padX + 36, ARENA.width - ARENA.padX - 36);
      y = rand(ARENA.topY + 32, ARENA.bottomY - 32);
    }

    return {
      x,
      y,
      radius: 15,
      phase: rand(0, Math.PI * 2),
      alive: true,
    };
  }

  function createLevelHazards(level) {
    const pylons = [];
    const lasers = [];
    const crushers = [];
    const mines = [];

    const pylonPositions = [
      { x: 260, y: 210 },
      { x: 700, y: 365 },
      { x: 480, y: 285 },
    ];
    for (let i = 0; i < (level.hazards.pylons || 0); i++) {
      const pos = pylonPositions[i % pylonPositions.length];
      pylons.push({
        x: pos.x,
        y: pos.y,
        radius: 56,
        cycle: i * 1.4,
        period: 3.8,
        active: false,
        warning: false,
      });
    }

    for (let i = 0; i < (level.hazards.lasers || 0); i++) {
      const horizontal = i % 2 === 0;
      lasers.push({
        horizontal,
        pos: horizontal ? (i === 0 ? 200 : 395) : 310 + i * 240,
        minPos: horizontal ? ARENA.topY + 30 : ARENA.padX + 70,
        maxPos: horizontal ? ARENA.bottomY - 30 : ARENA.width - ARENA.padX - 70,
        vel: (i % 2 === 0 ? 1 : -1) * (42 + level.id * 8),
        cycle: i * 1.9,
        period: 4.2,
        state: "idle", // idle -> warn -> beam
      });
    }

    for (let i = 0; i < (level.hazards.crushers || 0); i++) {
      const fromTop = i % 2 === 0;
      const x = i === 0 ? 310 : 650;
      crushers.push({
        x,
        fromTop,
        width: 72,
        maxReach: 185,
        currentReach: 18,
        cycle: i * 2.1,
        period: 4.4,
        state: "retracted", // retracted -> warn -> slam
      });
    }

    for (let i = 0; i < (level.hazards.mines || 0); i++) {
      mines.push({
        x: i % 2 === 0 ? 180 + i * 180 : 760 - i * 140,
        y: 150 + i * 95,
        vx: (i % 2 === 0 ? 1 : -1) * (64 + level.id * 9),
        vy: (i % 3 === 0 ? 1 : -1) * (52 + level.id * 7),
        radius: 17,
        rot: 0,
      });
    }

    let coreBoss = null;
    if (level.hazards.coreBoss) {
      coreBoss = {
        x: ARENA.width / 2,
        y: (ARENA.topY + ARENA.bottomY) / 2,
        radius: 36,
        targetMm: 36.0,
        toleranceMm: 2.9,
        unlocked: false,
        locksDone: 0,
        locksRequired: level.objectives.coreLocks || 3,
        rot: 0,
        pulse: 0,
      };
    }

    return { pylons, lasers, crushers, mines, coreBoss };
  }

  global.CobaltEntities = {
    ARENA,
    PlayerCaliper,
    spawnPart,
    spawnShard,
    createLevelHazards,
  };
})(window);
