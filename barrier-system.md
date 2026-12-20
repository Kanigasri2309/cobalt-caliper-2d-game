# G0955: Cobalt Caliper — Barrier System

This document explains how barriers, hazard phases, and colour signals work in **Cobalt Caliper** in simple, beginner-friendly English. It describes the exact hazard and colour-phase behavior implemented in [js/entities.js](../js/entities.js), [js/renderer.js](../js/renderer.js), [js/levels.js](../js/levels.js), and [js/main.js](../js/main.js), and clearly labels any conceptual barrier-gate ideas that are **Planned / Not Yet Implemented**.

---

## 1. Introduction to the Barrier System

In **Cobalt Caliper**, chambers do not stay completely open and safe forever. As you advance beyond Level 1, timed **energy barriers and mechanical hazards**—including **Sweeping Lasers**, **Arc Pylons**, and **Hydraulic Crushers**—cycle through clear colour phases so players must read the arena and time their movements carefully.

---

## 2. Purpose of Barriers in the Cobalt Mine

Timed barriers and hazard zones serve three main purposes inside the mine:

- **Protect Deep Chambers**: Represent automated security lasers, high-voltage pylons, and heavy ore crushers guarding deeper sectors.
- **Create Fair Dodging Challenges**: Force players to weave between safe lanes rather than hovering in one spot.
- **Give Clear Advance Warnings**: Because every timed barrier previews its path in **Amber** before turning **Red**, players always have a fair chance to steer out of danger.

---

## 3. Red Barrier Phase and Its Meaning

- **Status**: **Implemented** (active danger phase on Sweeping Lasers, Arc Pylons, and Hydraulic Crushers).
- **Meaning**: **DANGER — DO NOT TOUCH.**
- **How It Works in Code**:
  - **Sweeping Lasers (`state: "beam"`, `2.5s–4.2s`)**: Fires a solid red-and-pink laser line (`#ef4444` outer glow, `#fca5a5` core) across the arena. Touching it triggers `LASER HIT!`.
  - **Arc Pylons (`active: true`, `2.5s–3.8s`)**: Emits a circular red shock field (`radius: 56`, `#f87171` / `#ef4444`). Entering it triggers `ARC SHOCK!`.
  - **Hydraulic Crushers (`state: "slam"`, `2.8s–3.55s`)**: The piston head turns red (`#ef4444`) and slams up to `185` pixels into the lane. Being struck triggers `CRUSHER IMPACT!`.
- **Penalty**: Any Red-phase hit removes **`1` Hull Integrity shield**, resets your score combo to `x1`, shakes the screen, and grants `1.25s` of blinking invulnerability.

---

## 4. Amber Barrier Phase and Its Meaning

- **Status**: **Implemented** (warning/telegraph phase on Sweeping Lasers, Arc Pylons, and Hydraulic Crushers).
- **Meaning**: **WARNING — ACTIVATING SOON (STILL SAFE).**
- **How It Works in Code**:
  - **Sweeping Lasers (`state: "warn"`, `1.3s–2.5s`)**: Stops sliding and draws a dashed amber line (`rgba(251, 191, 36, 0.75)`) along its exact firing path for `1.2` seconds.
  - **Arc Pylons (`warning: true`, `1.4s–2.5s`)**: Draws a dashed amber circle (`rgba(251, 191, 36, 0.7)`) and turns the pylon ring amber (`#fbbf24`) for `1.1` seconds.
  - **Hydraulic Crushers (`state: "warn"`, `1.6s–2.8s`)**: Highlights the entire slam column (`72 × 185` px) with a dashed amber warning box (`rgba(251, 191, 36, 0.65)`) for `1.2` seconds.
- **Player Safety**: During the Amber phase, the barrier does **zero damage**—giving you time to clear the zone or finish a quick clamp before it turns Red.

---

## 5. Cyan Barrier Phase and Its Meaning

- **Status**: **Differentiated** — Cyan is **Implemented** for safe arena framing, target guides, and Purge Pulses, while solid **Cyan Pass-Through Barrier Gates** are **Planned / Not Yet Implemented**.
- **What Cyan Means in the Current Game**:
  - **Safe Chamber Boundary (`_drawVernierFrame`)**: A calm cyan-accented border frames the playfield (`16, 58` to `944, 516`).
  - **Safe Target Lock**: Dashed cyan rings (`#38bdf8`) mark valid Cobalt Parts you can safely clamp.
  - **Purge Pulse Barrier/Wave**: Pressing **`E`**, **`Shift`**, or **Right Click** emits an expanding cyan electromagnetic ring (`radius: 118`) that destroys red-orange Slag Cores and pushes Plasma Mines away.
- **Planned / Not Yet Implemented**:
  - A dedicated **Cyan Gate Phase** on walls (where a barrier turns cyan to allow safe passage or filter parts by size/colour before shifting to Amber and Red) is **Planned / Not Yet Implemented**.

---

## 6. Colour Changes and Visual Indicators

Each timed hazard follows an unmistakable visual progression:

| Barrier / Hazard | Safe / Idle Visual | Warning Phase (Amber) | Active Phase (Red) |
| :--- | :--- | :--- | :--- |
| **Sweeping Laser** (`4.2s` cycle) | Moving slate emitter caps (`#334155`), no beam | Dashed amber line (`#fbbf24`) locked in place | Wide red glow (`#ef4444`) + bright core (`#fca5a5`) |
| **Arc Pylon** (`3.8s` cycle) | Cool blue core outline (`#60a5fa`) | Dashed amber `56px` ring + amber core | Filled red shock circle (`#f87171`) |
| **Hydraulic Crusher** (`4.4s` cycle) | Slate piston (`#475569`) retracted (`18px`) | Dashed amber rectangle covering `185px` reach | Red piston head (`#ef4444`) slamming down/up |

*(Note: Patrolling **Plasma Mines** in Levels 4–5 stay red continuously rather than cycling phases, while **Cyan** indicates player-safe boundaries, targeting locks, and Purge Pulses.)*

---

## 7. How Players Interact with Barriers

- **Read the Amber Telegraph**: Whenever a dashed amber line, circle, or box appears, immediately steer clear using `WASD` or `Arrow Keys`.
- **Cross During Idle or Amber Phases**: Fly across laser tracks and crusher lanes while the emitters are idle or newly retracted.
- **Pause Clamping If Needed**: Because clamping slows your movement (`0.35×`), avoid starting a slow clamp right inside an Amber warning zone.
- **Push Back Plasma Mines with Cyan Purge Pulse**: Use **`E` / `Shift` / Right Click** to knock nearby Plasma Mines away (`130px` radius) if they corner you.

---

## 8. Challenges Created by Changing Barrier Phases

- **Split-Second Timing**: In Levels 3–5, multiple hazards run on staggered timers (`cycle: i * 1.4`, `i * 1.9`, or `i * 2.1`), so one laser may turn Amber right as another turns Red.
- **Divided Attention**: You must watch the Vernier Clamp Gauge on a moving part while keeping an eye out for Amber telegraphs around your caliper.
- **Shrinking Safe Space**: Hydraulic Crushers temporarily block vertical lanes while Sweeping Lasers slice horizontally or vertically, forcing smooth navigation around the chamber.

---

## 9. Barrier System Across the Five Levels

Exact barrier and hazard counts defined in [js/levels.js](../js/levels.js):

1. **Level 1 — Shallow Vein Bay (`Beginner`)**:
   - `0` Pylons, `0` Lasers, `0` Crushers, `0` Mines — open chamber with no barriers so beginners can learn calibration comfortably.
2. **Level 2 — Magnetic Conveyor Shaft (`Easy`)**:
   - **`2` Arc Pylons** cycling between blue idle, amber warning, and red shock phases.
3. **Level 3 — Cryo-Vernier Vault (`Medium`)**:
   - **`1` Arc Pylon** + **`2` Sweeping Lasers** (1 horizontal, 1 vertical) patrolling and firing across the vault.
4. **Level 4 — Tectonic Forge Core (`Hard`)**:
   - **`1` Sweeping Laser** + **`2` Hydraulic Crushers** (1 top, 1 bottom) + **`2` patrolling Plasma Mines**.
5. **Level 5 — The Sovereign Singularity (`Final Challenge`)**:
   - **`2` Sweeping Lasers** + **`1` Hydraulic Crusher** + **`3` patrolling Plasma Mines** protecting the central Sovereign Core.

---

## 10. Importance of the Barrier System in Gameplay

- **Prevents Repetitive Play**: Without cycling barriers, players could hover effortlessly in the center of the arena. Changing phases keep every second engaging.
- **Escalates Difficulty Fairly**: Introducing Pylons in Level 2, Lasers in Level 3, Crushers & Mines in Level 4, and all combined in Level 5 creates a smooth learning curve.
- **Teaches Spatial Awareness**: Clear **Idle → Amber → Red** indicators reward players who plan ahead, making every dodge feel earned and responsive.
