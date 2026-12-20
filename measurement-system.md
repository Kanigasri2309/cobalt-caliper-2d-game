# G0955: Cobalt Caliper — Caliper Measurement System

This document explains how the vernier caliper measurement system works in **Cobalt Caliper** in simple, beginner-friendly English. Every number and rule described below matches what is actually implemented in [js/entities.js](../js/entities.js), [js/levels.js](../js/levels.js), [js/renderer.js](../js/renderer.js), and [js/main.js](../js/main.js), and planned ideas are clearly labeled.

---

## 1. Introduction to the Vernier Caliper

A **vernier caliper** is a precision measuring tool used in engineering and metalworking to measure the exact width, thickness, or diameter of an object down to fractions of a millimeter (`mm`).

**Cobalt Caliper** turns that real-world measuring tool into an interactive 2D arcade mechanic: instead of clicking an answer from a menu, you fly the caliper onto moving parts, close the jaws in real time, and release at the right millimeter width.

---

## 2. Purpose of the Caliper in the Game

The Cobalt Caliper is the player's primary tool for completing every sector:

- **Inspect & Calibrate Parts**: Measure incoming cobalt ingots, alloy cylinders, cryo-gears, tectonic cores, and master artifacts within each level's millimeter tolerance.
- **Stabilize the Sovereign Core**: Complete 3 precision locks on the central boss core in Level 5 to finish the campaign.
- **Build Score & Combos**: Accurate measurements keep your combo multiplier rising and help earn **3-Star** level ratings.

---

## 3. Main Scale Explanation

- **In Real Life**: The main scale is the long ruler beam marked in centimeters and millimeters (`1 mm` steps).
- **In Cobalt Caliper (Implemented)**:
  - The character's top silver beam displays evenly spaced dark ruler tick marks (`-18` to `+18` pixels in `_drawPlayer`), and the bottom border of the arena also shows a decorative ruler scale (`_drawVernierFrame`).
  - During measurement (`_drawClampGauge`), the game draws a horizontal **`0–70 mm` track** (`maxMm = 70`) that acts as the active measurement scale.
- **Planned / Not Yet Implemented**:
  - Numbered centimeter/millimeter markings printed directly on the flying caliper's beam that you have to squint at and read manually are **Planned / Not Yet Implemented**—the game uses the clear `0–70 mm` gauge bar above the part so fast gameplay stays easy to read.

---

## 4. Vernier Scale Explanation

- **In Real Life**: A vernier scale is a small sliding secondary scale that lines up with the main scale to read decimal fractions (such as `0.1 mm` or `0.5 mm`).
- **In Cobalt Caliper (Implemented)**:
  - When clamping, the **Vernier Clamp Gauge** shows a live sliding needle moving across the `0–70 mm` track, a shrinking circular guide ring around the part, and a decimal millimeter readout (`clampMm.toFixed(1)mm / targetMm.toFixed(1)mm` in `0.1 mm` steps).
  - The glowing **Cobalt Tolerance Band** marks the exact target range on the track, with a crisp white line at the exact center (`targetMm`).
- **Planned / Not Yet Implemented**:
  - A manual **two-scale vernier coincidence puzzle** (where players line up sliding `0–10` vernier ticks against main-scale ticks and type or calculate the reading) is **Planned / Not Yet Implemented**.

---

## 5. Fixed Jaw and Movable Jaw

In `_drawPlayer` ([js/renderer.js](../js/renderer.js)), the caliper has two downward-pointing jaws whose visual spacing updates smoothly from `player.jawMm`:

- **Fixed Left Jaw**: Drawn in metallic slate gray (`#94a3b8`) on the left side of the beam. It serves as the stationary reference jaw.
- **Movable (Sliding) Right Jaw**: Drawn in the level's bright accent colour (`#38bdf8` cyan in Level 1, shifting per level) with an ice-blue outline (`#e0f2fe`).
- **How They Move**:
  - In normal flight, the jaws stay open around `66–68 mm`.
  - When clamping, `player.jawMm` shrinks alongside `player.clampMm`, sliding the right jaw smoothly inward (`jawGap = 6 + (player.jawMm / 70) * 18`) while a dashed laser line connects the two tips.

---

## 6. Measuring Incoming Cobalt-Alloy Parts

Measuring a part follows 5 clear steps in the game code:

1. **Part Width Generation**: Valid parts spawn with a `baseMm` width between `22.0 mm` and `46.0 mm` (rounded to `0.5 mm` steps in `spawnPart`).
2. **Dynamic Size Oscillation (Levels 3–5)**: When `partOscillate` is active (Levels 3, 4, and 5), the target width gently breathes in and out by `±2.8 mm` (`baseMm + Math.sin(oscPhase) * 2.8`), requiring real-time timing.
3. **Proximity Lock**: Fly within `66` pixels of a valid part (`82` pixels for the unlocked Sovereign Core) to highlight it as `player.targetPart`.
4. **Clamping Down**: Hold **`Space`** or **Left Click**. `clampMm` starts at `68 mm` and decreases smoothly at the level's `clampSpeed` (`38 mm/s` in Level 1 up to `58 mm/s` in Level 5) while magnetic assist gently centers the caliper on the part.
5. **Releasing to Measure**: Let go of **`Space`** or **Left Click** when the moving needle enters the glowing Tolerance Band (`IN ZONE - RELEASE!` or `PERFECT! RELEASE!`).

*(In Level 5, the **Sovereign Core** starts at `36.0 mm` and changes target width after each lock via `26 + ((locksDone * 9) % 18)` until all 3 locks are complete.)*

---

## 7. Understanding Width Measurements

- All part sizes and caliper jaw openings are measured in **millimeters (`mm`)** on a **`0` to `70 mm`** range.
- Every valid specimen displays its current target width directly beneath it (for example, `34.5mm`).
- While clamping, the text above the gauge bar updates every frame to show your current jaw width compared to the target width (e.g., `44.2mm / 34.5mm`), then flashes `IN ZONE - RELEASE!` or `PERFECT! RELEASE!` as soon as the needle enters the valid range.

---

## 8. Exact Width Tolerance Concept

In manufacturing and in **Cobalt Caliper**, **tolerance** is how far your measurement is allowed to differ from the exact target width (`diff = Math.abs(clampMm - targetMm)`) and still pass inspection (`diff <= toleranceMm`).

As you advance through the 5 levels, tolerances tighten and jaw speeds increase:

| Level | Sector Name | Tolerance (`±mm`) | Clamp Speed (`mm/s`) | Oscillating Parts? |
| :--- | :--- | :--- | :--- | :--- |
| **Level 1** | Shallow Vein Bay | `±7.5 mm` | `38 mm/s` | No |
| **Level 2** | Magnetic Conveyor Shaft | `±6.0 mm` | `44 mm/s` | No |
| **Level 3** | Cryo-Vernier Vault | `±4.8 mm` | `49 mm/s` | Yes (`±2.8 mm`) |
| **Level 4** | Tectonic Forge Core | `±3.9 mm` | `54 mm/s` | Yes (`±2.8 mm`) |
| **Level 5** | The Sovereign Singularity | `±3.3 mm` *(Core: `±2.9 mm`)* | `58 mm/s` | Yes (`±2.8 mm`) |

- **Perfect Zone**: Landing inside the inner `36%` of the tolerance band (`diff <= toleranceMm * 0.36`) counts as a **PERFECT** calibration.

---

## 9. Difference Between Correct and Incorrect Measurements

### Correct Measurement (`diff <= toleranceMm`)
- **Inside Inner `36%` (`PERFECT!`)**: Awards **`250 × combo`** points, bursts emerald-green (`#34d399`) particles, and plays a bright double-chime with octave sparkle.
- **Inside Outer Band (`CALIBRATED!`)**: Awards **`150 × combo`** points, bursts cobalt-cyan (`#38bdf8`) particles, and plays a calibration lock chime.
- **Progress**: Increases your combo (`combo += 1`) and advances the Parts (or Core Locks) objective.

### Incorrect Measurement (`diff > toleranceMm`)
- **Released Before Reaching Band (`TOO EARLY!`)**: The jaws stopped before reaching `targetMm + toleranceMm`.
- **Held Past Band (`OVER-TORQUE!`)**: Either released past `targetMm - toleranceMm`, or held past `targetMm - toleranceMm - 4` where over-clamping triggers automatically.
- **Outcome**: The specimen shatters (except the Level 5 Sovereign Core, which remains in place), your **combo resets to `x1`**, you lose **`1` Hull Integrity shield**, the screen shakes briefly, and a failure sound plays.

---

## 10. Importance of Measurement Accuracy in the Game

Accuracy is the heart of **Cobalt Caliper** for three key reasons:

1. **Survival**: Every failed measurement damages your Hull Integrity (`-1` shield). In Levels 2–5 you only start with `3` shields, so repeated `TOO EARLY!` or `OVER-TORQUE!` mistakes quickly lead to **Game Over**.
2. **High Scores & 3-Star Ratings**: Consistent accurate clamps keep your **combo multiplier** climbing (`x2`, `x3`, `x4`...) and earn `PERFECT!` bonuses (`250` base points instead of `150`), which directly boosts your campaign score and star rating.
3. **Mastering Deeper Sectors**: With narrow tolerances (`±3.3 mm` / `±2.9 mm`), faster jaws (`58 mm/s`), and oscillating targets in Levels 3–5, only players who watch the Vernier Clamp Gauge carefully can clear the final challenge reliably.
