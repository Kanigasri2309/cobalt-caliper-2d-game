# G0955: Cobalt Caliper — Game Settings Documentation

This document explains all options in the **Settings** menu and related system controls in **Cobalt Caliper** in simple, beginner-friendly English. Every setting listed here is verified against [index.html](../index.html), [css/style.css](../css/style.css), [js/main.js](../js/main.js), and [js/storage.js](../js/storage.js), and any unimplemented options are clearly marked as **Planned / Not Yet Implemented**.

---

## 1. Introduction to Game Settings

The **Settings** screen (`#settingsOverlay`, titled **SYSTEM AUDIO & DATA**) lets players customize how **Cobalt Caliper** sounds and manage their saved campaign progress. You can open Settings either from the **Main Menu** (`⚙ Settings`) or mid-level from the **Pause Screen** (`⚙ Settings`), and pressing **← Back** returns you right back to where you came from.

---

## 2. Purpose of the Settings Menu

The Settings menu exists so players can adjust their experience at any time without losing progress:

- **Control Audio Comfortably**: Balance background music and sound effects independently or mute all sound with one click.
- **Save Preferences Automatically**: Changes are saved immediately in the browser's `localStorage` (`cobalt_caliper_save_v1`) so your preferred volumes stay active the next time you open the game.
- **Manage Save Data**: Includes a safe two-step **Reset Save** button (`Reset Save` → `Confirm Reset?` within `3.5` seconds) to clear high scores, stars, and level unlocks while keeping your audio preferences intact.

---

## 3. Sound Volume Settings

**Cobalt Caliper** provides a **Master Audio Mute** control alongside separate sliders for music and sound effects:

- **Master Audio Mute (`#btnToggleMute`)**: Silences or restores all game audio (both music and sound effects) immediately through `masterGain`.
- **Quick Mute Buttons**: For convenience, the same mute toggle is also available directly on the **Main Menu** (`🔊 Sound: ON` / `🔇 Sound: OFF`) and in the **top-right HUD** (`🔊` / `🔇`) during gameplay—and all three buttons stay synchronized.
- **Planned / Not Yet Implemented**: A separate **Master Volume Slider** (`0%–100%`) in addition to the Music and SFX sliders is **Planned / Not Yet Implemented**.

---

## 4. Background Music Settings

- **Implemented (`#musicVolumeSlider`)**:
  - A smooth range slider from **`0%` to `100%`** (default: **`70%`**, stored as `musicVolume: 0.7`).
  - Displays the live percentage (`#musicVolumeValue`) and updates the Web Audio `musicGain` node immediately as you drag—even while paused mid-level.
  - Setting the slider to `0%` turns off background music while letting sound effects continue playing.
- **Planned / Not Yet Implemented**: Choosing a custom track manually or toggling music on/off separately from the slider is **Planned / Not Yet Implemented**.

---

## 5. Sound Effect Controls

- **Implemented (`#sfxVolumeSlider`)**:
  - A smooth range slider from **`0%` to `100%`** (default: **`85%`**, stored as `sfxVolume: 0.85`).
  - Displays the live percentage (`#sfxVolumeValue`), updates `sfxGain` immediately, and plays a sample button click (`Audio.playClick()`) when you release the slider so you can hear the new volume right away.
- **Planned / Not Yet Implemented**: Separate volume sliders for UI clicks vs. gameplay/hazard sound effects are **Planned / Not Yet Implemented**.

---

## 6. Full-Screen Display Settings

- **Current Behavior**:
  - There is **no built-in Fullscreen button** inside the **Settings** menu (`#settingsOverlay`).
  - Instead, the game automatically scales to fill almost the entire browser window (`100vw × 100vh`) using responsive CSS (`stage-frame`), and players on Windows laptops can press **`F11`** in Chrome, Edge, or Firefox to enter browser full-screen mode cleanly.
- **Planned / Not Yet Implemented**:
  - An in-game **Fullscreen On/Off** toggle button inside the Settings menu (using the browser Fullscreen API) is **Planned / Not Yet Implemented**.

---

## 7. Graphics and Display Options

- **Implemented Automatic Display Scaling**:
  - The `.stage-frame` container ([css/style.css](../css/style.css)) automatically keeps a crisp **16:9 aspect ratio** (`aspect-ratio: 16 / 9`, up to `1180px` wide) centered inside a dark cobalt-blue viewport so the `960 × 540` Canvas never stretches or clips on different laptop screen sizes.
- **Planned / Not Yet Implemented**:
  - Manual graphics settings—such as **Low / Medium / High particle quality**, **Reduce Screen Shake toggle**, **High-Contrast / Colorblind mode**, or **FPS counter toggle**—are **Planned / Not Yet Implemented**.

---

## 8. Keyboard and Control Settings

- **Implemented Control Reference**:
  - Controls are fixed and clearly explained on the **How to Play** screen (`#howToPlayOverlay`) and the bottom in-game **hint bar** (`WASD` / `Arrow Keys`, `Space` / `Left Click`, `E` / `Shift` / `Right Click`, `P` / `Esc`).
  - There are **no keyboard or mouse settings** inside the Settings menu right now.
- **Planned / Not Yet Implemented**:
  - **Custom key rebinding**, **movement sensitivity sliders**, and **mouse-steering options** inside Settings are **Planned / Not Yet Implemented**.

---

## 9. Pause and Resume Options

- **Implemented (`#pauseOverlay`)**:
  - While playing, pressing **`P`**, **`Escape`**, or clicking the HUD **Pause (`⏸`)** button freezes gameplay and opens the **Calibration Paused** menu.
  - From the Pause screen, you have four options:
    1. **▶ Resume Game**: Returns immediately to the paused level.
    2. **↻ Restart Level**: Resets the current level from the beginning.
    3. **⚙ Settings**: Opens the **Settings** screen directly (`settingsReturnTo = "pause"`) so you can adjust audio mid-run and click **← Back** to return to the Pause screen.
    4. **Main Menu**: Exits the current run and returns to the Main Menu.

---

## 10. How Settings Improve the Player Experience

- **Play Anywhere Quietly or Loudly**: Separate Music and SFX sliders plus instant Mute buttons let players adapt the audio to headphones, speakers, or quiet rooms.
- **Zero Frustration Across Sessions**: Saving volume, mute state, unlocked levels, and scores in `localStorage` means you never have to re-configure audio every time you launch [index.html](../index.html).
- **Safe Experimentation**: Accessing Settings directly from the Pause screen lets players fine-tune sound without losing their current level run, while the two-step Reset Save button prevents accidental progress deletion.
