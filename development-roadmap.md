# G0955: Cobalt Caliper — Development Roadmap

## 1. Project Overview

**Cobalt Caliper** (`G0955: Cobalt Caliper`) is a 2D browser game set inside deep-crust cobalt mines where players operate a mobile cobalt-alloy vernier caliper to measure incoming metal parts, collect cobalt shards, purge defective slag cores, and clear five increasingly challenging underground sectors. Built purely with HTML5 Canvas, CSS3, Vanilla JavaScript, and the Web Audio API, the game runs offline without external frameworks or accounts.

---

## 2. Phase 1: Project Setup

The foundation established a clean, modular browser-game structure:

- **Entry & UI Shell**: [index.html](../index.html) defines the `960 × 540` `<canvas>` stage, top HUD, bottom control hint bar, and overlay screens (Main Menu, Level Selection, How to Play, Settings, Pause, Level Complete, Grand Victory, and Game Over).
- **Theme & Layout**: [css/style.css](../css/style.css) implements the cobalt-blue visual identity and responsive 16:9 `.stage-frame` scaling for laptop and desktop displays.
- **Modular JavaScript Architecture**: Logic is split across [js/storage.js](../js/storage.js), [js/audio.js](../js/audio.js), [js/levels.js](../js/levels.js), [js/entities.js](../js/entities.js), [js/renderer.js](../js/renderer.js), and [js/main.js](../js/main.js).
- **Documentation & Repository Templates**: Structured design docs in `docs/` (including [game-overview.md](game-overview.md) and [canvas-configuration.md](canvas-configuration.md)) plus GitHub issue templates and contribution guidelines.

---

## 3. Phase 2: Game Design

This phase shaped the visual world, UI screens, and entities:

- **Screen Flow & HUD**: Designed the Main Menu, Level Selection grid (Levels 1–5), Pause modal, Settings menu, and live HUD tracking Hull Integrity, Objectives, Score, Combo, and Countdown Timer ([game-screen-layout.md](game-screen-layout.md)).
- **Player Character**: Created the `PlayerCaliper` unit with its silver ruler beam, fixed left jaw, sliding cobalt right jaw, dashed measurement laser, ion trail, and Purge LED ([character-design.md](character-design.md)).
- **Game Objects**: Designed Cobalt Ingots, Alloy Cylinders, Cryo-Gears, Tectonic Octacores, Master Artifacts, Defective Slag Cores, Cobalt Shards, and the Level 5 Sovereign Core ([object-design.md](object-design.md)).
- **Deep-Crust Mine Backgrounds**: Built five distinct sector environments—horizontal inspection tracks, dual magnetic conveyor lanes, corner cryo-crystal facets, pulsing magma edge vents, and rotating golden singularity rings ([background-design.md](background-design.md)).

---

## 4. Phase 3: Core Gameplay

Core interactive mechanics turned the vernier concept into responsive real-time gameplay:

- **Player Controls**: Implemented smooth 8-direction movement (`WASD` / `Arrow Keys`), hold-and-release clamping (`Space` / `Left Click`), Purge Pulse (`E` / `Shift` / `Right Click`), and Pause (`P` / `Esc`) ([game-controls.md](game-controls.md)).
- **Caliper Measurement System**: Added automatic proximity targeting, the `0–70 mm` **Vernier Clamp Gauge**, dynamic tolerance bands (`±7.5 mm` in Level 1 down to `±3.3 mm` / `±2.9 mm` in Level 5), and oscillating target widths in Levels 3–5 ([measurement-system.md](measurement-system.md)).
- **Part Sorting & Inspection**: Paired valid part calibration against purging red-orange `SLAG [E]` cores and gathering Cobalt Shards to restore Hull Integrity ([sorting-system.md](sorting-system.md)).

---

## 5. Phase 4: Game Challenges

Escalating obstacles and progression systems keep all five levels engaging:

- **Timed Barriers & Hazards**: Introduced cycling **Arc Pylons**, **Sweeping Lasers**, and **Hydraulic Crushers** with fair **Idle → Amber Warning → Red Active** phases alongside patrolling **Plasma Mines** ([barrier-system.md](barrier-system.md)).
- **Magnetic & Tectonic Disturbances**: Added magnetic conveyor lanes, oscillating part widths, impact `screenShake`, shockwave rings, and forge vents ([ore-tremors.md](ore-tremors.md)).
- **Scoring & Progression**: Implemented `PERFECT!` (`250 × combo`), `CALIBRATED!` (`150 × combo`), `PURGED!` (`120 × combo`), and Shard (`100 × combo`) scoring, Time/Integrity completion bonuses, `1–3` Star ratings, and persistent `localStorage` unlocking across Levels 1–5 ([scoring-system.md](scoring-system.md)).

---

## 6. Phase 5: Audio and Animation

Polish and feedback bring the deep-crust facility to life:

- **Sound Effects**: Built procedural Web Audio SFX for button clicks, flight movement, rising clamp ticks, crystal pickups, calibrations, purges, objective chimes, level wins, unlocks, failures, and game over ([sound-design.md](sound-design.md)).
- **Background Music & Settings**: Composed seamless looping tracks for the Main Menu, Levels 1–5 (`100–142 BPM`), Victory, and Game Over, controlled by independent Music/SFX sliders and synchronized Mute toggles ([music-design.md](music-design.md), [game-settings.md](game-settings.md)).
- **Animations**: Combined `requestAnimationFrame` delta-time Canvas animations (caliper tilt, closing jaws, particle bursts, shockwave rings, hazard telegraphs) with smooth CSS modal transitions and keyframes ([animation-design.md](animation-design.md)).

---

## 7. Phase 6: Testing

Quality assurance verifies stability, usability, and offline readiness:

- **Gameplay Testing**: Systematic manual verification of menus, controls, measurement accuracy, slag purging, level unlocking, score saving, pause/restart flows, and win/loss screens using [testing-checklist.md](testing-checklist.md).
- **Browser & Display Compatibility**: Cross-browser verification across Google Chrome, Microsoft Edge, Mozilla Firefox, and Safari—plus responsive layout checks across desktop, laptop, and narrow viewports—guided by [browser-compatibility.md](browser-compatibility.md).

---

## 8. Future Improvements

Potential enhancements planned for future iterations include:

- **Additional Levels & Modes**: Endless survival shift mode, bonus master-precision sectors, or timed speedrun challenges beyond Level 5.
- **New Obstacles & Mechanics**: Physical Pass/Reject sorting containers, selective Cyan energy barrier gates, standalone Magnetic Ore nodes, and periodic global seismic tremor events.
- **Improved Animations & Visuals**: Animated Canvas transitions between sectors, Victory confetti/star pop-in sequences, and detailed cavern wall rock textures.
- **More Sound Effects & Controls**: Menu hover chimes, barrier phase warning beeps, seismic rumble SFX, custom key rebinding, a fullscreen toggle button in Settings, and optional touch controls for tablets/mobile.

---

## 9. Project Goals

**Cobalt Caliper** is designed around four core goals:

1. **Teach Precision Intuitively**: Turn vernier caliper measurement and millimeter tolerance checking into an approachable, fun 2D arcade mechanic.
2. **Deliver a Complete 5-Level Campaign**: Provide escalating difficulty from beginner calibration (Level 1) to the Sovereign Singularity finale (Level 5) with saved progress.
3. **Run Reliably Offline**: Work smoothly on standard Windows laptops directly from `index.html` with zero external APIs or internet dependency.
4. **Maintain Clean, Extensible Engineering**: Keep code and documentation well-organized so contributors and learners can easily understand, test, and expand the project.
