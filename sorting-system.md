# G0955: Cobalt Caliper — Part Sorting System

This document explains how part sorting and inspection work in **Cobalt Caliper** in simple, beginner-friendly English. Everything below describes the actual sorting rules implemented in [js/entities.js](../js/entities.js), [js/levels.js](../js/levels.js), and [js/main.js](../js/main.js), with future ideas clearly separated as **Planned / Not Yet Implemented**.

---

## 1. Introduction to the Part Sorting System

In **Cobalt Caliper**, incoming items travel across each underground inspection chamber from the left and right edges (`spawnPart`). Instead of accepting everything blindly, the player acts as a live inspector—separating **valid cobalt-alloy parts** (which must be measured and calibrated) from **defective slag cores** (which must be purged before they cause damage).

*(Note: In the current playable build, sorting happens directly through **Calibrate vs. Purge** actions in the arena rather than dropping objects into separate containers.)*

---

## 2. Purpose of Sorting in the Game

The sorting and inspection system gives meaning to every movement in the chamber:

- **Approve Valid Alloys**: Measure good cobalt-alloy parts accurately to complete each sector's `Parts` objective.
- **Eliminate Defective Slag**: Identify unstable red-orange slag cores and vaporize them with the Purge Pulse to complete `Purge` objectives and keep the chamber safe.
- **Reward Precision**: Accurate sorting builds combo multipliers (`x2`, `x3`, ...) and protects Hull Integrity shields.

---

## 3. Incoming Cobalt-Alloy Parts

When `spawnPart(level)` creates an incoming object, it belongs to one of two groups:

- **Valid Cobalt-Alloy Parts (`isSlag: false`)**:
  - Level 1: **Cobalt Ingots** (`shape: "ingot"`)
  - Level 2: **Alloy Cylinders** (`shape: "cylinder"`)
  - Level 3: **Cryo Precision Gears** (`shape: "gear"`)
  - Level 4: **Tectonic Cores** (`shape: "octacore"`)
  - Level 5: **Master Artifacts** (`shape: "artifact"`), plus the central **Sovereign Core** (`coreBoss`)
- **Defective Slag Cores (`isSlag: true`)**:
  - Unstable, overheated waste cores that spawn in Levels 2–5 according to each level's `slagRate` (`0.35`, `0.18`, `0.36`, and `0.3`).

---

## 4. Width Measurement Requirements

- Every valid incoming part is assigned a base width (`baseMm`) between `22.0 mm` and `46.0 mm` (rounded to `0.5 mm` increments) and a level-specific `toleranceMm`.
- In Levels 3, 4, and 5 (`partOscillate: true`), a valid part's target width shifts dynamically by `±2.8 mm` (`baseMm + Math.sin(oscPhase) * 2.8`), so players must read the live width while clamping.
- Defective Slag Cores do **not** require millimeter clamping—in fact, the caliper's auto-targeting skips them (`if (!p.alive || p.isSlag) return;`) because they must be purged, not clamped.

---

## 5. Correct Width Tolerance

A part passes width inspection when the player releases **`Space`** or **Left Click** with `Math.abs(clampMm - targetMm) <= toleranceMm`:

- **Perfect Calibration** (`diff <= toleranceMm * 0.36`): Awards **`250 × combo`** points and shows `PERFECT!`.
- **Standard Calibration** (`diff <= toleranceMm`): Awards **`150 × combo`** points and shows `CALIBRATED!`.
- Both outcomes advance the `Parts` objective (or `Core Locks` on Level 5's Sovereign Core) and increase the score combo by `+1`.

---

## 6. Incorrect Width Tolerance

A part fails width inspection when `Math.abs(clampMm - targetMm) > toleranceMm` or when held past `targetMm - toleranceMm - 4`:

- **Released Too Early (`TOO EARLY!`)**: The caliper jaws stopped before reaching the Cobalt Tolerance Band.
- **Clamped Too Far (`OVER-TORQUE!`)**: The jaws closed past the Tolerance Band.
- **Result**: The part shatters (normal parts are removed), the score **combo resets to `x1`**, and the player loses **`1` Hull Integrity shield**.

---

## 7. Sorting Categories

### Currently Implemented Categories
In the playable game right now, objects are handled across **three clear interactive categories**:

1. **Valid Parts (`CALIBRATE`)**: Smooth cobalt/indigo/cyan/gold parts showing a millimeter label (`XX.Xmm`). Measure with **`Space`** or **Left Click**.
2. **Defective Slag (`PURGE`)**: Jagged red-orange `SLAG [E]` cores. Destroy with the **Purge Pulse** (**`E`**, **`Shift`**, or **Right Click**) for **`120 × combo`** points.
3. **Cobalt Shards (`COLLECT`)**: Spinning blue diamond crystals. Fly through them to collect **`100 × combo`** points (every `6` shards restores `+1` Hull Integrity).

### Planned / Not Yet Implemented Categories
- Physical **Pass Bin vs. Reject Bin** drop-off containers.
- Separate sorting chutes for **Oversized** vs. **Undersized** parts.
- Multi-tier quality grades (such as Grade A / Grade B / Scrap bins) or drag-and-drop bin sorting.

---

## 8. How Players Identify the Correct Parts

Players can tell valid parts from defective slag within a split second using three visual cues:

- **Shape & Colour**:
  - *Valid Parts* have clean geometric shapes (bars, cylinders, gears, octagons) in cool cobalt, sky-blue, cyan, indigo, or gold colours.
  - *Defective Slag* has a jagged 10-point crimson-and-orange body (`#991b1b` / `#fb923c`) that pulses continuously.
- **Label Underneath**:
  - *Valid Parts* display their millimeter target (e.g., `38.5mm`).
  - *Defective Slag* displays `SLAG [E]` in bright yellow.
- **Targeting Bracket**:
  - Approaching a valid part snaps a dashed cyan target ring around it, signaling it is safe to clamp.

---

## 9. Importance of Sorting Accuracy

- **Avoiding Slag Burns**: Flying directly into an unpurged Slag Core triggers **`SLAG BURN!`**, costing `1` Hull Integrity shield and resetting your combo.
- **Avoiding Bad Clamps**: Miscalibrating valid parts also costs `1` shield and breaks your combo streak.
- **Beating the Timer**: When a needed part or slag core drifts off the screen (`x < -75` or `x > 1035`), it disappears and you must wait for the next spawn—so spotting and handling the right targets quickly helps you finish before the countdown hits `00:00`.

---

## 10. How Sorting Connects with the Five Game Levels

Each of the 5 levels in [js/levels.js](../js/levels.js) gradually expands what the player must inspect, purge, and collect:

1. **Level 1 — Shallow Vein Bay (`Beginner`)**:
   - *Sorting Focus*: Calibrate `5` Cobalt Ingots (`±7.5 mm`) and collect `5` Shards. `slagRate` is `0`, so beginners focus purely on learning width calibration.
2. **Level 2 — Magnetic Conveyor Shaft (`Easy`)**:
   - *Sorting Focus*: Calibrate `6` Alloy Cylinders (`±6.0 mm`), collect `6` Shards, and **Purge `3` Slag Cores** (`slagRate: 0.35`). Introduces active valid-vs-slag sorting!
3. **Level 3 — Cryo-Vernier Vault (`Medium`)**:
   - *Sorting Focus*: Calibrate `8` oscillating Cryo Gears (`±4.8 mm`) and collect `8` Shards. Slag still spawns occasionally (`slagRate: 0.18`) as a hazard you can dodge or purge.
4. **Level 4 — Tectonic Forge Core (`Hard`)**:
   - *Sorting Focus*: Calibrate `9` fast oscillating Tectonic Cores (`±3.9 mm`), collect `9` Shards, and **Purge `4` Volatile Slag Cores** (`slagRate: 0.36`) amid crushers and mines.
5. **Level 5 — The Sovereign Singularity (`Final Challenge`)**:
   - *Sorting Focus*: Calibrate `8` oscillating Master Artifacts (`±3.3 mm`), collect `10` Shards, **Purge `3` Slag Cores** (`slagRate: 0.3`), and then unlock and complete **`3` Sovereign Core Locks** (`±2.9 mm`) for Grand Victory.
