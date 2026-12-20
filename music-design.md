# G0955: Cobalt Caliper — Background Music Design

This document explains how background music works in **Cobalt Caliper** in simple, beginner-friendly English. All tracks, tempos, and volume controls described here match what is implemented in [js/audio.js](../js/audio.js), [js/main.js](../js/main.js), [js/storage.js](../js/storage.js), and `assets/sounds/`, with any unimplemented ideas clearly labeled as **Planned / Not Yet Implemented**.

---

## 1. Introduction to Background Music

**Cobalt Caliper** features original, royalty-free electronic background music generated directly in the browser using the **Web Audio API** (`CobaltAudio` in [js/audio.js](../js/audio.js)), plus synthesized `.wav` music files (`bgm_*.wav`) stored locally in `assets/sounds/`.

Because the music is scheduled using a precision lookahead timer (`_scheduleAhead` looking `0.16s` ahead every `40ms`), every track loops seamlessly with **zero gaps or skips** and works 100% offline.

---

## 2. Purpose of Background Music in the Game

Background music sets the mood for each part of the player's journey:

- **Builds Identity**: Creates a calm, futuristic cobalt-tech atmosphere as soon as the player enters the menu.
- **Signals Progression**: Each of the 5 levels has its own musical mood and faster tempo (`100 BPM` → `142 BPM`), matching the rising difficulty underground.
- **Separates Game States**: Distinct tracks immediately tell the player when they are relaxing in the menu, concentrating inside a sector, celebrating a win, or restarting after Game Over.

---

## 3. Main Menu Background Music

- **Track (`menu`)**: Plays at **`88 BPM`** (`assets/sounds/bgm_menu.wav`).
- **Sound & Mood**: Uses a soft `sine` lead arpeggio (`220–392 Hz`) over a warm `triangle` bassline with **no drums** (`drums: false`), creating a calm, spacious laboratory feel while browsing Level Selection, How to Play, or Settings.
- **Browser Autoplay Rule**: Modern browsers require a user click or keypress before playing sound, so `Audio.unlock()` activates the Web Audio context automatically on the player's first interaction.

---

## 4. Gameplay Background Music

During active gameplay, each level starts its own continuous looping track (`Audio.playMusic(level.musicTrack)`):

- Every gameplay track layers a filtered lead arpeggio (`lowpass` at `1600 Hz`), a deep bassline (`lowpass` at `480 Hz`), a synthesized sine kick drum (`125 → 42 Hz`), and crisp high-pass filtered noise hi-hats (`6000 Hz`).
- If you **restart the same level**, `playMusic` sees the same track is already running and keeps the beat flowing smoothly without restarting abruptly.
- During **Pause**, the music continues playing gently in the background at your chosen Music Volume.

---

## 5. Deep-Crust Cobalt Mine Atmosphere

The music reinforces the feeling of descending deeper beneath the planet's crust:

- **Upper Bays**: Gentle, clean `sine` and `triangle` waveforms sound cool, open, and focused.
- **Deeper Forge & Singularity Sectors**: Richer `sawtooth` and `square` waveforms combined with driving kick drums and steady 8th-note hi-hats reflect the heat, machinery, and high-energy tension deep underground.

---

## 6. Music for Different Game Levels

Every level in [js/levels.js](../js/levels.js) and [js/audio.js](../js/audio.js) uses a unique track and tempo:

| Screen / Level | Track ID | Tempo | Lead & Bass Waves | Drum Style | Mood |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Main Menu** | `menu` | `88 BPM` | Sine / Triangle | None | Calm, spacious cobalt ambient |
| **Level 1 (Shallow Vein Bay)** | `level1` | `100 BPM` | Triangle / Sine | Light kick + sparse hi-hat | Welcoming, steady beginner groove |
| **Level 2 (Magnetic Conveyor Shaft)** | `level2` | `112 BPM` | Triangle / Sawtooth | Syncopated kick + offbeat hat | Upbeat industrial refinery pulse |
| **Level 3 (Cryo-Vernier Vault)** | `level3` | `120 BPM` | Sine / Triangle | Driving kick + crisp hats | Shimmering, crystalline tech pulse |
| **Level 4 (Tectonic Forge Core)** | `level4` | `132 BPM` | Sawtooth / Sawtooth | Heavy kick + full 8th-note hats | Urgent, high-pressure action drive |
| **Level 5 (The Sovereign Singularity)** | `level5` | `142 BPM` | Sawtooth / Square | Intense kick + full 8th-note hats | Heroic, fast-paced boss finale |

---

## 7. Music During Challenging Situations

- **Implemented**:
  - **Escalating Level Intensity**: As players reach **Level 4** (`132 BPM` sawtooth drive) and **Level 5** (`142 BPM` boss theme), the music itself becomes noticeably faster and heavier to match crushers, plasma mines, tight tolerances, and the Sovereign Core finale.
  - **Game Over Track (`gameover`)**: If time runs out or Hull Integrity reaches zero, the music drops immediately to a slow **`76 BPM`** descending `sine` motif (`bgm_gameover.wav`) with no drums.
- **Planned / Not Yet Implemented**:
  - Dynamic mid-level music changes—such as automatically speeding up the tempo when the timer falls below `15` seconds, changing layers during a boss phase, or pausing music during the Pause Screen—are **Planned / Not Yet Implemented**.

---

## 8. Victory and Game Completion Music

- **Track (`victory`)**: Plays at **`118 BPM`** (`assets/sounds/bgm_victory.wav`).
- **When It Plays**: Starts immediately upon clearing any level (`triggerLevelWin`) on both the **Level Complete** screen (Levels 1–4) and the **Grand Victory!** screen (Level 5), right alongside the `playLevelWin()` (and `playLevelUnlock()`) fanfare chimes.
- **Mood**: Bright major-key `triangle` arpeggio (`523.25` to `1046.5 Hz`), warm `sine` bass, and celebratory drums.

---

## 9. Music Volume and Mute Settings

Players have full, persistent control over background music:

- **Music Volume Slider**: Located in **Settings** (`0%–100%`, default `70%`), scaled cleanly through `this.musicGain` (`musicVolume * 0.38`) so music stays balanced beneath sound effects.
- **Separate SFX Volume Slider**: Lets players turn music down or off (`0%`) while keeping sound effects active (or vice versa).
- **Master Mute / Unmute Toggle**: Available in **three places**—on the **Main Menu** (`🔊 Sound: ON / 🔇 Sound: OFF`), in the **top-right gameplay HUD** (`🔊 / 🔇`), and inside **Settings** (`Mute Audio / Unmute Audio`).
- **Saved Automatically**: All music volume and mute settings are saved in `localStorage` (`cobalt_caliper_save_v1`) via [js/storage.js](../js/storage.js).

---

## 10. Importance of Background Music for Player Experience

- **Keeps Rhythm During Clamping**: Steady `100–142 BPM` grooves help players get into a focused flow state while timing caliper releases.
- **Makes Every Level Distinct**: Hearing a brand-new musical mood upon unlocking Levels 2, 3, 4, and 5 makes progression feel rewarding and fresh.
- **Respects Player Comfort**: Having separate Music/SFX sliders and an instant Mute button ensures every player can customize audio to suit their environment.
