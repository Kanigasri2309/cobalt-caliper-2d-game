# G0955: Cobalt Caliper — Gameplay Testing Checklist

This manual QA checklist helps you test every screen, button, level, sound, and control in **Cobalt Caliper** from start to finish. All checkboxes start unchecked (`- [ ]`) so you can tick them off as you verify each feature in a browser.

---

## 1. Introduction to Game Testing

Game testing makes sure every button works, all 5 levels can be played and completed smoothly, audio plays without glitches, progress saves properly, and no errors appear in the browser console (`F12` → Console).

### Pre-Test Setup
- [ ] Open `index.html` directly from File Explorer (or via a local server) on a Windows laptop.
- [ ] Open Browser DevTools (`F12` → **Console** tab) and confirm there are zero JavaScript errors or failed file loads.

---

## 2. Main Menu Testing

- [ ] Confirm the `cobalt-logo.svg` emblem floats smoothly and the **COBALT CALIPER** title displays cleanly.
- [ ] Confirm the top bar shows `SECTOR 1 / 5 UNLOCKED` (on a fresh save) and the **🔊 Sound: ON / OFF** toggle button.
- [ ] Confirm **Start Game**, **Level Selection**, **How to Play**, and **Settings** buttons are visible, clickable, and styled without overlapping text.
- [ ] Confirm the footer displays **Best Campaign Score** and **Sectors Cleared** (`0 / 5` on a fresh save).
- [ ] Click **How to Play**, verify controls and hazard legend are readable, and return to the Main Menu via **← Back** or **Ready to Calibrate**.
- [ ] Click **Settings**, verify sliders and buttons display cleanly, and return via **← Back**.

---

## 3. Start Game Button Testing

- [ ] On a fresh save, confirm the primary button reads **Start Game** and launches **Level 1 — Shallow Vein Bay** when clicked.
- [ ] After unlocking Level 2 or higher, return to the Main Menu and confirm the button updates to **Continue (Level X)** and launches the highest unlocked level.

---

## 4. Level Selection Testing

- [ ] Click **Level Selection** from the Main Menu and verify all 5 sector cards appear (*Shallow Vein Bay*, *Magnetic Conveyor Shaft*, *Cryo-Vernier Vault*, *Tectonic Forge Core*, *The Sovereign Singularity*).
- [ ] On a fresh save, verify Level 1 is unlocked and Levels 2–5 show the lock icon (`🔒`) and are disabled.
- [ ] Click Level 1 card and confirm it starts Level 1 immediately.
- [ ] After clearing a level, revisit **Level Selection** and verify the newly unlocked level card is enabled and previous high scores and star ratings (`★`) are shown.
- [ ] Verify the **← Main Menu** button returns cleanly to the Main Menu.

---

## 5. Gameplay Screen Testing

- [ ] Confirm the top HUD displays the Level badge (e.g., `LVL 1 • BEGINNER`), Hull Integrity shield pips, live Objective pills (`Parts`, `Shards`, `Purge`, `Core Locks`), `SCORE`, `TIME`, and Mute/Restart/Pause icon buttons.
- [ ] Confirm the bottom control hint bar is visible (`WASD` / `Arrows`, `Space` / `Click`, `P` Pause) and shows `E` / `Shift` Purge hint starting in Level 2.
- [ ] Confirm the countdown timer ticks down accurately and pulses red when `15` seconds or less remain.
- [ ] Verify each of the 5 levels loads its unique background theme, parts, and hazards:
  - [ ] **Level 1 (Shallow Vein Bay)**: `4` shields, horizontal inspection tracks, Cobalt Ingots (`±7.5 mm`).
  - [ ] **Level 2 (Magnetic Conveyor Shaft)**: `3` shields, dual magnetic chevron lanes, Alloy Cylinders, `SLAG [E]`, `2` Arc Pylons.
  - [ ] **Level 3 (Cryo-Vernier Vault)**: Ice corner facets, oscillating Cryo-Gears, `1` Arc Pylon, `2` Sweeping Lasers.
  - [ ] **Level 4 (Tectonic Forge Core)**: Pulsing orange magma vents, oscillating Octacores, `1` Laser, `2` Hydraulic Crushers, `2` Plasma Mines, `SLAG [E]`.
  - [ ] **Level 5 (The Sovereign Singularity)**: Rotating golden singularity rings, Master Artifacts, `2` Lasers, `1` Crusher, `3` Plasma Mines, and central shielded Sovereign Core (`3` Core Locks after artifacts).

---

## 6. Keyboard and Mouse Control Testing

- [ ] Test **`W`, `A`, `S`, `D`** movement in all 8 directions (including diagonals) and confirm the caliper tilts and leaves an ion trail.
- [ ] Test **`Arrow Up`, `Arrow Down`, `Arrow Left`, `Arrow Right`** movement and confirm the browser page does not scroll.
- [ ] Test holding and releasing **`Space`** to clamp, and confirm **`Left Click`** (hold & release on Canvas) performs the same clamp action.
- [ ] Test **`E`**, **`Shift`**, and **`Right Click`** on Canvas to fire the cyan Purge Pulse (and verify browser context menu does not pop up on Canvas).
- [ ] Confirm switching focus away from the browser tab (`blur`) resets held movement/clamp keys cleanly.

---

## 7. Caliper Measurement Testing

- [ ] Fly near a valid Cobalt Part and confirm a dashed cyan targeting ring snaps around it.
- [ ] Hold `Space` / `Left Click` and verify the `0–70 mm` **Vernier Clamp Gauge** appears, the needle slides smoothly, and the caliper jaws close visually.
- [ ] Release inside the outer Tolerance Band and verify **`CALIBRATED!`** (`+150 × combo`) triggers with cyan particles.
- [ ] Release near the white center line (inner `36%`) and verify **`PERFECT!`** (`+250 × combo`) triggers with emerald-green particles.
- [ ] Release before the band and verify **`TOO EARLY!`** reduces Hull Integrity by `1` and resets combo to `x1`.
- [ ] Hold past the band and verify **`OVER-TORQUE!`** reduces Hull Integrity by `1` and resets combo to `x1`.
- [ ] In Levels 3–5, confirm part millimeter targets subtly oscillate (`±2.8 mm`) while drifting.

---

## 8. Part Sorting Testing

- [ ] Confirm flying through a spinning **Cobalt Shard** collects it (`+100 × combo`) and advances the `Shards` objective pill.
- [ ] Confirm collecting `6` Cobalt Shards restores `+1` Hull Integrity when below max shields (`+1 INTEGRITY!`).
- [ ] In Levels 2, 4, and 5, confirm firing the Purge Pulse (`E` / `Shift` / `Right Click`) near a red-orange **`SLAG [E]`** core destroys it (`PURGED! +120 × combo`) and updates the `Purge` objective pill.
- [ ] Confirm touching an unpurged Slag Core causes **`SLAG BURN!`** (`-1` shield, combo reset).
- [ ] Confirm firing the Purge Pulse near patrolling Plasma Mines pushes them away.

---

## 9. Sound and Music Testing

- [ ] Click any menu button to unlock Web Audio and confirm calm **Main Menu** background music begins looping smoothly.
- [ ] Confirm distinct background music tracks play continuously for **Levels 1–5**, **Victory**, and **Game Over**.
- [ ] Confirm sound effects play for: button clicks, caliper flight movement, rising clamp ticks, shard collection, calibration (`CALIBRATED!` / `PERFECT!`), slag purge, objective completion chime, level win, level unlock, hull hit/fail, and game over.
- [ ] In **Settings**, drag the **Background Music Volume** and **Sound Effects Volume** sliders (`0%–100%`) and verify volume changes immediately.
- [ ] Test **Mute / Unmute** from the Main Menu, Settings, and in-game HUD, and confirm all three mute buttons stay synchronized.
- [ ] Reload the page and verify saved audio settings (`musicVolume`, `sfxVolume`, `muted`) persist.

---

## 10. Pause and Resume Testing

- [ ] During gameplay, press **`P`**, press **`Escape`**, and click the HUD **Pause (`⏸`)** button—confirm each opens **Calibration Paused** and freezes movement, hazards, and the countdown timer.
- [ ] Click **▶ Resume Game** (and test pressing `P` / `Esc` again) and verify gameplay resumes seamlessly.
- [ ] From Pause, click **⚙ Settings**, adjust a slider, click **← Back**, and verify it returns to the Pause screen rather than the Main Menu.
- [ ] From Pause, test **↻ Restart Level** and verify the level resets cleanly (time, shields, score, objectives).
- [ ] From Pause, test **Main Menu** and verify it returns to the Main Menu and switches back to menu music.
- [ ] Test the HUD **Restart (`↻`)** icon button during active play.

---

## 11. Game-Over Screen Testing

- [ ] Deplete all Hull Integrity shields on a level and verify the **Game Over** screen appears with reason `"Hull integrity depleted inside the sector."`, Sector name, and Score Reached.
- [ ] Let the countdown timer reach `00:00` and verify **Game Over** triggers with reason `"Sector calibration timer expired!"`.
- [ ] Confirm Game Over SFX and `gameover` background music play.
- [ ] Test **↻ Retry Level**, **Level Select**, and **Main Menu** buttons on the Game Over screen.

---

## 12. Victory Screen Testing

- [ ] Complete all objectives in Level 1 and confirm the **Level Complete** modal shows star rating (`★`), `🔓 UNLOCKED LEVEL 2` banner, Calibration Score, Time Bonus, Integrity Bonus, Max Combo, and Total Level Score.
- [ ] Test **Next Level →**, **↻ Replay**, and **Main Menu** on the Level Complete screen.
- [ ] Complete all objectives + `3` Sovereign Core Locks in **Level 5** and confirm the **Grand Victory!** screen displays final stars, Final Level Score, Time Bonus, Max Combo, and Total Campaign Score.
- [ ] Test **↻ Replay Finale**, **Level Select**, and **Main Menu** on the Grand Victory screen.
- [ ] Reload the browser and verify unlocked levels, stars, and high scores remain saved (and test **Reset Save** → **Confirm Reset?** in Settings to confirm progress resets cleanly).

---

## 13. Browser Display Testing

- [ ] Test on a standard laptop screen (e.g., `1366 × 768` and `1920 × 1080`) and resize the browser window to confirm the 16:9 `.stage-frame` scales cleanly without clipping or scrollbars.
- [ ] Test **F11** browser fullscreen mode and confirm the game centers cleanly.
- [ ] Test in at least two browsers available on Windows (such as **Microsoft Edge**, **Google Chrome**, or **Mozilla Firefox**).

---

## 14. Overall Game Performance Testing

- [ ] Play through all 5 levels from start to finish and confirm frame rate stays smooth during particle bursts, shockwave rings, lasers, crushers, and mines.
- [ ] Confirm there is no noticeable audio stutter or lag when restarting levels multiple times.
- [ ] Disconnect from Wi-Fi / internet and confirm `index.html` launches and plays completely offline with zero missing assets or console errors.
