/**
 * COBALT CALIPER - Main Game Controller & State Machine
 */
(function (global) {
  "use strict";

  const Storage = global.CobaltStorage;
  const Audio = global.CobaltAudio;
  const LEVELS = global.COBALT_LEVELS;
  const { ARENA, PlayerCaliper, spawnPart, spawnShard, createLevelHazards } = global.CobaltEntities;
  const Renderer = global.CobaltRenderer;

  // DOM Elements
  const canvas = document.getElementById("gameCanvas");
  const renderer = new Renderer(canvas);

  const overlays = {
    menu: document.getElementById("menuOverlay"),
    levels: document.getElementById("levelSelectOverlay"),
    how: document.getElementById("howToPlayOverlay"),
    settings: document.getElementById("settingsOverlay"),
    pause: document.getElementById("pauseOverlay"),
    complete: document.getElementById("levelCompleteOverlay"),
    victory: document.getElementById("victoryOverlay"),
    gameover: document.getElementById("gameOverOverlay"),
  };

  const hudEl = document.getElementById("hud");
  const hudHintEl = document.getElementById("hudHint");
  const hudPurgeHintEl = document.getElementById("hudPurgeHint");
  const hudLevelPill = document.getElementById("hudLevelPill");
  const hudIntegrity = document.getElementById("hudIntegrity");
  const hudObjectives = document.getElementById("hudObjectives");
  const hudScore = document.getElementById("hudScore");
  const hudComboBox = document.getElementById("hudComboBox");
  const hudCombo = document.getElementById("hudCombo");
  const hudTimerBox = document.getElementById("hudTimerBox");
  const hudTimer = document.getElementById("hudTimer");
  const hudMuteIcon = document.getElementById("hudMuteIcon");

  const menuProgressChip = document.getElementById("menuProgressChip");
  const menuMuteBtn = document.getElementById("menuMuteBtn");
  const btnStartLabel = document.getElementById("btnStartLabel");
  const menuTotalScore = document.getElementById("menuTotalScore");
  const menuClearedCount = document.getElementById("menuClearedCount");
  const levelsGrid = document.getElementById("levelsGrid");

  const musicVolumeSlider = document.getElementById("musicVolumeSlider");
  const musicVolumeValue = document.getElementById("musicVolumeValue");
  const sfxVolumeSlider = document.getElementById("sfxVolumeSlider");
  const sfxVolumeValue = document.getElementById("sfxVolumeValue");
  const btnToggleMute = document.getElementById("btnToggleMute");
  const btnResetProgress = document.getElementById("btnResetProgress");

  const appState = {
    screen: "menu", // menu | levels | how | settings | playing | paused | complete | victory | gameover
    settingsReturnTo: "menu",
    resetConfirmUntil: 0,
    elapsed: 0,
    lastFrame: 0,
    game: null,
  };

  const input = {
    left: false,
    right: false,
    up: false,
    down: false,
    clampHeld: false,
  };

  // =========================================================================
  // SCREEN & SETTINGS UI HELPERS
  // =========================================================================

  function showOverlay(name) {
    Object.keys(overlays).forEach((key) => {
      overlays[key].classList.toggle("active", key === name);
    });
  }

  function setHudVisible(visible) {
    hudEl.classList.toggle("hidden", !visible);
    hudHintEl.classList.toggle("hidden", !visible);
  }

  function syncAudioUI() {
    const { musicVolume, sfxVolume, muted } = Storage.get().settings;
    Audio.initFromSettings(Storage.get().settings);

    const mPct = Math.round(musicVolume * 100);
    const sPct = Math.round(sfxVolume * 100);
    musicVolumeSlider.value = String(mPct);
    musicVolumeValue.textContent = `${mPct}%`;
    sfxVolumeSlider.value = String(sPct);
    sfxVolumeValue.textContent = `${sPct}%`;

    btnToggleMute.textContent = muted ? "Unmute Audio" : "Mute Audio";
    menuMuteBtn.textContent = muted ? "🔇 Sound: OFF" : "🔊 Sound: ON";
    hudMuteIcon.textContent = muted ? "🔇" : "🔊";
  }

  function refreshMenuStats() {
    const save = Storage.get();
    menuProgressChip.textContent = `SECTOR ${save.unlockedLevel} / 5 UNLOCKED`;
    menuTotalScore.textContent = Storage.getTotalCampaignScore().toLocaleString();
    menuClearedCount.textContent = `${Storage.getClearedCount()} / 5`;
    btnStartLabel.textContent =
      save.unlockedLevel > 1 ? `Continue (Level ${save.unlockedLevel})` : "Start Game";
  }

  function renderLevelCards() {
    const save = Storage.get();
    levelsGrid.innerHTML = "";

    LEVELS.forEach((lvl) => {
      const unlocked = lvl.id <= save.unlockedLevel;
      const stars = save.stars[lvl.id] || 0;
      const best = save.highScores[lvl.id] || 0;

      const card = document.createElement("button");
      card.type = "button";
      card.className = `level-card${unlocked ? "" : " locked"}`;
      card.disabled = !unlocked;
      card.dataset.levelId = String(lvl.id);

      const starStr = "★".repeat(stars) + "☆".repeat(3 - stars);

      card.innerHTML = `
        <img src="${lvl.badgeImg}" alt="Level ${lvl.id} Badge" />
        <span class="level-num">Level ${lvl.id}</span>
        <span class="level-name">${lvl.name}</span>
        <span class="level-diff">${lvl.difficulty}</span>
        <span class="level-stars">${unlocked ? starStr : "🔒"}</span>
        <span class="level-best">${unlocked ? `Best: ${best}` : `Clear Lvl ${lvl.id - 1}`}</span>
      `;

      if (unlocked) {
        card.addEventListener("click", () => {
          Audio.unlock();
          Audio.playClick();
          startLevel(lvl.id);
        });
      }

      levelsGrid.appendChild(card);
    });
  }

  function goToMainMenu() {
    appState.screen = "menu";
    appState.game = null;
    setHudVisible(false);
    refreshMenuStats();
    showOverlay("menu");
    Audio.playMusic("menu");
  }

  function openSettings(returnTo) {
    appState.settingsReturnTo = returnTo;
    appState.screen = "settings";
    appState.resetConfirmUntil = 0;
    btnResetProgress.textContent = "Reset Save";
    syncAudioUI();
    showOverlay("settings");
  }

  // =========================================================================
  // GAMEPLAY INITIALIZATION & STATE
  // =========================================================================

  function startLevel(levelId) {
    const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
    const player = new PlayerCaliper();
    const hazards = createLevelHazards(level);

    const parts = [];
    const shards = [];
    for (let i = 0; i < 2; i++) {
      const p = spawnPart(level, "valid");
      p.x = 180 + i * 560;
      parts.push(p);
    }
    for (let i = 0; i < level.maxActiveShards; i++) {
      shards.push(spawnShard(shards));
    }

    appState.game = {
      level,
      time: 0,
      timeLeft: level.duration,
      score: 0,
      combo: 1,
      maxCombo: 1,
      integrity: level.maxIntegrity,
      maxIntegrity: level.maxIntegrity,
      progress: {
        calibrated: 0,
        shards: 0,
        purged: 0,
        coreLocks: 0,
      },
      objDoneFlags: {
        calibrate: false,
        shards: false,
        purge: false,
      },
      player,
      parts,
      shards,
      hazards,
      particles: [],
      rings: [],
      popups: [],
      partSpawnTimer: 0.7,
      shardSpawnTimer: 0.9,
      screenShake: 0,
    };

    input.clampHeld = false;
    appState.screen = "playing";
    showOverlay(null);
    setHudVisible(true);
    hudPurgeHintEl.classList.toggle("hidden", level.id < 2);
    updateHUD();
    Audio.playMusic(level.musicTrack);
  }

  function togglePause() {
    if (appState.screen === "playing") {
      appState.screen = "paused";
      input.clampHeld = false;
      if (appState.game) {
        appState.game.player.isClamping = false;
        document.getElementById("pauseLevelLabel").textContent =
          `Level ${appState.game.level.id} — ${appState.game.level.name}`;
      }
      showOverlay("pause");
    } else if (appState.screen === "paused") {
      appState.screen = "playing";
      showOverlay(null);
    }
  }

  // =========================================================================
  // GAMEPLAY EFFECTS & FEEDBACK HELPERS
  // =========================================================================

  function addBurst(g, x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 170;
      g.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 2 + Math.random() * 3.2,
        color,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.65,
      });
    }
  }

  function addRing(g, x, y, color, maxRadius, duration = 0.42) {
    g.rings.push({
      x,
      y,
      radius: 10,
      maxRadius,
      color,
      life: duration,
      maxLife: duration,
      lineWidth: 3,
    });
  }

  function addPopup(g, x, y, text, color) {
    g.popups.push({
      x: Math.max(70, Math.min(ARENA.width - 70, x)),
      y: Math.max(76, y),
      text,
      color,
      life: 0.95,
      maxLife: 0.95,
    });
  }

  function damagePlayer(g, reasonText) {
    if (g.player.invulnTimer > 0) return;
    g.integrity -= 1;
    g.combo = 1;
    g.player.invulnTimer = 1.25;
    g.player.isClamping = false;
    g.screenShake = 0.35;
    Audio.playFail();
    addBurst(g, g.player.x, g.player.y, "#f87171", 16);
    addRing(g, g.player.x, g.player.y, "#f87171", 70, 0.35);
    addPopup(g, g.player.x, g.player.y - 26, reasonText || "HULL HIT!", "#fca5a5");
    updateHUD();

    if (g.integrity <= 0) {
      triggerGameOver(g, "Hull integrity depleted inside the sector.");
    }
  }

  function checkObjectiveCompletionChimes(g) {
    const obj = g.level.objectives;
    const prog = g.progress;
    if (obj.calibrate > 0 && !g.objDoneFlags.calibrate && prog.calibrated >= obj.calibrate) {
      g.objDoneFlags.calibrate = true;
      Audio.playObjectiveComplete();
      addPopup(g, ARENA.width / 2, 110, "CALIBRATION OBJECTIVE COMPLETE!", "#6ee7b7");
      if (g.hazards.coreBoss && !g.hazards.coreBoss.unlocked) {
        g.hazards.coreBoss.unlocked = true;
        addRing(g, g.hazards.coreBoss.x, g.hazards.coreBoss.y, "#fbbf24", 130, 0.65);
        addPopup(g, g.hazards.coreBoss.x, g.hazards.coreBoss.y - 52, "SOVEREIGN CORE UNLOCKED!", "#fde047");
      }
    }
    if (obj.shards > 0 && !g.objDoneFlags.shards && prog.shards >= obj.shards) {
      g.objDoneFlags.shards = true;
      Audio.playObjectiveComplete();
      addPopup(g, ARENA.width / 2, 134, "ALL SHARDS COLLECTED!", "#7dd3fc");
    }
    if (obj.purge > 0 && !g.objDoneFlags.purge && prog.purged >= obj.purge) {
      g.objDoneFlags.purge = true;
      Audio.playObjectiveComplete();
      addPopup(g, ARENA.width / 2, 158, "SLAG PURGE OBJECTIVE COMPLETE!", "#fde047");
    }
  }

  function isLevelComplete(g) {
    const obj = g.level.objectives;
    const p = g.progress;
    return (
      p.calibrated >= obj.calibrate &&
      p.shards >= obj.shards &&
      p.purged >= obj.purge &&
      p.coreLocks >= obj.coreLocks
    );
  }

  function triggerLevelWin(g) {
    const timeBonus = Math.round(g.timeLeft * 15);
    const shieldBonus = g.integrity * 150;
    const totalScore = g.score + timeBonus + shieldBonus;

    let stars = 1;
    if (g.integrity >= 2 && g.timeLeft >= 18) stars = 2;
    if (g.integrity >= g.maxIntegrity - 1 && g.timeLeft >= 30 && g.maxCombo >= 3) stars = 3;
    else if (g.integrity === g.maxIntegrity && g.timeLeft >= 20) stars = 3;

    const unlockedNew = Storage.recordLevelWin(g.level.id, totalScore, stars);
    Audio.playLevelWin();
    if (unlockedNew) {
      Audio.playLevelUnlock();
    }
    Audio.playMusic("victory");
    setHudVisible(false);

    if (g.level.id === 5) {
      appState.screen = "victory";
      document.getElementById("victoryStars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
      document.getElementById("vicLevelScore").textContent = totalScore.toLocaleString();
      document.getElementById("vicTimeBonus").textContent = `+${timeBonus.toLocaleString()}`;
      document.getElementById("vicMaxCombo").textContent = `x${g.maxCombo}`;
      document.getElementById("vicTotalCampaign").textContent =
        Storage.getTotalCampaignScore().toLocaleString();
      showOverlay("victory");
    } else {
      appState.screen = "complete";
      document.getElementById("completeTitle").textContent = `Level ${g.level.id}: ${g.level.name} Cleared!`;
      document.getElementById("completeStars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
      const unlockBanner = document.getElementById("unlockBanner");
      if (unlockedNew) {
        unlockBanner.textContent = `🔓 UNLOCKED LEVEL ${g.level.id + 1}: ${LEVELS[g.level.id].name.toUpperCase()}!`;
        unlockBanner.classList.remove("hidden");
      } else {
        unlockBanner.classList.add("hidden");
      }
      document.getElementById("sumBaseScore").textContent = g.score.toLocaleString();
      document.getElementById("sumTimeBonus").textContent = `+${timeBonus.toLocaleString()}`;
      document.getElementById("sumShieldBonus").textContent = `+${shieldBonus.toLocaleString()}`;
      document.getElementById("sumMaxCombo").textContent = `x${g.maxCombo}`;
      document.getElementById("sumTotalScore").textContent = totalScore.toLocaleString();
      showOverlay("complete");
    }
  }

  function triggerGameOver(g, reason) {
    appState.screen = "gameover";
    input.clampHeld = false;
    setHudVisible(false);
    Audio.playGameOver();
    Audio.playMusic("gameover");

    document.getElementById("gameOverReason").textContent = reason;
    document.getElementById("overLevelName").textContent = `Level ${g.level.id} — ${g.level.name}`;
    document.getElementById("overScore").textContent = g.score.toLocaleString();
    showOverlay("gameover");
  }

  // =========================================================================
  // CLAMP & PURGE ACTIONS
  // =========================================================================

  function beginClamp() {
    if (appState.screen !== "playing" || !appState.game) return;
    const g = appState.game;
    if (g.player.targetPart) {
      g.player.isClamping = true;
      g.player.clampMm = 68;
      g.player.jawMm = 68;
    } else {
      // Dry clamp feedback with no penalty
      g.player.jawMm = 28;
      Audio.playClick();
    }
  }

  function releaseClamp() {
    if (!appState.game) return;
    const g = appState.game;
    if (!g.player.isClamping || !g.player.targetPart) {
      g.player.isClamping = false;
      return;
    }

    const target = g.player.targetPart;
    const diff = Math.abs(g.player.clampMm - target.targetMm);
    const tol = target.toleranceMm;
    g.player.isClamping = false;

    if (diff <= tol) {
      const isPerfect = diff <= tol * 0.36;
      const pts = (isPerfect ? 250 : 150) * g.combo;
      g.score += pts;
      g.combo += 1;
      if (g.combo > g.maxCombo) g.maxCombo = g.combo;

      Audio.playCalibrate(isPerfect);
      addBurst(g, target.x, target.y, isPerfect ? "#34d399" : "#38bdf8", isPerfect ? 24 : 16);
      addRing(g, target.x, target.y, isPerfect ? "#34d399" : "#38bdf8", 75);
      addPopup(
        g,
        target.x,
        target.y - 24,
        `${isPerfect ? "PERFECT!" : "CALIBRATED!"} +${pts}`,
        isPerfect ? "#6ee7b7" : "#7dd3fc"
      );

      if (target === g.hazards.coreBoss) {
        g.progress.coreLocks += 1;
        target.locksDone = g.progress.coreLocks;
        target.targetMm = 26 + ((target.locksDone * 9) % 18);
        addRing(g, target.x, target.y, "#fbbf24", 150, 0.6);
      } else {
        target.alive = false;
        g.progress.calibrated += 1;
      }

      g.player.targetPart = null;
      checkObjectiveCompletionChimes(g);
      updateHUD();

      if (isLevelComplete(g)) {
        triggerLevelWin(g);
      }
    } else {
      const early = g.player.clampMm > target.targetMm;
      if (target !== g.hazards.coreBoss) {
        target.alive = false;
      }
      g.player.targetPart = null;
      damagePlayer(g, early ? "TOO EARLY!" : "OVER-TORQUE!");
    }
  }

  function triggerPurgePulse() {
    if (appState.screen !== "playing" || !appState.game) return;
    const g = appState.game;
    if (g.player.purgeCooldown > 0) return;

    g.player.purgeCooldown = 0.52;
    Audio.playPurge();
    addRing(g, g.player.x, g.player.y, "#38bdf8", 118, 0.34);
    addBurst(g, g.player.x, g.player.y, "#7dd3fc", 10);

    let purgedAny = false;
    g.parts.forEach((p) => {
      if (p.alive && p.isSlag && Math.hypot(p.x - g.player.x, p.y - g.player.y) <= 122) {
        p.alive = false;
        purgedAny = true;
        const pts = 120 * g.combo;
        g.score += pts;
        g.progress.purged += 1;
        addBurst(g, p.x, p.y, "#fb923c", 20);
        addPopup(g, p.x, p.y - 20, `PURGED! +${pts}`, "#fde047");
      }
    });

    // Gently push nearby plasma mines away
    g.hazards.mines.forEach((m) => {
      const dx = m.x - g.player.x;
      const dy = m.y - g.player.y;
      const d = Math.hypot(dx, dy);
      if (d > 0 && d < 130) {
        m.vx = (dx / d) * 145;
        m.vy = (dy / d) * 145;
      }
    });

    if (purgedAny) {
      checkObjectiveCompletionChimes(g);
      updateHUD();
      if (isLevelComplete(g)) {
        triggerLevelWin(g);
      }
    }
  }

  // =========================================================================
  // UPDATE LOOP & HUD
  // =========================================================================

  function updateHUD() {
    const g = appState.game;
    if (!g) return;
    const { level, progress, integrity, maxIntegrity, score, combo, timeLeft } = g;
    const obj = level.objectives;

    hudLevelPill.textContent = `LVL ${level.id} • ${level.difficulty.toUpperCase()}`;
    hudScore.textContent = score.toLocaleString();

    if (combo > 1) {
      hudComboBox.classList.remove("hidden");
      hudCombo.textContent = `x${combo}`;
    } else {
      hudComboBox.classList.add("hidden");
    }

    const secs = Math.max(0, Math.ceil(timeLeft));
    const mm = String(Math.floor(secs / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");
    hudTimer.textContent = `${mm}:${ss}`;
    hudTimerBox.classList.toggle("low", secs <= 15);

    // Integrity pips
    hudIntegrity.innerHTML = "";
    for (let i = 0; i < maxIntegrity; i++) {
      const pip = document.createElement("span");
      pip.className = `shield-pip${i < integrity ? "" : " lost"}`;
      hudIntegrity.appendChild(pip);
    }

    // Objectives pills
    const pills = [];
    if (obj.calibrate > 0) {
      const done = progress.calibrated >= obj.calibrate;
      pills.push(
        `<span class="obj-pill${done ? " done" : ""}">Parts: ${Math.min(progress.calibrated, obj.calibrate)}/${obj.calibrate}</span>`
      );
    }
    if (obj.shards > 0) {
      const done = progress.shards >= obj.shards;
      pills.push(
        `<span class="obj-pill${done ? " done" : ""}">Shards: ${Math.min(progress.shards, obj.shards)}/${obj.shards}</span>`
      );
    }
    if (obj.purge > 0) {
      const done = progress.purged >= obj.purge;
      pills.push(
        `<span class="obj-pill${done ? " done" : ""}">Purge: ${Math.min(progress.purged, obj.purge)}/${obj.purge}</span>`
      );
    }
    if (obj.coreLocks > 0) {
      const done = progress.coreLocks >= obj.coreLocks;
      pills.push(
        `<span class="obj-pill${done ? " done" : ""}">Core Locks: ${Math.min(progress.coreLocks, obj.coreLocks)}/${obj.coreLocks}</span>`
      );
    }
    hudObjectives.innerHTML = pills.join("");
  }

  function updateGame(dt) {
    const g = appState.game;
    if (!g) return;

    g.time += dt;
    const prevSec = Math.ceil(g.timeLeft);
    g.timeLeft -= dt;
    if (Math.ceil(g.timeLeft) !== prevSec) {
      updateHUD();
    }
    if (g.timeLeft <= 0) {
      g.timeLeft = 0;
      updateHUD();
      triggerGameOver(g, "Sector calibration timer expired!");
      return;
    }

    if (g.screenShake > 0) {
      g.screenShake = Math.max(0, g.screenShake - dt);
    }

    // 1. Update Player
    g.player.update(dt, input);

    // 2. Find nearest target if not currently clamping
    if (!g.player.isClamping) {
      let best = null;
      let bestDist = 66;
      g.parts.forEach((p) => {
        if (!p.alive || p.isSlag) return;
        const d = Math.hypot(p.x - g.player.x, p.y - g.player.y);
        if (d < bestDist) {
          bestDist = d;
          best = p;
        }
      });

      const boss = g.hazards.coreBoss;
      if (boss && boss.unlocked) {
        const d = Math.hypot(boss.x - g.player.x, boss.y - g.player.y);
        if (d < 82) {
          best = boss;
        }
      }
      g.player.targetPart = best;
    } else if (g.player.targetPart) {
      const target = g.player.targetPart;
      if (target !== g.hazards.coreBoss && !target.alive) {
        g.player.isClamping = false;
        g.player.targetPart = null;
      } else {
        // Magnetic alignment assist while clamping
        g.player.x += (target.x - g.player.x) * Math.min(1, dt * 8);
        g.player.y += (target.y - g.player.y) * Math.min(1, dt * 8);

        g.player.clampMm -= g.level.clampSpeed * dt;
        g.player.jawMm = Math.max(6, g.player.clampMm);
        Audio.playClampTick(1 - g.player.clampMm / 70);

        if (g.player.clampMm < target.targetMm - target.toleranceMm - 4) {
          // Over-clamped past tolerance window
          g.player.isClamping = false;
          if (target !== g.hazards.coreBoss) target.alive = false;
          g.player.targetPart = null;
          damagePlayer(g, "OVER-TORQUE!");
          if (appState.screen !== "playing") return;
        }
      }
    }

    // 3. Update & Spawn Parts
    g.partSpawnTimer -= dt;
    if (g.partSpawnTimer <= 0 && g.parts.length < g.level.maxActiveParts) {
      const needPurge = g.progress.purged < g.level.objectives.purge;
      const needCalibrate = g.progress.calibrated < g.level.objectives.calibrate;
      let force = null;
      if (needPurge && g.parts.filter((p) => p.isSlag).length === 0 && Math.random() < 0.55) {
        force = "slag";
      } else if (needCalibrate && g.parts.filter((p) => !p.isSlag).length < 2) {
        force = "valid";
      }
      g.parts.push(spawnPart(g.level, force));
      g.partSpawnTimer = 1.1;
    }

    for (let i = g.parts.length - 1; i >= 0; i--) {
      const p = g.parts[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.rotSpeed * dt;

      if (p.y < ARENA.topY + 18 || p.y > ARENA.bottomY - 18) {
        p.vy *= -1;
        p.y = Math.max(ARENA.topY + 18, Math.min(ARENA.bottomY - 18, p.y));
      }

      if (g.level.partOscillate && !p.isSlag) {
        p.oscPhase += dt * 2.1;
        p.targetMm = p.baseMm + Math.sin(p.oscPhase) * 2.8;
      }

      // Slag collision damage if player flies into it
      if (p.alive && p.isSlag) {
        const dist = Math.hypot(p.x - g.player.x, p.y - g.player.y);
        if (dist < p.radius + g.player.radius - 6) {
          p.alive = false;
          damagePlayer(g, "SLAG BURN!");
          if (appState.screen !== "playing") return;
        }
      }

      if (!p.alive || p.x < -75 || p.x > ARENA.width + 75) {
        if (g.player.targetPart === p) {
          g.player.isClamping = false;
          g.player.targetPart = null;
        }
        g.parts.splice(i, 1);
      }
    }

    // 4. Update & Collect Shards
    g.shardSpawnTimer -= dt;
    if (
      g.shardSpawnTimer <= 0 &&
      g.shards.length < g.level.maxActiveShards &&
      g.progress.shards < g.level.objectives.shards + 3
    ) {
      g.shards.push(spawnShard(g.shards));
      g.shardSpawnTimer = 1.25;
    }

    for (let i = g.shards.length - 1; i >= 0; i--) {
      const s = g.shards[i];
      if (Math.hypot(s.x - g.player.x, s.y - g.player.y) < s.radius + g.player.radius - 4) {
        g.shards.splice(i, 1);
        const pts = 100 * g.combo;
        g.score += pts;
        g.progress.shards += 1;
        Audio.playCollect();
        addBurst(g, s.x, s.y, "#38bdf8", 14);
        addPopup(g, s.x, s.y - 16, `+${pts}`, "#bae6fd");

        if (g.progress.shards % 6 === 0 && g.integrity < g.maxIntegrity) {
          g.integrity += 1;
          addPopup(g, g.player.x, g.player.y - 34, "+1 INTEGRITY!", "#6ee7b7");
        }

        checkObjectiveCompletionChimes(g);
        updateHUD();
        if (isLevelComplete(g)) {
          triggerLevelWin(g);
          return;
        }
      }
    }

    // 5. Update Hazards & Check Collisions
    g.hazards.pylons.forEach((p) => {
      p.cycle = (p.cycle + dt) % p.period;
      p.warning = p.cycle >= 1.4 && p.cycle < 2.5;
      p.active = p.cycle >= 2.5;
      if (p.active && Math.hypot(p.x - g.player.x, p.y - g.player.y) < p.radius + g.player.radius - 8) {
        damagePlayer(g, "ARC SHOCK!");
      }
    });

    g.hazards.lasers.forEach((l) => {
      l.cycle = (l.cycle + dt) % l.period;
      if (l.cycle < 1.3) {
        l.state = "idle";
        l.pos += l.vel * dt;
        if (l.pos < l.minPos || l.pos > l.maxPos) {
          l.vel *= -1;
          l.pos = Math.max(l.minPos, Math.min(l.maxPos, l.pos));
        }
      } else if (l.cycle < 2.5) {
        l.state = "warn";
      } else {
        l.state = "beam";
        const dist = l.horizontal ? Math.abs(g.player.y - l.pos) : Math.abs(g.player.x - l.pos);
        if (dist < g.player.radius - 2) {
          damagePlayer(g, "LASER HIT!");
        }
      }
    });

    g.hazards.crushers.forEach((c) => {
      c.cycle = (c.cycle + dt) % c.period;
      if (c.cycle < 1.6) {
        c.state = "retracted";
        c.currentReach += (18 - c.currentReach) * Math.min(1, dt * 6);
      } else if (c.cycle < 2.8) {
        c.state = "warn";
      } else if (c.cycle < 3.55) {
        c.state = "slam";
        c.currentReach = Math.min(c.maxReach, c.currentReach + 520 * dt);
        const withinX = Math.abs(g.player.x - c.x) < c.width / 2 + g.player.radius - 6;
        const headY = c.fromTop ? 58 + c.currentReach : ARENA.height - 24 - c.currentReach;
        const hitY = c.fromTop ? g.player.y - g.player.radius < headY : g.player.y + g.player.radius > headY;
        if (withinX && hitY) {
          damagePlayer(g, "CRUSHER IMPACT!");
        }
      } else {
        c.state = "retracted";
        c.currentReach = Math.max(18, c.currentReach - 280 * dt);
      }
    });

    g.hazards.mines.forEach((m) => {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.x < ARENA.padX + 16 || m.x > ARENA.width - ARENA.padX - 16) {
        m.vx *= -1;
        m.x = Math.max(ARENA.padX + 16, Math.min(ARENA.width - ARENA.padX - 16, m.x));
      }
      if (m.y < ARENA.topY + 16 || m.y > ARENA.bottomY - 16) {
        m.vy *= -1;
        m.y = Math.max(ARENA.topY + 16, Math.min(ARENA.bottomY - 16, m.y));
      }
      if (Math.hypot(m.x - g.player.x, m.y - g.player.y) < m.radius + g.player.radius - 5) {
        damagePlayer(g, "PLASMA MINE!");
      }
    });

    if (appState.screen !== "playing") return;

    // 6. Update Particles, Rings & Popups
    for (let i = g.particles.length - 1; i >= 0; i--) {
      const pt = g.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= 0.94;
      pt.vy *= 0.94;
      pt.life -= dt;
      if (pt.life <= 0) g.particles.splice(i, 1);
    }

    for (let i = g.rings.length - 1; i >= 0; i--) {
      const r = g.rings[i];
      r.life -= dt;
      const p = 1 - r.life / r.maxLife;
      r.radius = 12 + (r.maxRadius - 12) * p;
      if (r.life <= 0) g.rings.splice(i, 1);
    }

    for (let i = g.popups.length - 1; i >= 0; i--) {
      const pop = g.popups[i];
      pop.y -= 28 * dt;
      pop.life -= dt;
      if (pop.life <= 0) g.popups.splice(i, 1);
    }
  }

  // =========================================================================
  // MAIN ANIMATION LOOP
  // =========================================================================

  function loop(ts) {
    if (appState.lastFrame === 0) appState.lastFrame = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - appState.lastFrame) / 1000));
    appState.lastFrame = ts;
    appState.elapsed += dt;

    if (appState.screen === "playing" && appState.game) {
      updateGame(dt);
    }

    if (appState.game) {
      renderer.renderGame(appState.game);
    } else {
      renderer.renderMenuBackdrop(appState.elapsed);
    }

    requestAnimationFrame(loop);
  }

  // =========================================================================
  // INPUT & BUTTON EVENT LISTENERS
  // =========================================================================

  function handleKeyDown(e) {
    Audio.unlock();
    const k = e.key.toLowerCase();

    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) {
      if (appState.screen === "playing") e.preventDefault();
    }

    if (k === "a" || k === "arrowleft") input.left = true;
    if (k === "d" || k === "arrowright") input.right = true;
    if (k === "w" || k === "arrowup") input.up = true;
    if (k === "s" || k === "arrowdown") input.down = true;

    if (k === " " && !e.repeat && appState.screen === "playing") {
      input.clampHeld = true;
      beginClamp();
    }

    if ((k === "e" || k === "shift") && !e.repeat && appState.screen === "playing") {
      triggerPurgePulse();
    }

    if ((k === "p" || k === "escape") && !e.repeat) {
      if (appState.screen === "playing" || appState.screen === "paused") {
        Audio.playClick();
        togglePause();
      }
    }
  }

  function handleKeyUp(e) {
    const k = e.key.toLowerCase();
    if (k === "a" || k === "arrowleft") input.left = false;
    if (k === "d" || k === "arrowright") input.right = false;
    if (k === "w" || k === "arrowup") input.up = false;
    if (k === "s" || k === "arrowdown") input.down = false;

    if (k === " " && input.clampHeld) {
      input.clampHeld = false;
      releaseClamp();
    }
  }

  function wireEvents() {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", () => {
      input.left = input.right = input.up = input.down = input.clampHeld = false;
    });

    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    canvas.addEventListener("mousedown", (e) => {
      Audio.unlock();
      if (appState.screen !== "playing") return;
      if (e.button === 0) {
        input.clampHeld = true;
        beginClamp();
      } else if (e.button === 2) {
        triggerPurgePulse();
      }
    });
    window.addEventListener("mouseup", (e) => {
      if (e.button === 0 && input.clampHeld) {
        input.clampHeld = false;
        releaseClamp();
      }
    });

    // Main Menu Buttons
    document.getElementById("btnStartGame").addEventListener("click", () => {
      Audio.unlock();
      Audio.playClick();
      startLevel(Storage.get().unlockedLevel);
    });

    document.getElementById("btnLevelSelect").addEventListener("click", () => {
      Audio.unlock();
      Audio.playClick();
      appState.screen = "levels";
      renderLevelCards();
      showOverlay("levels");
    });

    document.getElementById("btnHowToPlay").addEventListener("click", () => {
      Audio.unlock();
      Audio.playClick();
      appState.screen = "how";
      showOverlay("how");
    });

    document.getElementById("btnSettings").addEventListener("click", () => {
      Audio.unlock();
      Audio.playClick();
      openSettings("menu");
    });

    const toggleMuteAction = () => {
      Audio.unlock();
      const cur = Storage.get().settings.muted;
      Storage.updateSettings({ muted: !cur });
      syncAudioUI();
      if (cur) Audio.playClick();
    };

    menuMuteBtn.addEventListener("click", toggleMuteAction);
    document.getElementById("hudMuteBtn").addEventListener("click", toggleMuteAction);
    btnToggleMute.addEventListener("click", toggleMuteAction);

    // Back / Navigation Buttons
    document.getElementById("btnLevelsBack").addEventListener("click", () => {
      Audio.playClick();
      goToMainMenu();
    });

    document.getElementById("btnHowBack").addEventListener("click", () => {
      Audio.playClick();
      goToMainMenu();
    });
    document.getElementById("btnHowDone").addEventListener("click", () => {
      Audio.playClick();
      goToMainMenu();
    });

    document.getElementById("btnSettingsBack").addEventListener("click", () => {
      Audio.playClick();
      if (appState.settingsReturnTo === "pause") {
        appState.screen = "paused";
        showOverlay("pause");
      } else {
        goToMainMenu();
      }
    });

    // Settings Sliders
    musicVolumeSlider.addEventListener("input", (e) => {
      Audio.unlock();
      const val = Number(e.target.value) / 100;
      Storage.updateSettings({ musicVolume: val });
      syncAudioUI();
    });

    sfxVolumeSlider.addEventListener("input", (e) => {
      Audio.unlock();
      const val = Number(e.target.value) / 100;
      Storage.updateSettings({ sfxVolume: val });
      syncAudioUI();
    });
    sfxVolumeSlider.addEventListener("change", () => Audio.playClick());

    btnResetProgress.addEventListener("click", () => {
      Audio.unlock();
      const now = performance.now();
      if (now > appState.resetConfirmUntil) {
        Audio.playClick();
        appState.resetConfirmUntil = now + 3500;
        btnResetProgress.textContent = "Confirm Reset?";
      } else {
        Storage.resetProgress();
        appState.resetConfirmUntil = 0;
        btnResetProgress.textContent = "Progress Cleared!";
        Audio.playPurge();
        refreshMenuStats();
        renderLevelCards();
      }
    });

    // HUD & Pause Controls
    document.getElementById("hudPauseBtn").addEventListener("click", () => {
      Audio.playClick();
      togglePause();
    });
    document.getElementById("hudRestartBtn").addEventListener("click", () => {
      Audio.playClick();
      if (appState.game) startLevel(appState.game.level.id);
    });
    document.getElementById("btnResumeGame").addEventListener("click", () => {
      Audio.playClick();
      togglePause();
    });
    document.getElementById("btnPauseRestart").addEventListener("click", () => {
      Audio.playClick();
      if (appState.game) startLevel(appState.game.level.id);
    });
    document.getElementById("btnPauseSettings").addEventListener("click", () => {
      Audio.playClick();
      openSettings("pause");
    });
    document.getElementById("btnPauseMenu").addEventListener("click", () => {
      Audio.playClick();
      goToMainMenu();
    });

    // Level Complete Buttons
    document.getElementById("btnNextLevel").addEventListener("click", () => {
      Audio.playClick();
      if (appState.game) {
        const nextId = Math.min(5, appState.game.level.id + 1);
        startLevel(nextId);
      }
    });
    document.getElementById("btnCompleteReplay").addEventListener("click", () => {
      Audio.playClick();
      if (appState.game) startLevel(appState.game.level.id);
    });
    document.getElementById("btnCompleteMenu").addEventListener("click", () => {
      Audio.playClick();
      goToMainMenu();
    });

    // Victory Buttons
    document.getElementById("btnVictoryReplay").addEventListener("click", () => {
      Audio.playClick();
      startLevel(5);
    });
    document.getElementById("btnVictoryLevels").addEventListener("click", () => {
      Audio.playClick();
      appState.screen = "levels";
      appState.game = null;
      renderLevelCards();
      showOverlay("levels");
      Audio.playMusic("menu");
    });
    document.getElementById("btnVictoryMenu").addEventListener("click", () => {
      Audio.playClick();
      goToMainMenu();
    });

    // Game Over Buttons
    document.getElementById("btnGameOverRetry").addEventListener("click", () => {
      Audio.playClick();
      if (appState.game) startLevel(appState.game.level.id);
    });
    document.getElementById("btnGameOverLevels").addEventListener("click", () => {
      Audio.playClick();
      appState.screen = "levels";
      appState.game = null;
      renderLevelCards();
      showOverlay("levels");
      Audio.playMusic("menu");
    });
    document.getElementById("btnGameOverMenu").addEventListener("click", () => {
      Audio.playClick();
      goToMainMenu();
    });
  }

  function init() {
    syncAudioUI();
    refreshMenuStats();
    renderLevelCards();
    wireEvents();
    Audio.playMusic("menu");
    requestAnimationFrame(loop);
  }

  init();
})(window);
