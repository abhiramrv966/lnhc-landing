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
const HOURS = '10am – 1pm · 5pm – 8pm'
const ADDRESS = 'Sri Rama Block, 4th Cross, K R Nagar, Mysuru District – 571602'
const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('LakshmiNarayan Dental Health Care, Sri Rama Block, 4th Cross, K R Nagar, Mysuru 571602')
const MAP = 'https://maps.google.com/maps?q=' + encodeURIComponent('Sri Rama Block, 4th Cross, K R Nagar, Karnataka 571602') + '&z=16&output=embed'

const nav = [['#care', 'Treatments'], ['#smiles', 'Smiles'], ['#doctor', 'Doctor'], ['#visit', 'Visit us'], ['#faq', 'FAQs']]

// [name, description, Material Symbols icon]
const services = [
  ['Dental implants', 'A permanent replacement for a missing tooth that looks, feels and works like your own.', 'dentistry'],
  ['Root canal treatment', 'Saves a painful, infected tooth instead of removing it.', 'medical_services'],
  ['Crowns & bridges', 'Restores broken or missing teeth so you can bite and smile with confidence.', 'workspace_premium'],
  ['Dentures', 'Comfortable, natural-looking teeth for when several are missing.', 'sentiment_satisfied'],
  ['Teeth whitening', 'Brighter, more even teeth, planned around your smile.', 'auto_awesome'],
  ['Care for children', 'Patient, unhurried check-ups that help little ones feel at ease.', 'child_care'],
  ['Cleaning & gum care', 'Regular cleaning that keeps small problems from becoming big ones.', 'clean_hands'],
]

const trust = [
  ['An experienced dentist', '#doctor', '1653508310895-62141575a3a9'],
  ['Modern treatment rooms', '#visit', '1643660527071-52e37cf7c7ea'],
  ['Calm, gentle visits', '#faq', '1681939278218-a755fb2bf2d3'],
]

const smiles = [
  // ponytail: stand-in cases (stock smiles, before shade simulated on the teeth only). Swap for real patient photos.
  ['Teeth whitening', 'Several shades brighter in a single visit.', 'whitening'],
  ['Stain removal', 'Years of tea and coffee stains, polished away.', 'stains'],
  ['Smile refresh', 'Cleaning, polishing and whitening together.', 'refresh'],
]

const faqs = [
  ['What are your timings?', `We're open every day, ${HOURS}. Call ${PHONE_PRETTY} to book a time that suits you.`],
  ['Do I need an appointment?', 'Calling ahead keeps your wait short, but you are always welcome to walk in.'],
  ['Does a root canal hurt?', 'The tooth is numbed first, so most people feel about as much as they would with a filling. It ends the pain the infection was causing.'],
  ['How long do implants take?', 'It depends on your gums and bone. The doctor will give you a clear timeline at your first visit.'],
  ["What if I'm nervous about going to the dentist?", 'Tell us when you call. We explain each step before we begin, go at your pace, and stop whenever you need a break.'],
]

const pos = ref(50)
function pick(i) { ui.smile = i; pos.value = 50 }

const track = ref(null)
const slide = (dir) => track.value?.scrollBy({ left: dir * track.value.clientWidth * 0.8, behavior: 'smooth' })

function go(href) {
  ui.menuOpen = false
  lenis?.start()
  const el = document.querySelector(href)
  if (!el) return
  lenis ? lenis.scrollTo(el, { offset: -40 }) : el.scrollIntoView({ behavior: 'smooth' })
}
watch(() => ui.menuOpen, (open) => (open ? lenis?.stop() : lenis?.start()))

let stop = () => {}
const root = ref(null)
onMounted(() => { stop = initMotion(root.value, pos) })
onBeforeUnmount(() => stop())
</script>

<template>
<div ref="root">
  <div class="topbar">
    <div class="wrap topbar-in">
      <span class="topbar-msg">Open every day · {{ HOURS }}</span>
      <a :href="DIRECTIONS" target="_blank" rel="noopener" class="topbar-loc"><i class="ms">location_on</i>K R Nagar, Mysuru</a>
    </div>
  </div>

  <header class="hdr" :class="{ open: ui.menuOpen }">
    <div class="wrap hdr-in">
      <a href="#top" class="brand" @click.prevent="go('#top')">
        <img src="/mark.png" alt="" width="44" height="36">
        <span>LakshmiNarayan<small>Dental Health Care</small></span>
      </a>
      <nav class="hdr-nav" aria-label="Main">
        <a v-for="[h, l] in nav" :key="h" :href="h" @click.prevent="go(h)">{{ l }}</a>
      </nav>
      <div class="hdr-actions">
        <a :href="TEL" class="hdr-call"><i class="ms">call</i>{{ PHONE_PRETTY }}</a>
        <a :href="BOOK" class="btn btn-red btn-sm"><i class="ms">calendar_month</i>Book online</a>
      </div>
      <button class="burger" :aria-expanded="ui.menuOpen" aria-label="Menu" @click="ui.menuOpen = !ui.menuOpen"><i></i><i></i></button>
    </div>
  </header>

  <Transition name="fade">
    <div v-if="ui.menuOpen" class="menu">
      <nav class="wrap" aria-label="Mobile">
        <a v-for="[h, l] in nav" :key="h" :href="h" @click.prevent="go(h)">{{ l }}</a>
      </nav>
      <div class="wrap menu-foot">
        <a :href="BOOK" class="btn btn-red"><i class="ms">calendar_month</i>Book online</a>
        <a :href="TEL" class="btn btn-outline"><i class="ms">call</i>{{ PHONE_PRETTY }}</a>
      </div>
    </div>
  </Transition>

  <!-- Hero -->
  <section id="top" class="hero">
    <div class="wrap hero-in">
      <div class="hero-copy">
        <p class="pill-label" data-hero-in>K R Nagar · Mysuru</p>
        <h1 data-hero-in>Gentle dentistry, beautifully done.</h1>
        <p class="hero-sub" data-hero-in>Implants, root canals, crowns and everyday dental care for the whole family.</p>
        <div class="btn-row" data-hero-in>
          <a :href="BOOK" class="btn btn-white"><i class="ms">calendar_month</i>Book online</a>
          <a :href="TEL" class="btn btn-line"><i class="ms">call</i>{{ PHONE_PRETTY }}</a>
        </div>
        <p class="hero-open" data-hero-in><i class="ms">schedule</i>Open every day · {{ HOURS }}</p>
      </div>
      <figure class="polaroid" data-hero-in>
        <div class="polaroid-img"><img data-hero-img :src="u('1616391182219-e080b4d1043a', 1200)" alt="A treatment room at the clinic" fetchpriority="high"></div>
        <figcaption>your smile, our care</figcaption>
      </figure>
    </div>
  </section>

  <main>
    <!-- Two big cards -->
    <section class="wrap features" data-stagger>
      <article class="feature">
        <img :src="u('1697033803887-b1a061290569', 1200)" alt="" loading="lazy">
        <div class="feature-body">
          <h2>Tooth pain?</h2>
          <p>Call us and we'll see you as soon as we can.</p>
          <div class="btn-row center">
            <a :href="TEL" class="btn btn-red"><i class="ms">call</i>Call now</a>
            <a :href="DIRECTIONS" target="_blank" rel="noopener" class="btn btn-white"><i class="ms">location_on</i>Get directions</a>
          </div>
        </div>
      </article>
      <article class="feature">
        <img :src="u('1758205307912-5896ff0c65ae', 1200)" alt="" loading="lazy">
        <div class="feature-body">
          <h2>Missing teeth?</h2>
          <p>Implants, crowns and dentures made to fit your smile.</p>
          <div class="btn-row center">
            <a href="#care" class="btn btn-white" @click.prevent="go('#care')">Implants</a>
            <a href="#care" class="btn btn-white" @click.prevent="go('#care')">Dentures</a>
          </div>
        </div>
      </article>
    </section>

    <!-- Trust cards -->
    <section class="wrap block">
      <h2 class="title center" data-reveal>Care you can trust</h2>
      <div class="trust" data-stagger>
        <a v-for="[label, href, id] in trust" :key="label" :href="href" class="trust-card" @click.prevent="go(href)">
          <img :src="u(id, 900)" alt="" loading="lazy">
          <span class="chip">{{ label }}<i class="ms">arrow_forward</i></span>
        </a>
      </div>
    </section>

    <!-- Hours banner -->
    <section class="wrap block-sm">
      <div class="band" data-reveal>
        <h2>Open every day, morning and evening</h2>
        <p>{{ HOURS }}. Walk in, or call ahead to skip the wait.</p>
        <div class="btn-row center">
          <a :href="BOOK" class="btn btn-white"><i class="ms">calendar_month</i>Book online</a>
          <a :href="TEL" class="btn btn-line"><i class="ms">call</i>{{ PHONE_PRETTY }}</a>
        </div>
      </div>
    </section>

    <!-- Treatments carousel -->
    <section id="care" class="wrap block care">
      <div class="care-copy" data-reveal>
        <h2 class="title">Complete dental care</h2>
        <p>Whether you need a check-up, a filling, a root canal or a new smile, we're ready when you are.</p>
        <a :href="BOOK" class="btn btn-red"><i class="ms">calendar_month</i>Book online</a>
      </div>
      <div class="care-rail" data-reveal>
        <div ref="track" class="care-track">
          <article v-for="[name, desc, icon] in services" :key="name" class="tile">
            <span class="tile-icon"><i class="ms">{{ icon }}</i></span>
            <h3>{{ name }}</h3>
            <p>{{ desc }}</p>
          </article>
        </div>
        <div class="rail-btns">
          <button class="round" aria-label="Previous treatments" @click="slide(-1)"><i class="ms">arrow_back</i></button>
          <button class="round" aria-label="Next treatments" @click="slide(1)"><i class="ms">arrow_forward</i></button>
        </div>
      </div>
    </section>

    <!-- Smile library -->
    <section id="smiles" class="wrap block">
      <h2 class="title center" data-reveal>See the difference</h2>
      <p class="lead center" data-reveal>Drag the handle to compare before and after.</p>
      <div class="gallery" data-reveal>
        <div class="ba" data-ba :style="{ '--pos': pos + '%' }">
          <img class="ba-after" :src="`/smiles/${smiles[ui.smile][2]}-after.jpg`" :alt="smiles[ui.smile][0] + ', after'">
          <img class="ba-before" :src="`/smiles/${smiles[ui.smile][2]}-before.jpg`" alt="" aria-hidden="true">
          <span class="ba-tag l">Before</span><span class="ba-tag r">After</span>
          <span class="ba-line" aria-hidden="true"><b><i class="ms">arrow_back</i><i class="ms">arrow_forward</i></b></span>
          <input v-model.number="pos" type="range" min="0" max="100" step="0.5" aria-label="Compare before and after">
        </div>
        <div class="cases">
          <button v-for="([name], i) in smiles" :key="name" :class="{ on: ui.smile === i }" @click="pick(i)">{{ name }}</button>
        </div>
        <p class="case-note">{{ smiles[ui.smile][1] }}</p>
      </div>
    </section>

    <!-- Doctor -->
    <section id="doctor" class="wrap block split">
      <div class="doc-card" data-reveal>
        <img src="/dr-hemesh.jpg" alt="Dr. Hemesh, Dental Surgeon, in the treatment room" width="829" height="1205" loading="lazy">
      </div>
      <div class="split-copy" data-reveal>
        <h2 class="title">Meet Dr. Hemesh</h2>
        <p class="role">Dental Surgeon · KSDC Reg. No. 59155A</p>
        <p>Every visit starts with a conversation. Dr. Hemesh listens to what is bothering you, shows you what he sees, and only suggests treatment you truly need, from a simple filling to a complete new smile.</p>
        <div class="btn-row">
          <a :href="BOOK" class="btn btn-red"><i class="ms">calendar_month</i>Book online</a>
          <a :href="TEL" class="btn btn-outline"><i class="ms">call</i>Call the clinic</a>
        </div>
      </div>
    </section>

    <!-- Location -->
    <section id="visit" class="wrap block">
      <div class="locate" data-reveal>
        <img :src="u('1629909613654-28e377c37b09', 1800)" alt="" loading="lazy">
        <div class="locate-body">
          <h2>Visit us in K R Nagar</h2>
          <p>{{ ADDRESS }}</p>
          <p class="locate-hours"><i class="ms">schedule</i>{{ HOURS }}</p>
          <a :href="DIRECTIONS" target="_blank" rel="noopener" class="btn btn-white"><i class="ms">location_on</i>Get directions</a>
        </div>
      </div>
      <iframe class="map" :src="MAP" title="Map to LakshmiNarayan Dental Health Care" loading="lazy" referrerpolicy="no-referrer-when-downgrade" data-reveal></iframe>
    </section>

    <!-- FAQ -->
    <section id="faq" class="wrap block split">
      <div class="split-img" data-reveal>
        <img :src="u('1684607633138-6cc13613369b', 1000)" alt="" loading="lazy">
      </div>
      <div class="split-copy" data-reveal>
        <h2 class="title">Frequently asked questions</h2>
        <details v-for="[q, a] in faqs" :key="q" class="faq">
          <summary>{{ q }}<i class="ms">expand_more</i></summary>
          <p>{{ a }}</p>
        </details>
      </div>
    </section>

    <!-- Get started -->
    <section class="wrap block">
      <div class="start" data-reveal>
        <img :src="u('1681939282781-341ac4f61996', 1800)" alt="" loading="lazy">
        <div class="start-body">
          <h2>Get started today</h2>
          <div class="btn-row">
            <a :href="BOOK" class="btn btn-red"><i class="ms">calendar_month</i>Book online</a>
            <a :href="TEL" class="btn btn-white"><i class="ms">call</i>{{ PHONE_PRETTY }}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="foot">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <img src="/mark-white.png" alt="" width="56" height="46">
        <p><b>LakshmiNarayan</b><br>Dental Health Care</p>
      </div>
      <div>
        <h3>Treatments</h3>
        <a v-for="[name] in services" :key="name" href="#care" @click.prevent="go('#care')">{{ name }}</a>
      </div>
      <div>
        <h3>Visit</h3>
        <p>{{ ADDRESS }}</p>
        <p>Open every day<br>{{ HOURS }}</p>
        <a :href="DIRECTIONS" target="_blank" rel="noopener">Get directions</a>
      </div>
      <div>
        <h3>Contact</h3>
        <a :href="TEL">{{ PHONE_PRETTY }}</a>
        <a :href="BOOK">Book online</a>
        <p>Dr. Hemesh, Dental Surgeon<br>KSDC Reg. No. 59155A</p>
      </div>
    </div>
    <div class="wrap foot-base">© 2026 LakshmiNarayan Dental Health Care, K R Nagar, Mysuru</div>
  </footer>
</div>
</template>
