# ❄️ snowdust

Turn any website into a snow globe. Soft snowflakes drift over your page, and when you shake the mouse the snow swirls up, then slowly settles and piles up along the bottom.

![snowdust demo](docs/demo.gif)
<!-- Swap docs/demo.gif for your own screen recording any time -->

- **Under 5 KB gzipped** (about 4.7 KB, crystal flake picture included), zero dependencies
- One full-screen `<canvas>` with `pointer-events: none`, so clicks pass straight through
- Real crystal snowflakes in many sizes that turn and tip as they fall, with a soft glow and a few blurred far-away flakes for depth
- Slow snowfall that falls straight from top to bottom (add `wind` if you want it to drift)
- Shake the cursor and the snow swirls, then eases back down
- Snow gently piles up along the bottom of the screen
- Plain JavaScript, a `<script>` tag, ESM, UMD and TypeScript types
- Respects `prefers-reduced-motion`, pauses in hidden tabs, handles resize and retina screens

> **Live demo:** _add your link here after you deploy the demo (see "Demo page" below)_

## Install

```bash
npm install snowdust
```

## Use it

```js
import { snowGlobe } from "snowdust";

snowGlobe(); // that's it
```

With options:

```js
snowGlobe({ count: 150, color: "#fff", shake: true, pileUp: true, wind: 0.3 });
```

### No build step (script tag)

```html
<script src="https://unpkg.com/snowdust"></script>
<script>
  SnowGlobe.snowGlobe({ count: 150 });
</script>
```

### Stop it, or remove it

```js
const globe = snowGlobe();

globe.stop();              // hide the snow and pause
globe.start();             // bring it back
globe.update({ wind: -0.5 }); // change any option while it runs
globe.shake(1);            // shake the globe from code (0 to 1)
globe.destroy();           // remove the canvas and listeners for good
globe.isRunning;           // true / false
```

You can also call the helpers without keeping a reference:

```js
import { stop, destroy } from "snowdust";

stop();    // hide the snow on every globe
destroy(); // remove every globe from the page
```

### Your own flake picture

```js
snowGlobe({ image: "/my-flake.png", size: [10, 30] });
```

### Snow inside one element only

```js
snowGlobe({ container: document.querySelector("#hero") });
```

## Options

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `count` | `number` | `120` | How many snowflakes. |
| `color` | `string` | `"#fff"` | Any CSS colour for the built-in flakes and the snow pile. |
| `size` | `[number, number]` | `[7, 24]` | Smallest and biggest flake diameter in px. |
| `speed` | `number` | `1` | Fall speed multiplier. |
| `wind` | `number` | `0` | Sideways wind. Negative blows left, positive blows right. |
| `shake` | `boolean` | `true` | Shaking the mouse (fast back-and-forth) swirls the snow. Normal mouse movement does nothing. |
| `pileUp` | `boolean` | `true` | Let snow settle along the bottom edge. |
| `glow` | `boolean` | `true` | Soft glow around every flake. |
| `image` | `string` | built-in crystal | Use your own picture (URL or data URI) as the flake. A PNG with a transparent background works best. |
| `zIndex` | `number` | `9999` | `z-index` of the canvas. |
| `container` | `HTMLElement` | page | Render inside this element instead of covering the whole page. |
| `respectReducedMotion` | `boolean` | `true` | Show still snow (no motion) for people who ask for reduced motion. |

All options are optional, and `snowGlobe()` with no arguments works out of the box.

## How the shake works

Moving the mouse normally never disturbs the snow, so it keeps falling calmly. A quick swipe pushes the nearby flakes aside in a little whirl. A real shake (fast back-and-forth) shakes the whole globe: flakes are carried around in drifting swirls, some of the pile is kicked back into the air, and then everything eases back down slowly. It is fast to start, slow to settle.

## Accessibility and performance

- The canvas is `aria-hidden` and `pointer-events: none`, so it never gets in the way of screen readers, clicks or taps.
- With "reduce motion" turned on in the system settings you get still snow, and it switches live if the setting changes. Set `respectReducedMotion: false` only if you really mean it.
- The animation pauses while the tab is hidden.
- Flakes are drawn once to small offscreen sprites and stamped each frame, so a few hundred stay smooth. The canvas resolution is capped at 2x on retina screens.

## Browser support

Any modern browser with `<canvas>`, `requestAnimationFrame` and `ResizeObserver` (Chrome, Edge, Firefox, Safari). Safe to import on the server (Next.js, Astro, Nuxt): it does nothing until it runs in a browser.

## Demo page

```bash
npm install
npm run dev          # cosy night-sky demo at http://localhost:5173
npm run build:demo   # static build in demo-dist/, ready for GitHub Pages or Vercel
```

On the demo page press **F** for a 16:9 fullscreen stage (handy for screen recording), and **S** to shake the globe from the keyboard.

## Development

```bash
npm install
npm run typecheck
npm run build        # ESM + UMD + types in dist/, then checks the size budget
```

## Releasing

1. `npm run check`
2. `npm publish --dry-run` and look at the file list. It should only contain `dist`, `README.md` and `LICENSE`.
3. `npm publish`
4. Tag the release: `git tag v0.1.0 && git push --tags`

## Also by me

🌸 [sakura-rain](https://github.com/neetikapaliwal98/sakura-rain): falling sakura petals for any website.

## License

MIT

---

Made with 🤍 by [@nikkilogsoff](https://www.instagram.com/nikkilogsoff/) on Instagram
