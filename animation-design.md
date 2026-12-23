# G0955: Cobalt Caliper — Animation System Design

This document explains how animations work across **Cobalt Caliper** in simple, beginner-friendly English. Everything below describes the actual Canvas and CSS animations implemented in [js/main.js](../js/main.js), [js/entities.js](../js/entities.js), [js/renderer.js](../js/renderer.js), and [css/style.css](../css/style.css), with any unimplemented ideas clearly labeled as **Planned / Not Yet Implemented**.

---

## 1. Introduction to Animation in 2D Games

Animation in a 2D browser game means changing what is shown on the screen smoothly many times per second (typically 60 frames per second). **Cobalt Caliper** combines two animation systems:

- **Canvas 2D Frame Animation (`requestAnimationFrame`)**: Redraws moving objects, rotating parts, closing caliper jaws, particles, and shockwave rings on every frame using delta time (`dt`).
- **CSS Transitions & Keyframes**: Smoothly fades overlays, scales dialog panels, floats the Main Menu logo, and pulses the low-time warning timer.

---

## 2. Purpose of Animation in Cobalt Caliper

Animations keep gameplay readable and satisfying:

- **Shows Speed and Direction**: Tilting the caliper and leaving a blue thruster trail makes flight feel responsive.
- **Guides Precision Timing**: Watching the sliding jaw and shrinking ring close onto a part lets players judge the exact moment to release.
- **Telegraphs Danger Clearly**: Dashed amber lines and sliding hydraulic pistons warn players before hazards strike.
- **Rewards Every Action**: Burst particles, expanding rings, and rising text popups celebrate calibrated parts, purged slag, and collected shards.

---

## 3. Player and Caliper Animations

In `PlayerCaliper` ([js/entities.js](../js/entities.js)) and `_drawPlayer` ([js/renderer.js](../js/renderer.js)):

- **Flight Tilt (`angle`)**: When moving horizontally, the caliper tilts slightly (`clamp(vx * 0.0008, -0.18, 0.18)`) and returns smoothly upright (`angle *= 0.88`) when stopping.
- **Thruster Ion Trail (`trail`)**: Moving faster than `25` px/s spawns fading cyan circles (`life: 0.28s`) behind the caliper that shrink as they fade.
- **Invulnerability Blink (`invulnTimer`)**: After taking damage (`1.25s`), the caliper blinks on and off (`Math.floor(time * 16) % 2 === 0`) to signal temporary protection.
- **Main Menu Logo Float (`@keyframes floatLogo`)**: On the Main Menu, the emblem gently bobs up and down (`-4px`) in a smooth `4s` CSS loop.

---

## 4. Caliper Jaw Movement

- **Idle Open Position**: When not clamping, `player.jawMm` eases smoothly toward `66 mm` (`jawMm += (66 - jawMm) * Math.min(1, dt * 12)`).
- **Active Clamping**: Holding **`Space`** or **Left Click** over a valid part sets `clampMm` to `68 mm` and slides it down at the level's `clampSpeed` (`38–58 mm/s`).
- **Visual Jaw Gap**: `_drawPlayer` converts `jawMm` into pixel spacing (`jawGap = 6 + (player.jawMm / 70) * 18`), visibly sliding the right cobalt jaw inward toward the fixed left jaw while the dashed laser line turns emerald green (`#34d399`).
- **Gauge Needle & Shrinking Ring**: `_drawClampGauge` slides the yellow/green needle across the `0–70 mm` bar and shrinks a circular ring (`10 + (clampMm / 70) * 44`) right onto the target ring.

---

## 5. Incoming Metal Part Animations

- **Smooth Drift & Bounce**: Parts move across the arena (`x += vx * dt`, `y += vy * dt`) and bounce gently off the top and bottom playfield edges.
- **Continuous Spin (`rot`)**: Every part rotates steadily at its own `rotSpeed` (`-1.3` to `+1.3` rad/s).
- **Size Breathing (`partOscillate`, Levels 3–5)**: Cryo Gears, Tectonic Cores, and Master Artifacts gently pulse their target millimeter width via `baseMm + Math.sin(oscPhase) * 2.8`.
- **Slag Pulse**: Defective `SLAG [E]` cores pulse in size (`1 + Math.sin(time * 8) * 0.08`) so players spot them instantly.
- **Cobalt Shards & Sovereign Core**: Shards bob up and down (`Math.sin(time * 4) * 4`) and tilt gently, while Level 5's Sovereign Core rotates continuously (`time * 0.8`) with a breathing aura.

---

## 6. Barrier Colour Transition Animations

Timed hazards cycle smoothly through clear visual phases in `updateGame` and `_drawHazards`:

- **Sweeping Lasers (`4.2s` cycle)**: Emitters glide across the chamber (`idle`) → freeze and flash a dashed amber telegraph line (`warn`) → fire a wide glowing red laser beam (`beam`).
- **Arc Pylons (`3.8s` cycle)**: Core transitions from cool blue (`#60a5fa`) → dashed amber warning ring (`warning`) → filled red radial shock circle (`active`).
- **Hydraulic Crushers (`4.4s` cycle)**: Piston smoothly retracts to `18px` (`retracted`) → displays a dashed amber lane box (`warn`) → rapidly slams outward at `520 px/s` up to `185px` (`slam`) before retracting at `280 px/s`.

*(Note: In Level 1–5 backgrounds, dashed inspection tracks, magnetic conveyor chevrons, and Level 5 singularity rings also animate continuously.)*

---

## 7. Magnetic Ore Tremor Visual Effects

- **Implemented Disturbance Animations**:
  - **Camera Screen Shake (`screenShake`)**: On damage impacts (`0.35s`), `renderGame` offsets the entire Canvas (`(Math.random() - 0.5) * screenShake * 6`) for a sharp tactile jolt.
  - **Shockwave Rings (`rings`)**: Expanding circles grow from `12px` to `maxRadius` (`70–150px`) while fading out on Purge Pulses, calibrations, Sovereign Core locks, and hits.
  - **Particle Bursts (`particles`)**: Colored sparks spray outward and decelerate (`vx *= 0.94`) whenever parts are calibrated, shards collected, or slag purged.
  - **Pulsing Forge Vents (Level 4)**: Orange magma edge vents breathe softly using `Math.sin(time * 3)`.
- **Planned / Not Yet Implemented**:
  - Periodic unprovoked seismic earthquake shakes or falling animated ceiling rocks are **Planned / Not Yet Implemented**.

---

## 8. Level Transition Animations

- **Implemented**:
  - **Overlay & Panel Transitions (`css/style.css`)**: Switching between Main Menu, Level Selection, How to Play, Settings, Pause, and active gameplay uses smooth `0.24s` backdrop fade (`opacity` + `backdrop-filter: blur(7px)`) and `0.25s` panel slide/scale (`translateY(10px) scale(0.985)` → `translateY(0) scale(1)`).
  - **Interactive Hover Lift**: Buttons, HUD icons, and unlocked Level cards lift upward (`-1px` to `-4px`) on hover.
  - **Low-Time Pulse (`@keyframes pulseWarn`)**: When `15` seconds or less remain, the HUD timer box scales gently (`1 → 1.05`) in red.
- **Planned / Not Yet Implemented**:
  - Animated Canvas curtain wipes, tunnel warp transitions, or sliding "Sector X Start!" splash banners between levels are **Planned / Not Yet Implemented**.

---

## 9. Victory and Game-Over Animations

- **Implemented**:
  - **Victory & Level Complete**: Transition smoothly onto the screen using the `.overlay.active` fade and `.panel` scale-in animation over the live background Canvas, showcasing earned stars and score totals.
  - **Game Over**: Follows the impact `screenShake`, red particle burst, and red shockwave ring on the Canvas, then smoothly fades in the red-bordered Game Over modal.
- **Planned / Not Yet Implemented**:
  - Animated Victory fireworks/confetti bursts or sequential pop-in animations for individual stars (`★`) are **Planned / Not Yet Implemented**.

---

## 10. How Animations Improve the Player Experience

- **Clarity Over Clutter**: Motion immediately separates harmless drifting cobalt parts from dangerous pulsing slag and warning telegraphs.
- **Physical Feel**: Seeing the caliper jaw slide shut, feeling the screen shake on a mistake, and watching cyan shockwaves burst on a `PERFECT!` release make every input feel rewarding.
- **Smooth Pace**: Consistent `dt`-based Canvas animation paired with subtle CSS menu transitions keeps the game crisp and responsive on any laptop screen.
