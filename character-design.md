# G0955: Cobalt Caliper — Game Character Design

This document describes the main player character in **Cobalt Caliper** in simple, beginner-friendly English—covering what it looks like, how its vernier caliper parts work, how it moves, and its role inside the deep-crust cobalt mine.

---

## 1. Introduction to the Main Game Character

In **Cobalt Caliper**, you do not play as a human miner with a pickaxe. Instead, you pilot a mobile precision instrument called the **Cobalt Caliper Unit** (also referred to as the **Cobalt Caliper** or `PlayerCaliper` in the code).

It is a flying, high-tech **cobalt-alloy vernier caliper** built to glide smoothly through deep underground inspection bays, measure valuable cobalt parts to exact millimeter widths, gather loose cobalt crystals, and clear out dangerous defective slag.

---

## 2. Player Character Appearance

When you look at the character on the Canvas, it looks like a sleek, compact mechanical measuring tool floating in mid-air:

- **Top Silver Beam**: A horizontal metallic bar (`48 × 8` pixels with rounded corners) that holds the caliper together.
- **Two Pointed Jaws**: A fixed left jaw and a glowing, movable right jaw pointing downward like real vernier caliper tips.
- **Laser Measurement Beam**: A dashed glowing line stretched right between the two jaws to show the active measuring gap.
- **Status Core LED**: A small circular indicator light (`#38bdf8` cyan when ready, `#64748b` slate gray while recharging) mounted on the beam that shows when your **Purge Pulse** is ready to fire.
- **Soft Cobalt Aura & Ion Trail**: A subtle glowing blue halo surrounds the caliper, and small fading blue thruster dots trail behind it whenever it flies across the chamber.

---

## 3. Cobalt-Alloy Vernier Caliper Design

The character is modeled directly after a real-world **vernier caliper**—a precision tool used by engineers and machinists to measure small parts accurately:

- **Cobalt-Alloy Body**: Built from brushed metallic silver (`#cbd5e1` and `#94a3b8`) paired with reinforced cobalt-blue accents (`#2563eb` / `#38bdf8`) so it stands out clearly against dark underground cavern backgrounds.
- **Built-in Magnetic Stabilizer**: When you start clamping a target part, the caliper slows down slightly and gently pulls itself toward the center of the part so your jaws stay lined up during the measurement.
- **Shielded Hull**: The caliper carries Hull Integrity pips (4 shields in Level 1, 3 shields in Levels 2–5). When hit by a hazard, it blinks briefly (`1.25` seconds of invulnerability) so players have time to recover.

---

## 4. Caliper Jaw Design

The caliper features two distinct jaws whose horizontal gap visually opens and closes based on `player.jawMm`:

- **Fixed Left Jaw**: Drawn in metallic slate gray (`#94a3b8`) with a tapered measuring tip. It acts as the steady reference edge.
- **Sliding Right Jaw**: Drawn in each sector's bright accent color (cobalt cyan/blue in early sectors, shifting to match higher-sector themes) with an ice-blue outline (`#e0f2fe`).
- **Dynamic Jaw Movement**:
  - In idle flight, the jaws rest open at around `66–68 mm`.
  - When holding **Space** or **Left Click** over a valid part, the right jaw slides smoothly inward as `clampMm` counts down toward `0 mm`.
  - When released, the jaws smoothly spring back open to their resting width.
  - Pressing **Space** / **Left Click** in empty space gives a quick dry-clamp snap (`28 mm`) with a click sound and zero penalty.

---

## 5. Caliper Measuring Scale

Precision measurement is built into both the character itself and the pop-up gauge above targeted parts:

- **Beam Ruler Ticks**: Along the top silver beam, evenly spaced dark tick marks (`-18` to `+18` pixels) give the character the unmistakable look of a real vernier ruler.
- **Dashed Laser Line**: Between the two jaw tips, a dashed laser line glows cyan (`#38bdf8`) during flight and switches to emerald green (`#34d399`) while actively clamping a part.
- **Live Vernier Clamp Gauge**: Whenever the caliper locks onto a specimen, a `0–70 mm` gauge bar and shrinking target ring appear above the part—showing the exact target width (for example, `34.5mm`), the glowing **Tolerance Band**, and a moving needle that turns green (`IN ZONE - RELEASE!` / `PERFECT! RELEASE!`) when the jaws hit the right width.

---

## 6. Character Movements and Interactions

The Cobalt Caliper is designed for smooth, responsive movement and clear interactions:

- **8-Way Smooth Flight (`W A S D` or `Arrow Keys`)**: Accelerates smoothly up to `335` pixels per second, tilts slightly (`angle`) in the direction of horizontal travel, and slows down naturally with gentle damping when keys are released.
- **Clamp & Measure (`Space` or `Left Click`)**: Approaching within range of a valid part highlights it with a dashed targeting circle. Holding and releasing inside the tolerance band calibrates the part, triggers a burst of cobalt particles, and builds your score combo.
- **Collect Shards**: Flying directly through spinning **Cobalt Shards** picks them up automatically—awarding points and restoring `+1` Hull Integrity for every `6` shards collected.
- **Purge Pulse (`E`, `Shift`, or `Right Click`)**: Emits an expanding cyan electromagnetic ring (`0.52s` cooldown) that vaporizes dangerous red-hot **Slag Cores** and pushes nearby **Plasma Mines** away.

---

## 7. Character Role in the Cobalt Mine

Inside the deep-crust mining facility, the Cobalt Caliper acts as the **chief quality-control and stabilization unit**:

- **Quality Inspector**: Checks incoming cobalt ingots, alloy cylinders, cryo-gears, tectonic octacores, and master artifacts to make sure their millimeter widths match strict mining tolerances.
- **Crystal Harvester**: Gathers loose high-energy cobalt shards floating through the chambers to keep the unit's shields charged.
- **Hazard Cleaner**: Safely purges unstable, overheated slag cores before they damage mine equipment or contaminate the conveyor lanes.
- **Core Stabilizer**: In the final sector (*The Sovereign Singularity*), the caliper performs 3 rapid precision locks on the central Sovereign Core to stabilize the entire subterranean complex.

---

## 8. Visual Design and Colour Theme

The character's visual identity is built around a **cobalt-blue and brushed-steel colour palette** so it feels both industrial and futuristic:

- **Brushed Alloy Silver (`#cbd5e1` & `#94a3b8`)**: Used for the main ruler beam and fixed left jaw, giving a sturdy metallic tool feel.
- **Cobalt Cyan & Ice Blue (`#38bdf8`, `#e0f2fe`)**: Used for the thruster trail, glowing aura, sliding jaw accent, laser line, and Core LED—making the character pop sharply against dark mine backgrounds (`#040a17` to `#080817`).
- **Emerald Green (`#34d399`)**: Highlights active clamping laser lines and "in-zone" gauge feedback so players immediately recognize a good measurement.
- **Dark Frame Contrast (`#1e293b`, `#0f172a`)**: Used for crisp outlines and ruler tick marks so every detail stays sharp even at `960 × 540` scaled across different laptop screens.
