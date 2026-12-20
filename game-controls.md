# G0955: Cobalt Caliper — Game Controls

This document explains every control in **Cobalt Caliper** in simple, beginner-friendly English. All keyboard keys, mouse actions, and UI buttons listed here match what is currently built in [js/main.js](../js/main.js), and any unimplemented control ideas are clearly marked as **Planned / Not Yet Implemented**.

---

## 1. Introduction to Game Controls

**Cobalt Caliper** is designed so anyone can play comfortably on a Windows laptop using a keyboard alone or a keyboard plus mouse/trackpad:

- Use the **keyboard** (`W A S D` or `Arrow Keys`) to fly the caliper around the chamber.
- Use **`Space`** (or **Left Click**) to close the caliper jaws and measure parts.
- Use **`E` / `Shift`** (or **Right Click**) to fire the Purge Pulse against defective slag.
- Use **`P` / `Esc`** or on-screen buttons to pause, restart, or adjust audio.

---

## 2. Keyboard Controls

| Key(s) | Action |
| :--- | :--- |
| **`W` / `Arrow Up`** | Move the Cobalt Caliper upward |
| **`S` / `Arrow Down`** | Move the Cobalt Caliper downward |
| **`A` / `Arrow Left`** | Move the Cobalt Caliper left |
| **`D` / `Arrow Right`** | Move the Cobalt Caliper right |
| **`Space`** *(Hold & Release)* | Close caliper jaws and release inside the Tolerance Band to calibrate a part |
| **`E`** or **`Shift`** | Fire an electromagnetic **Purge Pulse** (`0.52s` cooldown) to destroy red Slag Cores |
| **`P`** or **`Escape`** | Pause gameplay (or resume when already paused) |

*(During active gameplay, the Arrow keys and Spacebar prevent the browser page from scrolling, and switching away from the window automatically resets held keys.)*

---

## 3. Mouse Controls

| Mouse Action | Action |
| :--- | :--- |
| **Left Click** *(Hold & Release on Canvas)* | Clamp and calibrate the targeted Cobalt Part (same as holding & releasing `Space`) |
| **Right Click** *(on Canvas)* | Fire the **Purge Pulse** (same as `E` or `Shift`; right-click menu is disabled on the Canvas) |
| **Left Click** *(on Menu & HUD Buttons)* | Start Game, select levels, open How to Play / Settings, toggle Mute, Pause, or Restart |
| **Drag Sliders** *(in Settings)* | Adjust Background Music Volume and Sound Effects Volume (`0%–100%`) |

*(Note: Simply moving the mouse cursor does **not** steer the caliper—movement stays on `WASD` / `Arrow Keys` so mouse clicks never interfere with flying.)*

---

## 4. Player Movement Controls

- **8-Direction Flight**: Press `W`, `A`, `S`, `D` or any `Arrow Key` (including combinations like `W + D` for diagonals) to steer the Cobalt Caliper in 8 directions.
- **Smooth Acceleration & Stopping**: The caliper accelerates smoothly up to `335` pixels per second and slows down gently when you release the keys.
- **Clamping Stability**: While holding `Space` or `Left Click` on a target part, your movement speed lowers (`0.35×`) and magnetic assist keeps the caliper centered over the part.

---

## 5. Caliper Adjustment Controls

- **Implemented (Hold-and-Release Clamping)**:
  - Holding **`Space`** or **Left Mouse Button** closes the caliper's sliding jaw smoothly from `68.0 mm` down toward `0 mm`.
  - Watching the **Vernier Clamp Gauge** above the part and releasing right inside the glowing **Cobalt Tolerance Band** completes the measurement.
- **Planned / Not Yet Implemented**:
  - Separate manual keys to widen or narrow the jaws step by step (or adjusting jaw width with the mouse wheel) are **Planned / Not Yet Implemented**.

---

## 6. Part Selection Controls

- **Implemented (Automatic Proximity Lock)**:
  - You do not need to press a separate button to select a part. Simply fly within `66` pixels of a valid Cobalt Part (or `82` pixels of the unlocked Sovereign Core in Level 5), and a dashed cyan targeting ring automatically highlights the closest valid specimen.
- **Planned / Not Yet Implemented**:
  - Clicking a distant part across the screen or pressing a key to cycle between multiple targets is **Planned / Not Yet Implemented**.

---

## 7. Part Sorting Controls

- **Implemented (Calibrate vs. Purge)**:
  - **Valid Cobalt Parts**: Calibrate them directly using **`Space`** or **Left Click**.
  - **Defective Red Slag Cores** *(Levels 2, 4, and 5)*: Reject and vaporize them using the **Purge Pulse** (**`E`**, **`Shift`**, or **Right Click**).
- **Planned / Not Yet Implemented**:
  - Dedicated sorting controls to manually drag or route measured parts into separate "Pass" or "Reject" bins are **Planned / Not Yet Implemented**.

---

## 8. Pause and Resume Controls

- **To Pause**: Press **`P`**, press **`Escape`**, or click the **Pause (`⏸`)** button in the top-right HUD. Gameplay, hazards, and the countdown timer freeze immediately and the Pause Screen appears.
- **To Resume**: Press **`P`** or **`Escape`** again, or click **Resume Game** on the Pause Screen.

---

## 9. Restart Controls

- **Implemented (HUD & Menu Buttons)**:
  - Click the **Restart (`↻`)** icon button in the top-right HUD during gameplay to restart the current level immediately.
  - Open the Pause Screen (`P` / `Esc`) and click **Restart Level**.
  - On the **Level Complete**, **Grand Victory**, or **Game Over** screens, click **Replay**, **Replay Finale**, or **Retry Level**.
- **Planned / Not Yet Implemented**:
  - A dedicated single-key keyboard shortcut for instant restart (such as pressing `R`) is **Planned / Not Yet Implemented**.

---

## 10. Basic Control Instructions for Beginners

If this is your first time playing **Cobalt Caliper**, follow these 4 easy steps in **Level 1 (Shallow Vein Bay)**:

1. **Fly Around**: Use the **Arrow Keys** (or **`W A S D`**) to fly toward a glowing blue **Cobalt Shard**—just touch it to collect it.
2. **Line Up on a Cobalt Ingot**: Fly close to a drifting blue ingot until a dashed cyan ring appears around it.
3. **Hold & Release to Measure**: Press and **hold `Space`** (or **Left Click**). Watch the needle slide across the millimeter bar above the ingot, and **let go** as soon as the bar turns green and says `IN ZONE - RELEASE!` or `PERFECT! RELEASE!`.
4. **In Level 2 and Beyond**: Whenever you see a jagged red-orange `SLAG [E]` core, stay slightly back and tap **`E`** or **`Shift`** (or **Right Click**) to blast it safely with your Purge Pulse!
