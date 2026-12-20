# G0955: Cobalt Caliper — Mine Background Design

This document explains the background design of **Cobalt Caliper** in simple, beginner-friendly English. It accurately describes the backgrounds currently drawn in the game and clearly marks any extra cavern art ideas that are **Proposed / Not Yet Implemented**.

---

## 1. Introduction to the Deep-Crust Cobalt Mine Environment

**Cobalt Caliper** takes place deep underground inside a futuristic cobalt mining and precision-inspection complex. Rather than looking like a messy outdoor quarry, the facility combines dark subterranean depth with clean engineering readouts—showing inspection grids, conveyor tracks, icy cryo chambers, volcanic forge vents, and a glowing core vault as you progress deeper through all 5 sectors.

---

## 2. Underground Mine Background

- **Implemented**:
  - Outside the Canvas, [css/style.css](../css/style.css) fills the full screen with a deep radial blue-to-black gradient (`#0f2957` to `#040914`) and a subtle `.ambient-bg` `48 × 48` blueprint grid.
  - Inside the Canvas, `CobaltRenderer` ([js/renderer.js](../js/renderer.js)) paints a vertical gradient (`createLinearGradient`) from `theme.bgTop` to `theme.bgBottom`, overlays a crisp `40 × 40` precision grid (`_drawGrid`), adds 42 softly drifting ambient dust/energy particles (`_drawAmbientDots`), and frames the playfield with a vernier border and bottom ruler ticks (`_drawVernierFrame`).
  - On the **Main Menu**, `renderMenuBackdrop` draws a deep midnight-blue gradient (`#081733` to `#030916`) with two slow, counter-rotating dashed calibration rings in the center.

---

## 3. Cobalt Ore Formations

- **Implemented**:
  - In **Level 3 (Cryo-Vernier Vault)**, triangular crystalline facets (`rgba(34, 211, 238, 0.09)`) are drawn in all four corners of the arena to represent icy cobalt crystal formations lining the vault.
  - Across every level, glowing diamond **Cobalt Shards** float throughout the chamber as radiant mineral crystals.
- **Proposed / Not Yet Implemented**:
  - Large jagged cobalt ore veins embedded directly along the background walls or glowing stalagmite clusters are **Proposed / Not Yet Implemented** for future visual polish.

---

## 4. Mine Walls and Rocky Surfaces

- **Implemented**:
  - Currently, the chamber boundaries are represented cleanly by the **Vernier Frame** (`_drawVernierFrame` at `x = 16`, `y = 58`, `width = 928`, `height = 458`) with millimeter tick marks along the bottom edge, and in **Level 4 (Tectonic Forge Core)** by pulsing orange-red magma vents (`rgba(249, 115, 22, ...)`) glowing along the top and bottom edges.
- **Proposed / Not Yet Implemented**:
  - Illustrated rocky cliff textures, stone cracks, and dark parallax cavern rock silhouettes along the top and side edges are **Proposed / Not Yet Implemented**. Keeping the walls clean and minimal in the current build ensures moving parts and warning telegraphs stay easy to spot.

---

## 5. Underground Tunnels

- **Implemented**:
  - **Level 1 (Shallow Vein Bay)** and **Level 2 (Magnetic Conveyor Shaft)** suggest horizontal underground haulage paths using animated dashed inspection tracks (`y = 165, 290, 415`) and dual magnetic conveyor lanes (`y = 170, 385`) with moving directional chevrons.
- **Proposed / Not Yet Implemented**:
  - Background tunnel archways, distant mine-cart rail silhouettes, or multi-layer depth corridors behind the playfield are **Proposed / Not Yet Implemented**.

---

## 6. Lighting and Glowing Effects

- **Implemented**:
  - **Vertical Cavern Gradients**: Smoothly transition from slightly brighter upper chamber tones (`bgTop`) down into near-black crust darkness (`bgBottom`).
  - **Glowing Ambient Particles**: `42` drifting dots (`ambientDots`) tinted with each level's `theme.accent` colour drift slowly downward across the background to give a sense of depth and air movement.
  - **Dynamic Glow Motifs**: Level 4 features a pulsing sine-wave magma glow (`0.14 + Math.sin(time * 3) * 0.05`) along the top and bottom vents; Level 5 features rotating dashed golden singularity rings; and active entities (shards, hazards, and the caliper) cast soft radial gradients (`createRadialGradient`).

---

## 7. Background Colour Theme

Every level stays anchored in a dark **cobalt-blue** palette while shifting hue slightly to give each sector its own mood ([js/levels.js](../js/levels.js)):

- **Main Menu**: Deep Cobalt Navy (`#081733` → `#030916`) with Sky Cyan (`#38bdf8`) grid and rings.
- **Level 1 (Shallow Vein Bay)**: Classic Deep Cobalt (`#07142b` → `#040a17`) with Sky Cyan (`#38bdf8`) accents.
- **Level 2 (Magnetic Conveyor Shaft)**: Indigo Refinery Blue (`#0a1736` → `#050b1c`) with Electric Blue (`#60a5fa`) accents.
- **Level 3 (Cryo-Vernier Vault)**: Frosted Teal-Cobalt (`#062038` → `#030e1c`) with Ice Cyan (`#22d3ee`) accents.
- **Level 4 (Tectonic Forge Core)**: Deep Violet-Cobalt (`#131338` → `#080817`) with Indigo (`#818cf8`) accents and warm orange magma edge vents.
- **Level 5 (The Sovereign Singularity)**: Midnight Cobalt (`#0a1333` → `#030714`) with Radiant Gold (`#fbbf24`) accents.

---

## 8. Environmental Atmosphere

The background atmosphere starts calm and orderly on the surface bays and grows more intense as you descend deeper:
- Early levels feel cool, spacious, and steady—ideal for learning caliper timing.
- Middle levels feel industrial and frosty with moving magnetic chevrons and crystal corners.
- Deep levels feel high-energy and urgent, with pulsing forge vents, rotating golden singularity fields, faster ambient motion, and matching background music moods.

---

## 9. Background Design for All Five Levels

1. **Level 1 — Shallow Vein Bay (`envType: "bay"`)**:
   - *Design*: Dark cobalt gradient with `3` calm horizontal dashed inspection tracks (`y = 165, 290, 415`) scrolling gently across the bay, plus cyan ambient dust.
2. **Level 2 — Magnetic Conveyor Shaft (`envType: "conveyor"`)**:
   - *Design*: Deeper indigo-blue chamber featuring `2` wide glowing magnetic conveyor lanes (`y = 170` moving right, `y = 385` moving left) with animated directional chevrons.
3. **Level 3 — Cryo-Vernier Vault (`envType: "cryo"`)**:
   - *Design*: Frosted cyan-blue backdrop accented by translucent crystalline ice facets in all `4` corners of the chamber.
4. **Level 4 — Tectonic Forge Core (`envType: "forge"`)**:
   - *Design*: Dark indigo-violet forge backdrop with glowing, pulsing orange magma vents running along the top and bottom borders.
5. **Level 5 — The Sovereign Singularity (`envType: "singularity"`)**:
   - *Design*: Deep midnight-cobalt chamber centered around `3` huge concentric dashed golden rings (`radii: 95, 165, 240`) rotating smoothly in opposite directions around the Sovereign Core.

---

## 10. How the Background Supports the Game Theme

The background design directly supports **Cobalt Caliper** in three practical ways:
- **High Visual Contrast**: Dark cobalt gradients keep bright cyan shards, amber warnings, red lasers, and silver caliper jaws immediately readable at high speed.
- **Reinforces Precision Engineering**: The `40px` measurement grid, dashed tracks, and vernier border ruler ticks constantly remind the player that they are inside a precision metrology chamber.
- **Signals Progression Without Clutter**: Shifting from calm cyan tracks (Level 1) to cryo crystals (Level 3), glowing magma vents (Level 4), and golden singularity rings (Level 5) lets players feel how deep they have traveled into the mine while keeping the playfield clean and distraction-free.
