# G0955: Cobalt Caliper — Canvas Configuration

This document explains how the HTML5 `<canvas>` element is set up and used in **Cobalt Caliper** in simple, beginner-friendly English.

---

## 1. What Is HTML5 Canvas?

HTML5 **Canvas** (`<canvas>`) is a built-in HTML element that works like a digital drawing board inside a web page. Unlike regular HTML elements (such as buttons, headings, or paragraphs), a Canvas does not hold separate HTML tags for every moving object. Instead, JavaScript draws shapes, lines, colors, and text directly onto the Canvas pixel by pixel.

In [index.html](../index.html), the game defines one Canvas element:

```html
<canvas id="gameCanvas" width="960" height="540" aria-label="Cobalt Caliper Game Canvas">
  Your browser does not support HTML5 Canvas.
</canvas>
```

---

## 2. Why Canvas Is Used in This 2D Game

In **Cobalt Caliper**, many objects move and change every fraction of a second: the player's caliper unit, sliding vernier jaws, drifting alloy parts, spinning cobalt shards, laser beams, crusher pistons, plasma mines, shockwave rings, and spark particles.

Using HTML5 Canvas makes this smooth and fast because:
- It lets JavaScript draw and update dozens of moving shapes every frame in one place.
- Custom geometric objects—like the vernier scale ticks, shrinking tolerance ring, and caliper jaws—can be drawn cleanly using math and coordinates (`x`, `y`).
- It keeps the interface clean: HTML/CSS handles menus and HUD overlays on top, while Canvas handles all fast 2D action underneath.

---

## 3. Canvas Width and Height

The Canvas has a fixed internal drawing resolution set directly on the `<canvas>` tag in [index.html](../index.html):

- **Width**: `960` pixels
- **Height**: `540` pixels

This matches a standard **16:9** widescreen aspect ratio and matches the arena bounds defined as `ARENA.width = 960` and `ARENA.height = 540` in [js/entities.js](../js/entities.js).

To make the game fit comfortably on different laptop screen sizes without stretching or cutting off the playfield, [css/style.css](../css/style.css) places the Canvas inside `.stage-frame` (`aspect-ratio: 16 / 9`) and sets `#gameCanvas` to `width: 100%; height: 100%;`. That way, the internal coordinate system always stays `960 × 540`, while the browser scales the display size cleanly to fit the window.

---

## 4. How JavaScript Connects with Canvas

JavaScript connects to the Canvas in two simple steps:

1. **Find the Canvas element in the page**:
   In [js/main.js](../js/main.js), JavaScript grabs the `<canvas>` by its `id`:
   ```js
   const canvas = document.getElementById("gameCanvas");
   const renderer = new CobaltRenderer(canvas);
   ```
2. **Request the drawing tool (rendering context)**:
   Inside `CobaltRenderer` in [js/renderer.js](../js/renderer.js), the constructor stores the Canvas and calls `canvas.getContext("2d")`:
   ```js
   this.canvas = canvas;
   this.ctx = canvas.getContext("2d");
   ```

Once `this.ctx` is stored, every drawing method in `CobaltRenderer` uses it to paint on `gameCanvas`.

---

## 5. What Is the 2D Rendering Context?

The **2D rendering context** (`CanvasRenderingContext2D`, stored as `this.ctx`) is the JavaScript object that provides all the 2D drawing commands—like choosing colors, setting line thickness, and drawing rectangles, circles, polygons, gradients, and text.

If `<canvas>` is the blank paper, `ctx` is the set of pens, brushes, and rulers JavaScript uses to draw on that paper.

---

## 6. How Game Objects Are Drawn on Canvas

Every object in **Cobalt Caliper** is drawn in layers inside `renderGame(state)` in [js/renderer.js](../js/renderer.js) using standard 2D context methods:

- **Backgrounds & Grids**: Painted with `createLinearGradient()`, `fillRect()`, `moveTo()`, `lineTo()`, and `stroke()`.
- **Environment Motifs**: Tracks, magnetic conveyor chevrons, cryo-crystal corners, forge edge vents, and singularity rings are drawn using paths (`beginPath()`, `arc()`, `lineTo()`).
- **Hazards**: Arc pylons, sweeping lasers, hydraulic crushers, and plasma mines use combinations of `arc()`, `fillRect()`, `strokeRect()`, and dashed warning lines (`setLineDash()`).
- **Cobalt Shards & Parts**: Drawn at each entity's `(x, y)` coordinates using rotated polygons (`translate()`, `rotate()`, `moveTo()`, `lineTo()`, `closePath()`), rounded rectangles (`roundRect()`), and `fillText()` for millimeter labels.
- **Player Cobalt Caliper**: Drawn with a silver top beam, ruler tick marks, fixed left jaw, sliding cobalt right jaw (whose gap changes with `player.jawMm`), thruster trail, and laser line.
- **Live Vernier Clamp Gauge & Popups**: Drawn on top of the scene during clamping so the millimeter track, tolerance band, moving needle, and score popups stay easy to read.

---

## 7. How Canvas Helps Create Animations

Canvas creates smooth animation by **redrawing the entire scene on every frame**, just like a flipbook:

1. In [js/main.js](../js/main.js), the `loop(ts)` function calculates `dt` (delta time—the fraction of a second since the previous frame).
2. If the game is actively playing, `updateGame(dt)` updates object positions, rotations, timers, hazards, particles, and shockwave rings.
3. Next, `renderer.renderGame(appState.game)` (or `renderer.renderMenuBackdrop(appState.elapsed)` on menus) paints the fresh frame over the Canvas (`fillRect(0, 0, ARENA.width, ARENA.height)` covers the previous frame's background).
4. Finally, `requestAnimationFrame(loop)` asks the browser to run `loop` again on the next screen refresh (typically 60 times per second).

Because each frame updates coordinates slightly based on `dt`, movement, spinning shards, closing caliper jaws, and fading particles look smooth on different screens.

---

## 8. How Canvas Supports a 2D Browser Game

HTML5 Canvas gives **Cobalt Caliper** everything needed to run directly in a modern web browser without plugins or external game engines:

- **Built into every modern browser**: Players can open [index.html](../index.html) locally on any Windows laptop with zero installation.
- **Consistent 2D coordinate space**: A fixed `960 × 540` Canvas coordinate grid makes collision checks, spawning bounds, and object alignment predictable regardless of screen size.
- **Responsive visual scaling**: CSS scales the 16:9 stage frame cleanly to fit laptops of different resolutions while Canvas keeps graphics crisp.
- **Clean separation of responsibilities**: HTML and CSS manage crisp UI buttons, menus, and HUD readouts, while Canvas focuses purely on real-time 2D rendering and animation.
