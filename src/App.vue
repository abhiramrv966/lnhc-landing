<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useUi } from './store'
import { initMotion, lenis } from './motion'

const ui = useUi()
const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

const PHONE_PRETTY = '76769 09773'
const TEL = 'tel:+917676909773'
// ponytail: no online booking page yet, so Book calls the clinic. Swap in the booking URL when there is one.
const BOOK = TEL
const ADDRESS = 'Sri Rama Block, 4th Cross, K R Nagar, Mysuru District – 571602'
const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('LakshmiNarayan Dental Health Care, Sri Rama Block, 4th Cross, K R Nagar, Mysuru 571602')
const MAP = 'https://maps.google.com/maps?q=' + encodeURIComponent('Sri Rama Block, 4th Cross, K R Nagar, Karnataka 571602') + '&z=16&output=embed'

const nav = [['#care', 'Treatments'], ['#smiles', 'Smiles'], ['#doctor', 'Doctor'], ['#visit', 'Visit']]

const services = [
  ['Dental implants', 'A permanent replacement for a missing tooth that looks, feels and works like your own.', '1787303856266-8c4f0b61ecf1'],
  ['Root canal treatment', 'Saves a painful, infected tooth instead of removing it.', '1739902526173-06750b78cfb7'],
  ['Crowns & bridges', 'Restores broken or missing teeth so you can bite and smile with confidence again.', '1609918438269-9a4c5f8fe3a4'],
  ['Dentures', 'Comfortable, natural-looking teeth for when several are missing.', '1565134367397-3d1f7af5f4ef'],
  ['Whitening & smile care', 'Brighter, more even teeth, planned around your face and your smile.', '1713078582993-fdd86b1a2c1f'],
  ['Care for children', 'Patient, unhurried check-ups that help little ones feel at ease.', '1630864972901-052dfdc7fba4'],
  ['Cleaning & gum care', 'Regular cleaning and gum care that keeps small problems from becoming big ones.', '1683520701349-3475cc3044c8'],
]

// Stand-in images: "before" is the same photo, toned down. Replace with real patient cases.
const smiles = [
  ['Teeth whitening', 'Several shades brighter in a single visit.', '1790575188407-5f697a0ed65e'],
  ['Stain removal', 'Years of tea and coffee stains, polished away.', '1790575169445-16361a80bfb3'],
  ['Smile refresh', 'Cleaning, polishing and whitening together.', '1663182234283-28941e7612da'],
]

const steps = [
  ['Call us', `Phone ${PHONE_PRETTY}. We're open 10am – 1pm and 5pm – 8pm.`],
  ['Meet the doctor', 'Dr. Hemesh examines your teeth and explains what he finds, in plain words.'],
  ['Agree on a plan', 'You see your options, the number of visits and the cost before anything begins.'],
  ['Gentle treatment', 'Careful, comfortable care, with a follow-up to make sure all is well.'],
]

const faqs = [
  ['What are your timings?', `We're open 10am – 1pm and 5pm – 8pm. Call ${PHONE_PRETTY} to book a time that suits you.`],
  ['Do I need an appointment?', 'Calling ahead keeps your wait short, but you are always welcome to walk in.'],
  ['Does a root canal hurt?', 'The tooth is numbed first, so most people feel about as much as they would with a filling. It ends the pain the infection was causing.'],
  ['How long do implants take?', 'It depends on your gums and bone. The doctor will give you a clear timeline at your first visit.'],
]

const scrolled = ref(false)
const onScroll = () => { scrolled.value = scrollY > innerHeight * 0.8 }

const pos = ref(50)
function pick(i) { ui.smile = i; pos.value = 50 }

function go(href) {
  ui.menuOpen = false
  lenis?.start()
  const el = document.querySelector(href)
  if (!el) return
  lenis ? lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView({ behavior: 'smooth' })
}
watch(() => ui.menuOpen, (open) => (open ? lenis?.stop() : lenis?.start()))

let stop = () => {}
const root = ref(null)
onMounted(() => {
  onScroll()
  addEventListener('scroll', onScroll, { passive: true })
  stop = initMotion(root.value, pos)
})
onBeforeUnmount(() => { removeEventListener('scroll', onScroll); stop() })
</script>

<template>
<div ref="root">
  <header class="hdr" :class="{ solid: scrolled && !ui.menuOpen, open: ui.menuOpen }">
    <div class="wrap hdr-in">
      <a href="#top" class="brand" @click.prevent="go('#top')">
        <img :src="scrolled && !ui.menuOpen ? '/mark.png' : '/mark-white.png'" alt="" width="40" height="33">
        <span>LakshmiNarayan<small>Dental Health Care</small></span>
      </a>
      <nav class="hdr-nav" aria-label="Main">
        <a v-for="[h, l] in nav" :key="h" :href="h" @click.prevent="go(h)">{{ l }}</a>
      </nav>
      <div class="hdr-actions">
        <a :href="TEL" class="hdr-call">{{ PHONE_PRETTY }}</a>
        <a :href="BOOK" class="hdr-book">Book appointment</a>
      </div>
      <a :href="BOOK" class="hdr-book hdr-book-sm">Book</a>
      <button class="burger" :aria-expanded="ui.menuOpen" aria-label="Menu" @click="ui.menuOpen = !ui.menuOpen"><i></i><i></i></button>
    </div>
  </header>

  <Transition name="fade">
    <div v-if="ui.menuOpen" class="menu">
      <nav class="wrap" aria-label="Mobile">
        <a v-for="([h, l], i) in nav" :key="h" :href="h" :style="{ transitionDelay: i * 50 + 'ms' }" @click.prevent="go(h)">{{ l }}</a>
      </nav>
      <div class="wrap menu-foot"><a :href="TEL">{{ PHONE_PRETTY }}</a><span>10am – 1pm · 5pm – 8pm</span></div>
    </div>
  </Transition>

  <!-- Hero -->
  <section id="top" class="hero">
    <img class="hero-img" data-hero-img :src="u('1616391182219-e080b4d1043a', 2400)" alt="A treatment room at the clinic" fetchpriority="high">
    <div class="hero-shade"></div>
    <div class="wrap hero-in">
      <p class="over" data-hero-in>K R Nagar · Mysuru</p>
      <h1 data-hero-in>Gentle dentistry,<br><em>beautifully</em> done.</h1>
      <div class="hero-row" data-hero-in>
        <div class="hero-btns">
          <a :href="BOOK" class="btn btn-light">Book appointment</a>
          <a :href="TEL" class="btn btn-glass">Call now</a>
        </div>
      </div>
    </div>
  </section>

  <main>
    <!-- Statement -->
    <section class="statement wrap">
      <p data-words>We take the time to listen, explain every option plainly, and care for your smile the way we would care for our own family's.</p>
    </section>

    <!-- Treatments -->
    <section id="care" class="care wrap">
      <header class="head" data-reveal>
        <span class="over dark">Treatments</span>
        <h2>Everything your smile needs, <em>in one place.</em></h2>
        <p class="count-line"><b data-count="7">7</b> treatments, one trusted clinic</p>
      </header>
      <div class="care-grid">
        <div class="care-frame" aria-hidden="true">
          <div class="zoom-layer" data-zoom>
            <TransitionGroup name="xfade">
              <img v-for="([, , id], i) in services" v-show="ui.service === i" :key="id" :src="u(id, 1000)" alt="" loading="lazy">
            </TransitionGroup>
          </div>
        </div>
        <ol class="care-list" data-stagger>
          <li v-for="([name, desc, id], i) in services" :key="name" :class="{ on: ui.service === i }">
            <button :aria-expanded="ui.service === i" @click="ui.service = i" @mouseenter="ui.service = i">
              <span class="n">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="t">{{ name }}</span>
            </button>
            <div class="care-body"><div>
              <p>{{ desc }}</p>
              <img class="care-img-sm" :src="u(id, 800)" alt="" loading="lazy">
            </div></div>
          </li>
        </ol>
      </div>
    </section>

    <!-- Smile library: before / after -->
    <section id="smiles" class="smiles">
      <!-- Pinned intro: a close-up smile splits open to reveal the title (same effect as K1). -->
      <div class="smiles-intro">
        <div class="smiles-pin">
          <div class="smiles-content">
            <span class="over">Smile library</span>
            <h2>See the <em>difference.</em></h2>
          </div>
          <div class="split split-top" data-split-top><img :src="u('1663182245833-7dd667277043', 2000)" alt=""></div>
          <div class="split split-bot" data-split-bot><img :src="u('1663182245833-7dd667277043', 2000)" alt=""></div>
          <div class="split-label" data-split-label>Every smile tells a story</div>
        </div>
      </div>
      <div class="wrap smiles-in">
        <div class="smiles-copy" data-reveal>
          <p>Drag the handle to compare before and after.</p>
          <ol class="cases">
            <li v-for="([name, note], i) in smiles" :key="name">
              <button :class="{ on: ui.smile === i }" @click="pick(i)">
                <span>{{ String(i + 1).padStart(2, '0') }}</span>
                <b>{{ name }}</b>
                <small>{{ note }}</small>
              </button>
            </li>
          </ol>
        </div>
        <div class="ba" data-reveal data-ba :style="{ '--pos': pos + '%' }">
          <img class="ba-after" :src="u(smiles[ui.smile][2], 1400)" :alt="smiles[ui.smile][0] + ', after'">
          <img class="ba-before" :src="u(smiles[ui.smile][2], 1400)" :alt="smiles[ui.smile][0] + ', before'" aria-hidden="true">
          <span class="ba-tag l">Before</span><span class="ba-tag r">After</span>
          <span class="ba-line" aria-hidden="true"><i>⟷</i></span>
          <input v-model.number="pos" type="range" min="0" max="100" step="0.5" aria-label="Compare before and after">
        </div>
      </div>
    </section>

    <!-- Doctor -->
    <section id="doctor" class="doctor wrap">
      <div class="doc-card" data-reveal>
        <img src="/mark.png" alt="" width="180" height="147">
      </div>
      <div class="doc-copy" data-reveal>
        <span class="over dark">Your dentist</span>
        <h2>Dr. <em>Hemesh</em></h2>
        <p class="role">Dental Surgeon · KSDC Reg. No. 59155A</p>
        <p>Every visit starts with a conversation. Dr. Hemesh listens to what is bothering you, shows you what he sees, and only suggests treatment you truly need, from a simple filling to a complete new smile.</p>
      </div>
    </section>

    <!-- How a visit works -->
    <section id="visit" class="steps wrap">
      <header class="head" data-reveal>
        <span class="over dark">Your visit</span>
        <h2>Simple, <em>from the first call.</em></h2>
      </header>
      <ol class="step-row" data-stagger>
        <li v-for="([t, d], i) in steps" :key="t"><span>0{{ i + 1 }}</span><h3>{{ t }}</h3><p>{{ d }}</p></li>
      </ol>
    </section>

    <!-- FAQ -->
    <section class="faq wrap">
      <header class="head" data-reveal>
        <span class="over dark">Questions</span>
        <h2>Good to <em>know.</em></h2>
      </header>
      <div class="faq-list" data-stagger>
        <details v-for="[q, a] in faqs" :key="q"><summary>{{ q }}</summary><p>{{ a }}</p></details>
      </div>
    </section>

    <!-- Contact -->
    <section class="contact wrap">
      <div class="contact-card" data-reveal>
        <span class="over">Find us</span>
        <h2>Visit the <em>clinic.</em></h2>
        <dl>
          <div><dt>Address</dt><dd>{{ ADDRESS }}</dd></div>
          <div><dt>Phone</dt><dd><a :href="TEL">{{ PHONE_PRETTY }}</a></dd></div>
          <div><dt>Hours</dt><dd>10am – 1pm · 5pm – 8pm</dd></div>
        </dl>
        <div class="hero-btns">
          <a :href="TEL" class="btn btn-light">Call now</a>
          <a :href="DIRECTIONS" target="_blank" rel="noopener" class="btn btn-glass">Get directions</a>
        </div>
      </div>
      <div class="map" data-reveal><iframe title="Map to LakshmiNarayan Dental Health Care" :src="MAP" loading="lazy"></iframe></div>
    </section>
  </main>

  <footer class="foot">
    <div class="wrap">
      <p class="foot-word">LakshmiNarayan<br><em>Dental Health Care</em></p>
      <div class="foot-row">
        <span>Dr. Hemesh, Dental Surgeon</span>
        <span>10am – 1pm · 5pm – 8pm</span>
        <span>{{ ADDRESS }}</span>
        <a :href="TEL">{{ PHONE_PRETTY }}</a>
      </div>
    </div>
  </footer>
</div>
</template>
