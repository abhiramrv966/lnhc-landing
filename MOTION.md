# Clinic site animation kit

The motion setup used on the **K1 Danta Studio** and **LakshmiNarayan Dental Health Care** sites. Use it as the starting point for any new clinic site, so every site gets the same polished feel.

- Stack: Vue 3 + Vite, **GSAP** (with ScrollTrigger), **Lenis** smooth scroll, Pinia, vite-plugin-pwa.
- All animation lives in one file, `src/motion.js`. Pages opt in by adding `data-*` attributes to elements. No animation code goes inside components.
- Everything switches off when the visitor has **Reduce Motion** turned on.

---

## 1. Install

```bash
npm i vue pinia gsap lenis
npm i -D vite @vitejs/plugin-vue vite-plugin-pwa
```

## 2. What each attribute does

| Attribute / class | Put it on | What happens | Settings |
|---|---|---|---|
| `data-hero-img` | The full-screen hero `<img>` | Settles from 112% to 100% on load, then drifts slowly as you scroll | 2s, `power3.out`; drift `yPercent: 10` scrubbed |
| `data-hero-in` | Each hero text block (label, headline, buttons) | Rises 40px and fades in, one after another | 1.1s, stagger 0.12s, delay 0.2s |
| `.hdr-in` | The header's inner wrapper | Drops in 24px from above | 1s, delay 0.4s |
| `data-reveal` | Any section heading or block | Rises 48px and fades in when 88% down the screen | 1s, plays once |
| `data-stagger` | A list or grid; its **children** animate | Each child rises 60px and fades in, one after another | 0.9s, stagger 0.08s, plays once |
| `data-zoom` | An image (or a wrapper around images) inside a frame with `overflow: hidden` | Zooms from 115% to 100% while scrolling into view | Scrubbed from "top bottom" to "center center" |
| `data-count="7"` | A number | Counts up from 0 | 1.4s, `power2.out`, plays once |
| `.smiles` + `data-split-top` / `data-split-bot` / `data-split-label` + `.smiles-content` | The smile library (see section 5) | A close-up smile is pinned, then splits open top and bottom as you scroll, revealing the gallery behind it | Pinned 230–240vh, scrub 0.6 |
| `data-words` | A paragraph | Each word lights up as you scroll past | opacity 0.15 → 1, scrubbed |
| `data-ba` | The before/after frame | The handle sweeps from 85% to 50% once, so people see it moves | 1.6s, `power3.inOut` |

The last two (`data-words`, `data-ba`) are LakshmiNarayan additions. They are optional.

## 3. `src/motion.js`

```js
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Live binding: App.vue pauses it while the menu is open.
export let lenis = null

export function initMotion(root, baPos) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -20 } })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  const words = root.querySelector('[data-words]')
  if (words) words.innerHTML = words.textContent.trim().split(/\s+/).map((w) => `<span>${w}</span>`).join(' ')

  const ctx = gsap.context(() => {
    gsap.from('[data-hero-img]', { scale: 1.12, duration: 2, ease: 'power3.out' })
    gsap.from('[data-hero-in]', { y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.2 })
    gsap.from('.hdr-in', { y: -24, autoAlpha: 0, duration: 1, ease: 'power3.out', delay: 0.4 })

    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, { y: 48, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
    })
    gsap.utils.toArray('[data-stagger]').forEach((track) => {
      gsap.from(track.children, { y: 60, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: track, start: 'top 85%', once: true } })
    })
    gsap.utils.toArray('[data-zoom]').forEach((img) => {
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'center center', scrub: true } })
    })

    const intro = root.querySelector('.smiles')
    if (intro) {
      gsap.timeline({ scrollTrigger: { trigger: intro, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
        .to('[data-split-top]', { yPercent: -55, ease: 'power1.in' }, 0)
        .to('[data-split-bot]', { yPercent: 55, ease: 'power1.in' }, 0)
        .to('[data-split-label]', { autoAlpha: 0, letterSpacing: '1em', duration: 0.35, ease: 'none' }, 0)
        .from('.smiles-content', { scale: 0.9, autoAlpha: 0.15, ease: 'none' }, 0)
        .to({}, { duration: 0.5 }) // hold the open view before unpinning
    }

    root.querySelectorAll('[data-count]').forEach((el) => {
      const n = { v: 0 }
      el.textContent = '0'
      gsap.to(n, { v: +el.dataset.count, duration: 1.4, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(n.v)), scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
    })

    // Optional extras
    gsap.to('[data-hero-img]', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    if (words) {
      gsap.fromTo(words.children, { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: words, start: 'top 80%', end: 'bottom 45%', scrub: true } })
    }
    const ba = root.querySelector('[data-ba]')
    if (ba && baPos) {
      const o = { v: 85 }
      gsap.to(o, { v: 50, duration: 1.6, ease: 'power3.inOut', onUpdate: () => (baPos.value = o.v), scrollTrigger: { trigger: '.smiles', start: 'top -75%', once: true } }) // once the split has opened
    }
  }, root)

  return () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
}
```

## 4. Wiring it into `App.vue`

```js
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { initMotion, lenis } from './motion'

const root = ref(null)          // <div ref="root"> wraps the whole page
const pos = ref(50)             // before/after handle position, if the page has one
let stop = () => {}
onMounted(() => { stop = initMotion(root.value, pos) })
onBeforeUnmount(() => stop())

// Freeze the page behind an open menu.
watch(() => ui.menuOpen, (open) => (open ? lenis?.stop() : lenis?.start()))

// Menu and nav links: smooth scroll to a section.
function go(href) {
  ui.menuOpen = false
  lenis?.start()                // must restart BEFORE scrollTo, or the jump is ignored
  const el = document.querySelector(href)
  if (!el) return
  lenis ? lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView({ behavior: 'smooth' })
}
```

## 5. Smile library split reveal: markup and CSS

Put the **whole gallery inside `.smiles-content`**, so the split opens onto something real. If only a title sits behind the split, the pinned screen looks empty while scrolling (LakshmiNarayan's first version had this problem).

```html
<section id="smiles" class="smiles">
  <div class="smiles-pin">
    <div class="smiles-content">
      <span>Smile library</span>
      <h2>See the <em>difference.</em></h2>
      <!-- the gallery: K1 uses a photo carousel, LakshmiNarayan a before/after slider + case buttons -->
    </div>
    <div class="split split-top" data-split-top><img src="close-up-smile.jpg" alt=""></div>
    <div class="split split-bot" data-split-bot><img src="close-up-smile.jpg" alt=""></div>
    <div class="split-label" data-split-label>Every smile tells a story</div>
  </div>
</section>
```

```css
.smiles { position: relative; height: 230vh; }
.smiles-pin { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.smiles-content { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: clamp(14px, 2.4vh, 26px); padding: 84px 20px 24px; text-align: center; }
.split { position: absolute; inset: 0; pointer-events: none; will-change: transform; }
.split img { width: 100%; height: 100%; object-fit: cover; }
.split-top { clip-path: inset(0 0 50% 0); }
.split-bot { clip-path: inset(50% 0 0 0); }
.split-label { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; letter-spacing: .4em; text-transform: uppercase; }

@media (prefers-reduced-motion: reduce) {
  .smiles { height: auto; }
  .smiles-pin { position: relative; height: auto; min-height: 100svh; }
  .smiles-content { position: relative; min-height: 100svh; }
  .split, .split-label { display: none; }
}
```

- Choose a **landscape close-up of a smile** for the split: it splits along the middle, so it should split between the lips.
- Everything inside `.smiles-content` must fit one phone screen (about 812px tall). Size a slider frame with `width: min(100%, 880px, 52svh * 1.6)` so it shrinks on short screens.
- **Before/after photos:** never fake a "before" with a filter over the whole photo; it just looks like a filtered picture. Until the clinic has real patient photos, LakshmiNarayan uses stock close-up smiles with a stain painted only on the teeth (see `public/smiles/`). Teeth are found by brightness plus *low redness* (red minus green is small on teeth, large on lips and skin), limited to an ellipse around the mouth. Swap these for real cases as soon as possible.

## 6. Required global CSS

```css
body { overflow-x: clip; }   /* NOT hidden: hidden breaks sticky headers when Lenis locks the page */
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
.lenis.lenis-stopped { overflow: hidden; }
```

## 7. Lessons learned (avoid these bugs)

- **`overflow-x: hidden` on `body` breaks sticky headers.** When the menu opens, Lenis sets `overflow: hidden` on `html`, which turns `body` into its own scroll box, so the header scrolls away. Use `overflow-x: clip`.
- **Restart Lenis before scrolling.** If the menu is open, Lenis is stopped, and `lenis.scrollTo()` does nothing until `lenis.start()` is called.
- **Keep drop-down menus out of the page flow.** A menu sheet inside a sticky header pushes the page down. When it closes, the page shifts after the scroll target was measured and you land in the wrong place. Use `position: absolute` or a fixed overlay.
- **Don't put `data-zoom` on an element that also has its own transform transition** (like a crossfading image). Wrap the images in a div and put `data-zoom` on the wrapper.
- **Phones:** GSAP runs fully. Lenis leaves finger scrolling native, as it should, but still handles menu-link scrolling and locking the page behind the menu.
- **Reveals use `once: true`**, so content never disappears again when scrolling back up.

## 8. Check before shipping

- [ ] Load the page at 1440px and 390px wide: the hero animates in and there are no console errors.
- [ ] Scroll the whole page: every `data-reveal` and `data-stagger` block appears, and nothing stays invisible.
- [ ] The smile split opens fully and the title is readable before the section unpins.
- [ ] Open the phone menu and tap each link: the menu closes and the page lands just below the header.
- [ ] Turn on Reduce Motion: the page still shows everything, with no animation.
- [ ] `document.documentElement.scrollWidth - innerWidth` is `0` (no sideways scrolling).
