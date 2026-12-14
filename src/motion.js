// Animation set shared with the K1 Danta site. See MOTION.md for how to reuse it.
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

  // Split the statement into words so they can light up as you scroll.
  const words = root.querySelector('[data-words]')
  if (words) words.innerHTML = words.textContent.trim().split(/\s+/).map((w) => `<span>${w}</span>`).join(' ')

  const ctx = gsap.context(() => {
    // Hero: photo settles in, copy rises, header drops in.
    gsap.from('[data-hero-img]', { scale: 1.12, duration: 2, ease: 'power3.out' })
    gsap.from('[data-hero-in]', { y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.2 })
    gsap.from('.hdr-in', { y: -24, autoAlpha: 0, duration: 1, ease: 'power3.out', delay: 0.4 })

    // Section copy and blocks fade up as they enter.
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, { y: 48, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
    })

    // Lists and grids stagger in.
    gsap.utils.toArray('[data-stagger]').forEach((track) => {
      gsap.from(track.children, { y: 60, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: track, start: 'top 85%', once: true } })
    })

    // Images inside frames: slow zoom-out as they come into view.
    gsap.utils.toArray('[data-zoom]').forEach((img) => {
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'center center', scrub: true } })
    })

    // Smile library: the smile splits open as you scroll, revealing the title.
    const intro = root.querySelector('.smiles')
    if (intro) {
      gsap.timeline({ scrollTrigger: { trigger: intro, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
        .to('[data-split-top]', { yPercent: -55, ease: 'power1.in' }, 0)
        .to('[data-split-bot]', { yPercent: 55, ease: 'power1.in' }, 0)
        .to('[data-split-label]', { autoAlpha: 0, letterSpacing: '1em', duration: 0.35, ease: 'none' }, 0)
        .from('.smiles-content', { scale: 0.9, autoAlpha: 0.15, ease: 'none' }, 0)
        .to({}, { duration: 0.5 }) // hold the open view before unpinning
    }

    // Numbers count up.
    root.querySelectorAll('[data-count]').forEach((el) => {
      const n = { v: 0 }
      el.textContent = '0'
      gsap.to(n, { v: +el.dataset.count, duration: 1.4, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(n.v)), scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
    })

    // Extras on this site: hero drift, statement words, before/after hint.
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

  return () => {
    ctx.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}
