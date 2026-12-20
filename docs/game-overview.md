# G0955: Cobalt Caliper — Game Overview

## 1. Introduction to the Game

**Cobalt Caliper** (project code **G0955: Cobalt Caliper**) is a 2D precision-arcade and tolerance-inspection game built with HTML5 Canvas, CSS3, and Vanilla JavaScript. Set deep beneath the planetary crust inside a cobalt-alloy refinery and inspection complex, players pilot a mobile **Cobalt Caliper Unit** equipped with vernier jaws, magnetic targeting, and an electromagnetic purge pulse.

Rather than simply clicking static buttons, players actively navigate each subterranean chamber, align the caliper over moving alloy specimens, and manually operate the sliding vernier jaws in real time to verify exact millimeter dimensions before time or hull integrity runs out.

---

## 2. Game Objectives

Across every sector of the expedition, the player works toward interconnected objectives tracked live in the top HUD:

- **Calibrate Cobalt Parts**: Align the caliper over incoming valid specimens (ingots, cylinders, cryo-gears, tectonic octacores, and master artifacts) and snap a measurement within the sector's millimeter tolerance band.
- **Collect Cobalt Shards**: Fly through spinning crystalline shards to build score combos and fulfill shard quotas. Every **6 shards** collected also restores **+1 Hull Integrity** (up to the level maximum).
- **Purge Defective Slag Cores** *(Levels 2, 4, and 5)*: Identify unstable red-amber slag cores and vaporize them using the **Purge Pulse** (`E`, `Shift`, or `Right Click`) rather than clamping or colliding with them.
- **Stabilize the Sovereign Core** *(Level 5 Finale)*: Once all Master Artifacts are calibrated, unlock and execute **3 precision core locks** on the central Sovereign Core to complete the campaign.
- **Maximize Score & Star Rating**: Chain accurate calibrations without taking damage to build combo multipliers, preserve Hull Integrity, and finish quickly for Time and Shield bonuses (earning up to **3 Stars** per level and unlocking the next sector).

---

## 3. Game Environment

The game takes place inside a **deep-crust cobalt mining and metrology facility** rendered in a dark cobalt-blue, cyan, and brushed-steel palette:

- **Chamber Framing**: Each arena (`960 × 540`) is bordered by a technical blueprint inspection grid, floating ambient dust/ion particles, and a vernier scale frame with millimeter tick marks along the perimeter.
- **Progressive Visual Themes**: As you descend deeper from Sector 1 to Sector 5, the chamber lighting and motifs evolve—from calm horizontal inspection tracks, to dual opposing magnetic conveyor lanes, frosted cryo-crystal corners, glowing tectonic magma vents, and finally a golden-cobalt orbital singularity field.
- **Immersive Audio Mood**: Each sector pairs its visual atmosphere with original looping background music and responsive sound effects for thruster movement, rising vernier jaw tension, crystal collection, calibration locks, slag purges, level unlocks, victory, and game over.

---

## 4. Five-Level Concept

**Cobalt Caliper** features **5 sequential, unlockable levels** with steadily increasing speed, tighter millimeter tolerances, and new environmental mechanics:

1. **Level 1 — Shallow Vein Bay (`Beginner`)**
   - *Focus*: Introduces movement, shard collection, and vernier jaw clamping on slow-drifting **Cobalt Ingots**.
   - *Parameters*: `90s` timer, `4` Hull Integrity shields, generous `±7.5 mm` tolerance, no lethal hazards.
   - *Objectives*: Calibrate `5` Cobalt Ingots and collect `5` Cobalt Shards.

2. **Level 2 — Magnetic Conveyor Shaft (`Easy`)**
   - *Focus*: Introduces dual magnetic conveyor lanes, **Defective Slag Cores** (which must be purged), and periodic **Arc Pylons**.
   - *Parameters*: `95s` timer, `3` Hull Integrity shields, `±6.0 mm` tolerance.
   - *Objectives*: Calibrate `6` Alloy Cylinders, collect `6` Cobalt Shards, and purge `3` Slag Cores.

3. **Level 3 — Cryo-Vernier Vault (`Medium`)**
   - *Focus*: Introduces **Cryo-Gears** whose target millimeter width gently oscillates in real time, alongside telegraphed **Sweeping Lasers** and an Arc Pylon.
   - *Parameters*: `100s` timer, `3` Hull Integrity shields, `±4.8 mm` tolerance.
   - *Objectives*: Calibrate `8` Cryo-Gears and collect `8` Cobalt Shards.

4. **Level 4 — Tectonic Forge Core (`Hard`)**
   - *Focus*: Fast-moving **Tectonic Octacores**, **Hydraulic Crusher Pistons** slamming from top/bottom lanes, patrolling **Plasma Mines**, sweeping lasers, and frequent volatile slag.
   - *Parameters*: `105s` timer, `3` Hull Integrity shields, `±3.9 mm` tolerance.
   - *Objectives*: Calibrate `9` Tectonic Cores, collect `9` Cobalt Shards, and purge `4` Volatile Slag Cores.

5. **Level 5 — The Sovereign Singularity (`Final Challenge`)**
   - *Focus*: The ultimate test combining high-speed **Master Artifacts**, sweeping lasers, a hydraulic crusher, patrolling plasma mines, volatile slag, and the central **Sovereign Core** boss objective.
   - *Parameters*: `120s` timer, `3` Hull Integrity shields, tight `±3.3 mm` artifact tolerance (`±2.9 mm` core lock tolerance).
   - *Objectives*: Calibrate `8` Master Artifacts, collect `10` Singularity Shards, purge `3` Slag Cores, and complete `3` Sovereign Core Locks to trigger Grand Victory.

---

## 5. Game Challenges

Players must balance speed, precision, and spatial awareness against escalating challenges:

- **Narrowing Tolerance Windows**: Acceptable measurement error tightens from `±7.5 mm` in Level 1 down to `±3.3 mm` in Level 5, while jaw closing speed increases.
- **Oscillating Target Sizes**: Beginning in Level 3, parts subtly expand and contract (`±2.8 mm`), forcing players to track the live millimeter target rather than memorizing a static value.
- **Too Early vs. Over-Torque Penalties**: Releasing the clamp before reaching the tolerance band—or holding past it into over-torque—shatters the part, resets the score combo, and costs `1` Hull Integrity.
- **Volatile Slag & Active Hazards**: Touching unpurged Slag Cores, charged Arc Pylons, active Laser Beams, slamming Crusher Pistons, or patrolling Plasma Mines damages the caliper hull (triggering brief invulnerability frames).
- **Countdown Pressure**: Each sector must be cleared before its countdown timer hits `00:00`, requiring efficient pathing and combo streaks.

---

## 6. How the Vernier Caliper Is Used

The **Cobalt Caliper Unit** operates like a live, airborne precision vernier caliper:

1. **Positioning (`W A S D` or `Arrow Keys`)**:
   - Pilot the caliper across the inspection chamber. Its main silver beam displays scale tick marks, with a fixed left jaw and a sliding cobalt-blue right jaw connected by a laser measurement line.
2. **Target Acquisition**:
   - Fly within range of a valid Cobalt Part (or the unlocked Sovereign Core in Level 5). A dashed cyan targeting ring highlights the specimen and displays its required millimeter width (for example, `34.5mm`).
3. **Closing the Jaws (Hold `Space` or `Left Mouse Button`)**:
   - Press and hold **Space** (or **Left Click**) to engage the vernier clamp. The caliper gently centers over the specimen while the sliding jaw smoothly closes inward from `68.0 mm` toward `0 mm`.
   - A live **Vernier Precision Gauge** appears above the specimen showing:
     - The full millimeter track (`0–70 mm`)
     - The glowing **Cobalt Tolerance Band** around the target width
     - The moving caliper needle and shrinking target ring
     - A rising audio pitch indicating jaw tension
4. **Snapping the Measurement (Release `Space` or `Left Mouse Button`)**:
   - Release **Space** (or **Left Click**) the moment the needle enters the glowing Tolerance Band (`IN ZONE - RELEASE!`).
   - Releasing within the inner `36%` of the band awards a **PERFECT!** calibration (`250 × combo` points); releasing anywhere inside the band awards **CALIBRATED!** (`150 × combo` points).
5. **Purge Pulse (`E`, `Shift`, or `Right Mouse Button`)**:
   - Press **E**, **Shift**, or **Right Click** near red-amber `SLAG [E]` cores to emit an electromagnetic ring that safely vaporizes defective slag and nudges nearby plasma mines away.
