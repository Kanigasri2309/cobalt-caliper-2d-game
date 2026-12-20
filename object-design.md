# G0955: Cobalt Caliper — Game Object Design

This document explains all the game objects in **Cobalt Caliper** in simple, beginner-friendly English. It accurately describes the objects currently implemented in the game and clearly labels any concepts that are **Planned / Not Yet Implemented**.

---

## 1. Introduction to Game Objects

In a 2D game, **game objects** are all the interactive things you see moving, spinning, glowing, or colliding on the Canvas. In **Cobalt Caliper**, objects fall into four main groups:

- **Player & Measuring Tools**: The **Cobalt Caliper Unit** and its live **Vernier Clamp Gauge**.
- **Parts & Collectibles**: Incoming alloy parts to measure, defective slag cores to purge, and **Cobalt Shards** to collect.
- **Hazards & Warning Telegraphs**: Arc pylons, sweeping lasers, hydraulic crushers, plasma mines, and the Level 5 **Sovereign Core**.
- **Visual Feedback Effects**: Burst particles, expanding shockwave rings, and floating score popups.

*(Planned concepts like physical sorting containers, dedicated cyan barrier walls, and standalone magnetic ore nodes are also documented below and clearly marked as planned.)*

---

## 2. Cobalt Ore Objects

- **Status**: **Implemented** *(as Cobalt Shards and Cobalt Ingots)*; raw rock-embedded ore boulders are **Planned / Not Yet Implemented**.
- **In the Current Game**:
  - **Cobalt Ingots (Level 1)**: Processed rectangular cobalt bars (`40 × 26` px) that drift gently across the Shallow Vein Bay for measurement.
  - **Cobalt Shards**: Glowing crystalline cobalt diamonds scattered across every sector for the player to pick up.
- **Planned Concept**: Raw, unrefined cobalt rock chunks that would need to be cracked or extracted before measuring.

---

## 3. Incoming Metal Parts

- **Status**: **Implemented** (`spawnPart` in `js/entities.js`, drawn by `_drawPart` in `js/renderer.js`).
- **How They Work**: Metal and alloy specimens enter from the left or right edge of the chamber, drift across the screen, and display their target width in millimeters (e.g., `34.5mm`). Each level introduces its own shape:
  1. **Cobalt Ingot** *(Level 1)*: Rectangular bar with an inner highlight plate.
  2. **Alloy Cylinder** *(Level 2)*: Rounded cylinder with a circular center bore.
  3. **Cryo Precision Gear** *(Level 3)*: 12-tooth rotating gear whose target width gently oscillates (`±2.8 mm`) in real time.
  4. **Tectonic Core** *(Level 4)*: 8-sided octacore with a glowing center node.
  5. **Master Artifact** *(Level 5)*: High-speed 8-sided gold-and-cobalt precision artifact.
- **Defective Slag Cores** *(Levels 2, 4, and 5)*: Jagged 10-point unstable cores marked `SLAG [E]`. Instead of measuring them, the player must avoid touching them and destroy them with the **Purge Pulse**.
- **Sovereign Core** *(Level 5 Boss Object)*: A large central 8-point core (`radius: 36`) that stays shielded until all Master Artifacts are calibrated, then requires **3 precision locks** to win the game.

---

## 4. Vernier Caliper Objects

- **Status**: **Implemented** (`PlayerCaliper` in `js/entities.js`, `_drawPlayer` and `_drawClampGauge` in `js/renderer.js`).
- **Player Caliper Unit**: The main controllable tool featuring a horizontal silver ruler beam with tick marks, a fixed left jaw, a sliding right jaw, a dashed laser line between the jaws, and a Purge status LED.
- **Vernier Clamp Gauge**: An on-screen `0–70 mm` measurement bar and shrinking circular ring that appear directly over a specimen while clamping. It displays the glowing **Cobalt Tolerance Band**, the white target center line, and the moving caliper needle.

---

## 5. Sorting Containers

- **Status**: **Planned / Not Yet Implemented**.
- **Current Behavior**: In the existing playable game, once a part is measured inside the tolerance band, it is immediately calibrated into a burst of cobalt particles and points—no manual drop-off into separate bins is required.
- **Planned Concept**: Physical **Pass** (cobalt-blue) and **Reject** (amber/red) sorting containers at the bottom or sides of the chamber where players could carry or route measured parts after inspecting them.

---

## 6. Red, Amber, and Cyan Barriers

- **Status**: **Partially Implemented** *(Red active hazards and Amber warning telegraphs are implemented; solid Cyan barrier walls are **Planned / Not Yet Implemented**)*.
- **Implemented Red Hazards (Danger — Costs 1 Hull Integrity)**:
  - **Sweeping Lasers** *(Levels 3–5)*: Solid red-and-pink laser lines spanning across the chamber (`#ef4444` glow with `#fca5a5` core).
  - **Arc Pylons** *(Levels 2–3)*: Circular electric shock zones (`#f87171` border with red radial gradient).
  - **Hydraulic Crusher Pistons** *(Levels 4–5)*: Heavy top/bottom lane rams that turn red (`#ef4444`) while slamming shut.
  - **Plasma Mines** *(Levels 4–5)*: Spiked red orbs (`#dc2626`) patrolling diagonally across the arena.
- **Implemented Amber Telegraphs (Warning — Safe Until Triggered)**:
  - Before a Sweeping Laser fires, an Arc Pylon discharges, or a Hydraulic Crusher slams, the game draws a dashed **amber warning line, circle, or box** (`#fbbf24`) for roughly `1.1–1.2` seconds so the player can move out of the way.
- **Cyan Elements (Implemented Guides & Pulses vs. Planned Barriers)**:
  - *Implemented*: Bright cyan (`#38bdf8`) is used for the **chamber border frame**, **target lock brackets**, and the expanding **Purge Pulse ring** (`E` / `Shift` / `Right Click`).
  - *Planned*: Solid **Cyan Energy Barriers** (for example, selective gates that only let calibrated parts or the caliper pass through) are **Planned / Not Yet Implemented**.

---

## 7. Magnetic Ore Objects

- **Status**: **Planned / Not Yet Implemented** as standalone collectible/physics ore nodes.
- **What Currently Exists in the Game**:
  - Level 2 takes place inside the **Magnetic Conveyor Shaft**, which draws two glowing blue magnetic conveyor lanes with moving directional chevrons.
  - The caliper has a **magnetic alignment assist** that gently pulls it toward the center of a part while clamping, and the electromagnetic **Purge Pulse** pushes nearby Plasma Mines away.
- **Planned Concept**: Dedicated **Magnetic Ore Objects** that pull the caliper off course or attract nearby metal parts unless neutralized.

---

## 8. Collectible Objects and Rewards

- **Status**: **Implemented** (`spawnShard` in `js/entities.js`, scoring & progression in `js/main.js` and `js/storage.js`).
- **Cobalt Shards**: Spinning diamond crystals placed around the arena. Flying through one awards `100 × combo` points and counts toward the level's Shard objective.
- **Shield Recovery Reward**: Every **6 Cobalt Shards** collected restores **+1 Hull Integrity** (up to the level's maximum shields), flashing `+1 INTEGRITY!`.
- **Calibration & Purge Score Rewards**:
  - **Calibrated** (within tolerance): `+150 × combo` points.
  - **Perfect Calibration** (inner `36%` of tolerance): `+250 × combo` points.
  - **Slag Purged**: `+120 × combo` points.
- **End-of-Level & Progression Rewards**:
  - **Time Bonus** (`timeLeft × 15`) and **Integrity Bonus** (`integrity × 150`).
  - **1–3 Star Ratings**, saved **High Scores**, and **Unlocking the Next Sector** (Levels 2–5).

---

## 9. Appearance and Colour of Each Object

| Object | Status | Shape & Appearance | Main Colours |
| :--- | :--- | :--- | :--- |
| **Player Caliper** | Implemented | Silver beam with ticks, fixed & sliding jaws, dashed laser | Silver (`#cbd5e1`, `#94a3b8`), Cyan (`#38bdf8`), Green (`#34d399` when clamping) |
| **Cobalt Ingots / Cylinders / Gears / Cores** | Implemented | Rectangular bar, rounded cylinder, 12-tooth gear, 8-sided core | Cobalt Blue (`#1d4ed8`–`#4338ca`) with bright sky/gold outline (`#7dd3fc`–`#fde047`) |
| **Defective Slag Core** | Implemented | Jagged 10-point rotating core labeled `SLAG [E]` | Crimson (`#991b1b`), Orange (`#fb923c`), Yellow label (`#fde047`) |
| **Cobalt Shard** | Implemented | Spinning faceted diamond crystal with radial glow | Cobalt Blue (`#2563eb`), Cyan (`#38bdf8`), Ice White (`#bae6fd`) |
| **Sovereign Core (Lvl 5)** | Implemented | Large 8-point central boss core with shield ring | Slate (`#1e293b`) when shielded; Cobalt (`#1d4ed8`) & Gold (`#fbbf24`) when unlocked |
| **Red Hazards (Lasers, Pylons, Crushers, Mines)** | Implemented | Beams, shock rings, piston rams, spiked orbs | Red (`#ef4444`, `#dc2626`) with soft pink highlights (`#fca5a5`, `#fecaca`) |
| **Amber Warnings** | Implemented | Dashed warning lines, rings, and slam zones | Amber Gold (`#fbbf24`) |
| **Cyan Frame & Purge Ring** | Implemented | Thin chamber outline, target reticle, expanding shockwave | Cobalt Cyan (`#38bdf8`, `#7dd3fc`) |
| **Sorting Containers** | Planned | Side or bottom Pass/Reject collection bins | Cobalt Blue (Pass) / Amber-Red (Reject) *(Planned)* |
| **Cyan Energy Barriers** | Planned | Selective pass-through laser or energy walls | Cyan (`#38bdf8`) *(Planned)* |
| **Magnetic Ore Objects** | Planned | Charged cobalt-iron ore chunks with field rings | Deep Indigo & Electric Blue *(Planned)* |

---

## 10. Purpose of Each Object in the Game

- **Player Caliper & Vernier Gauge**: Give the player hands-on precision control—aligning jaws, timing the clamp release, and feeling like a skilled operator.
- **Incoming Metal Parts & Sovereign Core**: Provide the core measurement challenge in each sector, steadily testing accuracy as tolerances shrink and shapes begin oscillating.
- **Defective Slag Cores**: Teach players to inspect before clamping—rewarding quick reflexes with the Purge Pulse while punishing careless collisions.
- **Cobalt Shards**: Encourage players to explore the whole arena instead of staying in one spot, while offering a fair way to recover lost Hull Integrity.
- **Amber Warnings & Red Hazards**: Create exciting spatial dodging challenges that always feel fair because every laser, pylon, and crusher telegraphs in amber before turning red.
- **Rewards & Progress Objects**: Stars, combos, bonuses, and level unlocks give players clear goals and strong motivation to replay levels for higher precision scores.
- **Planned Objects (Sorting Containers, Cyan Barriers, Magnetic Ore)**: Documented as future expansion ideas that fit naturally into the deep-crust mining theme without altering the current playable 5-level build.
