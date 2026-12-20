# G0955: Cobalt Caliper — Sound Effects Design

This document explains how sound effects (SFX) work in **Cobalt Caliper** in simple, beginner-friendly English. Every sound method and audio file listed here is verified against [js/audio.js](../js/audio.js) and `assets/sounds/`, and any unimplemented sound ideas are clearly labeled as **Planned / Not Yet Implemented**.

---

## 1. Introduction to Sound Effects in the Game

**Cobalt Caliper** uses an original **Web Audio API** sound engine (`CobaltAudio` in [js/audio.js](../js/audio.js)) to synthesize crisp sound effects in real time without needing internet access or external audio servers. All 16 matching synthesized `.wav` assets (`sfx_*.wav` and `bgm_*.wav`) are also stored locally inside `assets/sounds/`.

Players can control sound effects independently from background music in **Settings** (`SFX Volume` slider from `0%` to `100%`) or silence all audio at once using **Mute / Unmute**.

---

## 2. Purpose of Sound Effects

Sound effects make the game feel responsive and help players react faster without taking their eyes off the caliper:

- **Confirm UI Actions**: Let players hear button clicks and volume changes immediately.
- **Guide Precision Timing**: Rising servo ticks tell you how tightly the caliper jaws are closing.
- **Signal Success or Danger**: Distinct positive chimes vs. descending warning crunches tell you right away if a measurement passed or failed.
- **Celebrate Milestones**: Special fanfare sounds mark completed objectives, unlocked levels, victory, and game over.

---

## 3. Main Menu Sound Effects

- **Implemented**:
  - Clicking **Start Game**, **Level Selection**, **How to Play**, **Settings**, or unmuting **Sound ON/OFF** plays `playClick()`.
  - Unlocking audio on the first click or keypress also starts the calm `88 BPM` Main Menu ambient synth track (`Audio.playMusic("menu")`).
- **Planned / Not Yet Implemented**:
  - Hover sound effects when sliding the mouse over menu buttons without clicking are **Planned / Not Yet Implemented**.

---

## 4. Button Click Sounds

- **Implemented (`playClick`)**:
  - Generates a short, clean triangle-wave chirp rising from `840 Hz` to `1260 Hz` over `0.065` seconds.
  - Plays on every UI button across the Main Menu, Level Selection, How to Play, Settings (including when releasing the SFX Volume slider), HUD Pause/Restart/Mute icons, Pause Screen, Level Complete, Victory, and Game Over screens—as well as when dry-clamping in empty space.
  - Corresponding asset file: `assets/sounds/sfx_click.wav`.

---

## 5. Caliper Measurement Sounds

- **Implemented**:
  - **Caliper Flight (`playMove`)**: Soft sine thruster pulse (`190 Hz → 250 Hz`, `0.055s`, throttled to every `140ms`) while moving with `WASD` or Arrow Keys (`sfx_move.wav`).
  - **Closing Jaws (`playClampTick`)**: Rising triangle-wave servo tick (`320 Hz + progress × 460 Hz`, throttled to every `75ms`) as `clampMm` decreases, creating rising audio tension as you approach the Tolerance Band.
  - **Successful Calibration (`playCalibrate`)**: Clean two-note lock chime (`523.25 Hz` triangle → `783.99–1046.5 Hz` sine). Landing a **`PERFECT!`** clamp adds a third bright sparkle tone (`1318.5–1567.98 Hz`).
  - **Failed Clamp (`playFail`)**: Harsh descending sawtooth (`240 → 110 Hz`) and square (`160 → 85 Hz`) warning crunch when releasing `TOO EARLY!` or hitting `OVER-TORQUE!` (`sfx_fail.wav`).

---

## 6. Part Sorting Sounds

- **Implemented**:
  - **Calibrating Valid Parts**: Plays `playCalibrate(isPerfect)`.
  - **Purging Defective Slag (`playPurge`)**: Plays an electromagnetic zap-whoosh (`540 → 140 Hz` sawtooth layered with `920 → 320 Hz` triangle) when firing the Purge Pulse with `E`, `Shift`, or Right Click.
  - **Collecting Cobalt Shards (`playCollect`)**: Plays a bright crystalline arpeggio (`660 → 880 Hz`, then `987.77 → 1318.5 Hz`) (`sfx_collect.wav`).
- **Planned / Not Yet Implemented**:
  - Separate mechanical "Pass Bin" vs. "Reject Bin" drop-off clunk sounds are **Planned / Not Yet Implemented**.

---

## 7. Barrier Phase Sound Effects

- **Implemented**:
  - Taking a hit from a Red-phase hazard (**Laser Hit**, **Arc Shock**, **Crusher Impact**, or **Plasma Mine**) triggers `playFail()`.
  - Knocking Plasma Mines away with the cyan Purge Pulse triggers `playPurge()`.
- **Planned / Not Yet Implemented**:
  - Dedicated warning beeps or electric hums when lasers, pylons, or crushers enter their **Amber Warning** or **Red Active** phases are **Planned / Not Yet Implemented** (in the current build, barrier warnings are visual telegraphs).

---

## 8. Magnetic Ore Tremor Sounds

- **Implemented**:
  - There is currently **no separate dedicated tremor rumble sound effect** in [js/audio.js](../js/audio.js).
  - Instead, impact events that trigger `screenShake` play `playFail()`, and electromagnetic Purge Pulses play `playPurge()`.
- **Planned / Not Yet Implemented**:
  - A low-frequency seismic rumble or pulsing magnetic hum for periodic underground ore tremor events is **Planned / Not Yet Implemented**.

---

## 9. Level Completion Sounds

- **Implemented**:
  - **Sub-Objective Complete (`playObjectiveComplete`)**: A 3-note uplifting chime (`523.25 → 659.25 → 1046.5 Hz`) plays whenever you finish a level's `Parts`, `Shards`, or `Purge` quota (`sfx_objective.wav`).
  - **Level Cleared (`playLevelWin`)**: A bright 5-note rising fanfare (`523.25, 659.25, 783.99, 1046.5, 1318.5 Hz`) plays when all objectives are met (`sfx_win.wav`).
  - **New Sector Unlocked (`playLevelUnlock`)**: When clearing a level unlocks the next sector (`1 → 2` up to `5`), a shimmering 5-note crystal unlock arpeggio (`440, 554.37, 659.25, 880, 1108.73 Hz`) plays right alongside the win fanfare (`sfx_unlock.wav`).

---

## 10. Game Over and Victory Sounds

- **Victory**:
  - Clearing Level 5 triggers `playLevelWin()` and switches the continuous background music to `Audio.playMusic("victory")`—an uplifting `118 BPM` major-key victory loop (`assets/sounds/bgm_victory.wav`).
- **Game Over**:
  - Running out of Hull Integrity or time triggers `playGameOver()`—four slow descending notes (`392.0 → 349.23 → 311.13 → 261.63 Hz`, `sfx_gameover.wav`)—and switches background music to `Audio.playMusic("gameover")`, a moody `76 BPM` ambient loop (`assets/sounds/bgm_gameover.wav`).
