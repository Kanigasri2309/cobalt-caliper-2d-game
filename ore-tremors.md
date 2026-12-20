# G0955: Cobalt Caliper — Magnetic Ore Tremor System

This document explains the magnetic and tectonic disturbance concepts in **Cobalt Caliper** in simple, beginner-friendly English. It accurately documents the magnetic fields, tectonic hazards, screen shake, and oscillating disturbances currently implemented in [js/levels.js](../js/levels.js), [js/renderer.js](../js/renderer.js), and [js/main.js](../js/main.js), and clearly labels any dedicated tremor events that are **Planned / Not Yet Implemented**.

---

## 1. Introduction to Magnetic Ore Tremors

Deep beneath the surface, cobalt veins sit near high-pressure tectonic plates and strong natural magnetic fields. In **Cobalt Caliper**, magnetic surges, tectonic forge vibrations, and electrical discharges create a living underground environment where players must stay steady while measuring sensitive parts.

*(Note: While magnetic lanes, electric pylons, oscillating targets, tectonic crushers, and impact screen shake are already implemented, an automatic periodic "global earthquake tremor" timer is **Planned / Not Yet Implemented**.)*

---

## 2. Deep-Crust Cobalt Mine Environment

As you move from Level 1 down to Level 5, the mine shifts from calm surface inspection bays into deeper, more unstable underground zones:

- **Level 1 (Shallow Vein Bay)**: Stable and calm, with gentle horizontal inspection tracks.
- **Level 2 (Magnetic Conveyor Shaft)**: Introduces charged magnetic conveyor lanes and electric Arc Pylons.
- **Level 3 (Cryo-Vernier Vault)**: Frosted crystal chamber where parts fluctuate in width.
- **Level 4 (Tectonic Forge Core)**: Deep volcanic forge with glowing magma edge vents and heavy Hydraulic Crusher Pistons.
- **Level 5 (The Sovereign Singularity)**: High-energy central core surrounded by rotating golden-cobalt singularity rings.

---

## 3. Meaning of Magnetic Ore Tremors in the Game

In **Cobalt Caliper**, magnetic and tectonic disturbances represent **environmental instability** inside the deep-crust mine:

- **Existing Representation**:
  - **Magnetic Interference & Surge Fields**: Represented by the Level 2 magnetic conveyor lanes, pulsing Arc Pylons, patrolling Plasma Mines, and the caliper's own electromagnetic **Purge Pulse** (`E` / `Shift` / `Right Click`).
  - **Tectonic & Measurement Instability**: Represented by **Tectonic Forge Core** magma vents, slamming **Hydraulic Crushers**, impact **screen shake** (`screenShake`), and **`partOscillate`** (where parts vibrate by `±2.8 mm` in Levels 3–5).
- **Planned / Not Yet Implemented Representation**:
  - Dedicated **Magnetic Ore Tremor Events**—timed underground shockwaves that periodically rumble across the screen on their own and push the caliper or scatter debris—are **Planned / Not Yet Implemented**.

---

## 4. How Ore Tremors Affect the Mine Environment

### Currently Implemented Environmental Effects
- **Screen Shake (`screenShake`)**: Whenever the player takes hull damage from a hazard, Slag Burn, or miscalibration (`damagePlayer`), `g.screenShake` is set to `0.35`, shifting the Canvas randomly (`screenShake * 6` pixels) to give a heavy physical jolt.
- **Part Width Oscillation (`partOscillate`)**: In Levels 3, 4, and 5, valid parts continuously expand and contract (`baseMm + Math.sin(oscPhase) * 2.8`), simulating unstable magnetic/thermal vibration in the alloy.
- **Crusher Impacts & Mine Knockback**: Hydraulic Crushers slam violently into lanes, while firing a Purge Pulse sends an electromagnetic wave that knocks nearby Plasma Mines away (`130px` radius).

### Planned / Not Yet Implemented Effects
- Automatic periodic seismic tremors that nudge the player's `(x, y)` velocity or temporarily blur the Vernier Clamp Gauge.
- Falling ceiling rock debris triggered by underground quakes.

---

## 5. Visual Effects of Magnetic Disturbances

In [js/renderer.js](../js/renderer.js), magnetic and tectonic energy is shown through clean visual cues:

- **Animated Magnetic Chevrons (Level 2)**: Moving directional chevrons flow along the top and bottom magnetic conveyor lanes.
- **Shockwave Rings (`addRing`)**: Expanding circular rings flash outward on Purge Pulses (`#38bdf8`), calibrations (`#34d399` / `#38bdf8`), Sovereign Core unlocks (`#fbbf24`), and hull impacts (`#f87171`).
- **Magma Vent Glow (Level 4)**: Top and bottom forge edge vents pulse smoothly using `0.14 + Math.sin(time * 3) * 0.05`.
- **Rotating Singularity Rings (Level 5)**: Three concentric dashed golden rings (`radii: 95, 165, 240`) spin around the central core.
- **Camera Jolt (`screenShake`)**: Shakes the entire rendered arena during impacts.

---

## 6. Challenges Created by Ore Tremors

- **Unstable Target Widths**: In Levels 3–5, oscillating parts force you to time your clamp release against a moving millimeter value instead of a fixed number.
- **Sudden Lane Closures**: Tectonic Hydraulic Crushers and Sweeping Lasers cut off routes right as fast parts drift past.
- **Reaction Under Pressure**: When an impact shakes the screen and triggers `1.25s` of invulnerability blinking, players must quickly recover their bearings before the next hazard activates.

---

## 7. How Players Respond to Environmental Disturbances

- **Watch the Live Vernier Gauge**: On oscillating parts in Levels 3–5, follow the glowing green Tolerance Band and release as soon as the needle turns green.
- **Use the Purge Pulse (`E` / `Shift` / `Right Click`)**: Vaporize Slag Cores from a safe distance and push approaching Plasma Mines back.
- **Respect Amber Telegraphs**: Move out of dashed amber zones before Arc Pylons, Lasers, or Crushers trigger red impacts and screen shake.
- **Stay Centered Between Hazards**: Keep smooth control with `WASD` or `Arrow Keys` so sudden direction changes stay effortless.

---

## 8. Ore Tremor Concept Across the Five Levels

1. **Level 1 — Shallow Vein Bay (`Beginner`)**:
   - *Environment*: Calm bay with steady parts (`partOscillate: false`) and no magnetic/tectonic hazards.
2. **Level 2 — Magnetic Conveyor Shaft (`Easy`)**:
   - *Environment*: Introduces dual **magnetic conveyor lanes** (`conveyor`), `2` electric **Arc Pylons**, and red-hot Slag Cores.
3. **Level 3 — Cryo-Vernier Vault (`Medium`)**:
   - *Environment*: Introduces **oscillating part widths** (`±2.8 mm`), `1` Arc Pylon, and `2` Sweeping Lasers.
4. **Level 4 — Tectonic Forge Core (`Hard`)**:
   - *Environment*: Set directly inside the **Tectonic Forge Core** (`forge`) with pulsing magma edge vents, `2` slamming **Hydraulic Crushers**, `2` **Plasma Mines**, `1` Laser, and oscillating cores.
5. **Level 5 — The Sovereign Singularity (`Final Challenge`)**:
   - *Environment*: Combines rotating golden **singularity field rings**, `3` Plasma Mines, `2` Lasers, `1` Crusher, oscillating Master Artifacts, and Sovereign Core shockwaves.

---

## 9. Importance of Environmental Hazards

Environmental disturbances ensure **Cobalt Caliper** feels like a real expedition inside an active, dangerous deep-crust mine rather than a static quiz. They connect the visual theme, audio tension, and precision caliper controls into one cohesive challenge.

---

## 10. How Ore Tremors Make Gameplay Interesting

- **Dynamic Timing**: Oscillating widths and moving hazards keep every calibration exciting—no two passes feel identical.
- **Tactile Feedback**: Screen shake, expanding shockwave rings, particle bursts, and rising servo audio make every impact and purge feel crisp and physical.
- **Room for Future Expansion**: Adding timed seismic ore tremors on top of the existing magnetic lanes, tectonic crushers, and oscillating parts is a natural next step if the game is expanded later.
