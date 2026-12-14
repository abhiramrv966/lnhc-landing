import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export let lenis = null

export function initMotion(root, baPos) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  lenis = new Lenis({ anchors: { offset: -20 } })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // Split the statement into words so they can light up as you scroll.
  const words = root.querySelector('[data-words]')
  if (words) words.innerHTML = words.textContent.trim().split(/\s+/).map((w) => `<span>${w}</span>`).join(' ')

  const ctx = gsap.context(() => {
    gsap.from('[data-hero-img]', { scale: 1.12, duration: 2.4, ease: 'power3.out' })
    gsap.from('[data-hero-in]', { y: 30, opacity: 0, duration: 1.3, ease: 'power3.out', stagger: 0.12, delay: 0.3 })
    gsap.from('.hdr-in', { opacity: 0, duration: 1, delay: 0.6 })
    gsap.to('[data-hero-img]', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, { y: 40, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
    })
    gsap.utils.toArray('[data-stagger]').forEach((el) => {
      gsap.from(el.children, { y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 86%' } })
    })

    if (words) {
      gsap.fromTo(words.children, { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: words, start: 'top 80%', end: 'bottom 45%', scrub: true } })
    }

    // Before/after: sweep the handle once so people see it can move.
    const ba = root.querySelector('[data-ba]')
    if (ba && baPos) {
      const o = { v: 85 }
      gsap.to(o, { v: 50, duration: 1.6, ease: 'power3.inOut', onUpdate: () => (baPos.value = o.v), scrollTrigger: { trigger: ba, start: 'top 65%', once: true } })
    }
  }, root)

  return () => {
    ctx.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}
