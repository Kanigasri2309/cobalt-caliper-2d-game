# G0955: Cobalt Caliper — Browser Compatibility

## 1. Introduction

Browser compatibility ensures that **Cobalt Caliper** looks clean, plays smoothly, and responds accurately no matter which modern web browser or computer a player uses. Because the game runs directly from [index.html](../index.html) without external servers or plugins, verifying compatibility across browsers and screen sizes helps guarantee a reliable offline experience for every player.

---

## 2. Supported Browsers

**Cobalt Caliper** is built with standard modern browser APIs and is designed to target the following desktop/laptop browsers:

- **Google Chrome** *(Windows / macOS)* — Supports HTML5 Canvas 2D, Web Audio API (`AudioContext`), CSS Flexbox/Grid, `backdrop-filter`, and `localStorage`.
- **Microsoft Edge** *(Windows)* — Chromium-based engine with matching Canvas, Web Audio, CSS, and storage support.
- **Mozilla Firefox** *(Windows / macOS)* — Supports HTML5 Canvas 2D, Web Audio API, responsive CSS layout, and `localStorage` (note: older Firefox builds without `roundRect` are covered by a built-in polyfill in [js/renderer.js](../js/renderer.js)).
- **Apple Safari** *(macOS)* — Supports HTML5 Canvas 2D, Web Audio (`AudioContext` / `webkitAudioContext` fallback in [js/audio.js](../js/audio.js)), and modern CSS, subject to Safari's user-gesture audio unlock behavior on first click or keypress.

*(Compatibility with each specific browser version must be verified through hands-on testing using the checklist below.)*

---

## 3. HTML, CSS and JavaScript

The game relies solely on core, framework-free web technologies that run natively offline:

- **HTML5 (`index.html`)**:
  - Uses semantic structure (`<main>`, `<header>`, `<section>`), range sliders (`<input type="range">`), and the `<canvas id="gameCanvas" width="960" height="540">` element.
- **CSS3 (`css/style.css`)**:
  - Uses CSS Custom Properties (`:root` variables), Flexbox and CSS Grid layouts, `aspect-ratio: 16 / 9`, `clamp()` responsive sizing, `backdrop-filter: blur(7px)`, `@keyframes` animations, and a `@media (max-width: 820px)` breakpoint.
- **Vanilla JavaScript (`js/*.js`)**:
  - **Canvas 2D Rendering (`CanvasRenderingContext2D`)**: Draws all levels, caliper jaws, parts, hazards, and particles inside [js/renderer.js](../js/renderer.js), including a fallback polyfill for `CanvasRenderingContext2D.prototype.roundRect`.
  - **Animation Loop**: Uses `requestAnimationFrame` with delta-time (`dt`) smoothing in [js/main.js](../js/main.js).
  - **Web Audio API**: Synthesizes music and sound effects locally via `AudioContext || webkitAudioContext` in [js/audio.js](../js/audio.js), unlocked on the first user interaction.
  - **Persistent Save Data**: Uses `window.localStorage` (`cobalt_caliper_save_v1`) in [js/storage.js](../js/storage.js) with `try/catch` safety guards.

---

## 4. Screen Sizes

The `.stage-frame` container in [css/style.css](../css/style.css) uses `width: min(100%, calc((100vh - 32px) * 16 / 9), 1180px)` and `aspect-ratio: 16 / 9` so the `960 × 540` Canvas scales proportionally without stretching:

- **Desktop Monitors** *(e.g., `1920 × 1080` and wider)*: Stage centers cleanly inside the viewport up to `1180px` wide with crisp 16:9 scaling and full HUD visibility.
- **Laptop Screens** *(e.g., `1280 × 720`, `1366 × 768`, `1440 × 900`, `1536 × 864`)*: Automatically fits inside the available height and width without page scrollbars; `F11` fullscreen is also supported by desktop browsers.
- **Tablets** *(landscape / portrait, `<= 820px` width)*: At `820px` or narrower, the `@media (max-width: 820px)` rule adjusts the level-select grid to 2 columns, stacks the How to Play guide and brand header vertically, and hides the bottom `.hud-hint` bar to save space. However, gameplay requires a physical keyboard or mouse.
- **Mobile Phones** *(narrow portrait screens)*: Overlay panels remain scrollable (`overflow-y: auto`), and the 16:9 Canvas shrinks proportionally, but on-screen touch controls are **not implemented**—so mobile browsers are not intended for full gameplay.

---

## 5. Performance

- **Smooth Gameplay**: The `requestAnimationFrame` loop caps `dt` at `0.05s` so physics, caliper jaw clamping, and hazard cycles stay predictable across `60 Hz` and higher refresh-rate displays without teleporting.
- **Fast Loading Time**: Zero external network calls, zero third-party libraries, lightweight SVG emblems, and procedural Web Audio synthesis allow the game to launch almost instantaneously even when opened directly from a local folder (`file://`).
- **Responsive Controls**: Keyboard input (`WASD` / `Arrow Keys`, `Space`, `E`, `Shift`, `P`, `Esc`) prevents unintended page scrolling during play, resets held keys on window `blur`, and pairs with low-latency mouse clamping (`Left Click`) and slag purging (`Right Click`).

---

## 6. Testing Checklist

### Browser Verification
- [ ] **Google Chrome**: Launch `index.html`, verify layout, play Level 1–5, check audio unlock/looping, confirm `localStorage` save works, and verify zero Console errors.
- [ ] **Microsoft Edge**: Launch `index.html`, verify menus, Canvas rendering, Web Audio music/SFX, Pause/Settings, and zero Console errors.
- [ ] **Mozilla Firefox**: Launch `index.html`, verify `roundRect` rendering (jaws, cylinders, gauge box), `backdrop-filter` overlays, audio playback, and zero Console errors.
- [ ] **Apple Safari**: Launch `index.html`, verify `webkitAudioContext` / `AudioContext` unlock on first click, SVG rendering, CSS `aspect-ratio: 16 / 9`, and `localStorage` persistence.

### Screen Size & Display Verification
- [ ] **Desktop (`1920 × 1080`+)**: Verify `.stage-frame` centers at `1180px` max width without distortion.
- [ ] **Standard Laptop (`1366 × 768` / `1280 × 720`)**: Verify the entire 16:9 frame, HUD, and bottom hint bar fit inside the viewport with no vertical or horizontal scrollbars.
- [ ] **Browser Fullscreen (`F11`)**: Verify smooth scaling and centered alignment.
- [ ] **Narrow / Tablet Viewport (`<= 820px`)**: Verify 2-column level grid, stacked How to Play cards, scrollable modals, and zero clipped buttons.
- [ ] **Mobile Viewport (`~375px`)**: Verify menus remain readable without horizontal overflow (noting gameplay requires keyboard/mouse).

---

## 7. Known Limitations

- **Actual Testing Required**: Browser and device compatibility listed above is based on the standard web APIs used in the codebase; full compatibility across specific OS versions and browser releases must be confirmed through manual testing.
- **No Touch / Virtual Controls**: Gameplay relies on keyboard (`WASD` / `Arrow Keys`, `Space`, `E`, `Shift`) and mouse (`Left Click` / `Right Click`), so phones and keyboard-less tablets cannot play without an external keyboard.
- **Browser Autoplay Policy**: Modern browsers block audio until the player clicks or presses a key; Main Menu music starts immediately after the first user interaction.
- **Local Storage Privacy Restrictions**: Strict browser privacy modes or blocked `file://` storage policies in certain browsers may prevent progress and volume settings from persisting after closing the tab (handled safely without crashing via `try/catch` in [js/storage.js](../js/storage.js)).
