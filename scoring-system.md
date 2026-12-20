# G0955: Cobalt Caliper — Scoring System

This document explains how scoring, combos, penalties, bonuses, and star ratings work in **Cobalt Caliper** in simple, beginner-friendly English. Every point value and formula below comes directly from [js/main.js](../js/main.js) and [js/storage.js](../js/storage.js), with unimplemented concepts clearly marked as **Planned / Not Yet Implemented**.

---

## 1. Introduction to the Scoring System

**Cobalt Caliper** tracks your performance in real time with a live **SCORE** counter and **COMBO** multiplier in the top-right HUD. Every accurate calibration, shard pickup, and slag purge adds points, and finishing a level awards extra **Time** and **Integrity** bonuses along with a **1–3 Star** rating.

---

## 2. Purpose of Scoring in the Game

The scoring system does three main things:

- **Gives Instant Feedback**: Popups float above every measured part, purged slag core, or collected shard showing exact points earned.
- **Rewards Skillful Consistency**: Chaining clean calibrations builds a combo multiplier (`x2`, `x3`, `x4`...) that dramatically boosts points.
- **Drives Replayability**: High scores and star ratings are saved per level in `localStorage` (`cobalt_caliper_save_v1`) and summed into your **Best Campaign Score** on the Main Menu.

---

## 3. Points Awarded for Correct Measurements

When you release **`Space`** or **Left Click** inside a specimen's tolerance band (`diff <= toleranceMm`), points scale with your current `combo` (starting at `x1`):

- **Standard Calibration (`CALIBRATED!`)**: **`150 × combo`** points.
- **Perfect Calibration (`PERFECT!`)**: Landing inside the inner `36%` of the tolerance band (`diff <= toleranceMm * 0.36`) awards **`250 × combo`** points.
- **Combo Increase**: Every successful calibration increases `combo` by `+1` (for example, `x1 → x2 → x3`), which also applies to Level 5's **3 Sovereign Core Locks**.

---

## 4. Points Awarded for Correct Sorting and Collecting

- **Purging Defective Slag (`PURGED!`)**: Vaporizing a red-orange `SLAG [E]` core with **`E`**, **`Shift`**, or **Right Click** awards **`120 × combo`** points.
- **Collecting Cobalt Shards**: Flying through a spinning diamond shard awards **`100 × combo`** points *(plus restores `+1` Hull Integrity for every `6` shards collected)*.
- *(Note: Neither Purging nor Shard collection increases `combo`, though both benefit from your active `combo` multiplier.)*
- **Planned / Not Yet Implemented**: Extra sorting-bin points for placing parts into separate Pass/Reject containers are **Planned / Not Yet Implemented**.

---

## 5. Penalties for Incorrect Decisions

- **No Direct Score Deduction**: Taking damage or failing a measurement does **not** subtract points from your current score (`g.score`).
- **Implemented Penalties (`damagePlayer`)**:
  - **Combo Reset**: Your active `combo` immediately drops back to **`x1`**, costing you multiplier points on future actions.
  - **Hull Integrity Loss**: You lose **`1` Integrity shield** on bad clamps (`TOO EARLY!`, `OVER-TORQUE!`) or hazard hits (`SLAG BURN!`, `ARC SHOCK!`, `LASER HIT!`, `CRUSHER IMPACT!`, `PLASMA MINE!`).
  - **Game Over**: Reaching `0` Integrity shields (or running out of time) ends the run with no Time or Shield completion bonuses.
- **Planned / Not Yet Implemented**: Direct negative point penalties (such as subtracting `-50` points per error) are **Planned / Not Yet Implemented**.

---

## 6. Accuracy and Performance Tracking

- **Max Combo (`maxCombo`)**: Tracks the highest combo multiplier reached during the level and displays it on the completion summary.
- **Star Rating (`1–3 Stars`)**: Calculated automatically when you win a level (`triggerLevelWin`):
  - **1 Star (`★☆☆`)**: Earned for completing all level objectives.
  - **2 Stars (`★★☆`)**: Finish with `integrity >= 2` **and** `timeLeft >= 18` seconds.
  - **3 Stars (`★★★`)**: Either finish with `integrity >= maxIntegrity - 1`, `timeLeft >= 30`, and `maxCombo >= 3`; **or** finish with full shields (`integrity === maxIntegrity`) and `timeLeft >= 20`.
- **Saved Progress**: `CobaltStorage.recordLevelWin` stores your highest score and best star count for each of the 5 levels.
- **Planned / Not Yet Implemented**: A detailed post-level percentage accuracy stat (such as "90% Perfect Rate") or online leaderboards are **Planned / Not Yet Implemented**.

---

## 7. Level Completion Scores

When you complete all objectives in a level, your final score for that run is calculated as:

$$\text{Total Level Score} = \text{Calibration/Action Score} + \text{Time Bonus} + \text{Integrity Bonus}$$

- **Levels 1–4 (`Level Complete` Screen)**: Displays Calibration Score, Time Bonus, Integrity Bonus, Max Combo, and Total Level Score.
- **Level 5 (`Grand Victory!` Screen)**: Displays Final Level Score, Time Bonus, Max Combo, and **Total Campaign Score** (the sum of your saved high scores across Levels 1–5).
- **Game Over Screen**: Displays only the Sector name and the `Score Reached` before the run ended.

---

## 8. Bonus Points

Three bonus systems are implemented in the game:

1. **Combo Multiplier**: Multiplies Calibration (`150` / `250`), Purge (`120`), and Shard (`100`) points by `combo`.
2. **Time Bonus**: Awards **`15` points per remaining second** (`Math.round(timeLeft * 15)`) upon winning a level.
3. **Integrity (Shield) Bonus**: Awards **`150` points per remaining Hull Integrity pip** (`integrity * 150`) upon winning a level.

---

## 9. How Players Can Improve Their Scores

1. **Aim for `PERFECT!` Releases**: Waiting just a split-second longer to release near the white center line gives `250` base points instead of `150`.
2. **Protect Your Combo Streak**: Avoid rushing clamps or brushing hazards—losing a shield resets your multiplier back to `x1`.
3. **Stack Combos Before Purging & Collecting**: Because Shards (`100 × combo`) and Slag Purges (`120 × combo`) multiply by your active combo, building `x4` or `x5` early makes every shard and slag worth huge points.
4. **Finish Quickly with Full Shields**: Every saved second adds `+15` points, and keeping full shields adds up to `+600` (Level 1) or `+450` (Levels 2–5) plus unlocks **3 Stars**.

---

## 10. Role of Scoring Across All Five Levels

- **Level 1 (Shallow Vein Bay)**: `5` parts + `5` shards + up to `4` shields (`90s`) — great for learning how `PERFECT!` streaks and Time Bonus build high scores.
- **Level 2 (Magnetic Conveyor Shaft)**: Adds `3` Slag Purges (`120 × combo`) alongside `6` parts and `6` shards (`95s`).
- **Level 3 (Cryo-Vernier Vault)**: Increases objectives to `8` oscillating parts + `8` shards (`100s`), creating higher potential combos (`x8+`).
- **Level 4 (Tectonic Forge Core)**: `9` parts + `9` shards + `4` Slag Purges (`105s`) allow huge scores if you dodge crushers and mines without resetting your combo.
- **Level 5 (The Sovereign Singularity)**: `8` Master Artifacts + `10` shards + `3` Slag Purges + `3` Sovereign Core Locks (`120s`) offer the highest single-level score potential and crown your **Total Campaign Score**.
