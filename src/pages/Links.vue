<template>
  <!-- The page a QR code opens (the pamphlet, a card, a sticker) and the link in our social profiles.
       It is the pamphlet on a screen: the same headline, the same white GTI and the same three faces,
       with the things to tap in between. On a wide screen the two halves sit side by side. -->
  <div ref="root" class="links">
    <header class="links__bar">
      <RouterLink class="links__brand" to="/" aria-label="The Car Bath home">
        <img src="/img/logo-96.png" width="40" height="40" alt="" />
        <span>The Car <b>Bath</b></span>
      </RouterLink>
      <a class="links__rated" :href="contact.google" target="_blank" rel="noopener" data-tap="reviews" :aria-label="`Rated ${rating.score} on Google: read the reviews`">
        <svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.8z" /></svg>
        <span>{{ rating.score }} on Google</span>
      </a>
    </header>

    <div class="links__sheet">
      <div class="links__side links__side--teal">
        <div class="links__head">
          <h1 class="links__title"><span>All your cars.</span> <span>Washed at home.</span></h1>
          <p class="links__lead">Mobile car wash and detailing in Cape Town. <b>From {{ fromPrice }} a car. No call-out fee.</b><b v-if="festiveOn">Open every day this festive season.</b></p>
        </div>

        <nav class="links__actions" aria-label="Contact, booking and social media">
          <a class="links__btn links__btn--ink" :href="whatsapp" target="_blank" rel="noopener" data-tap="whatsapp">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" :d="socialIcons.whatsapp" /></svg>
            <FlipLabel text="WhatsApp us" />
            <small>{{ contact.phone }}</small>
            <Arrow />
          </a>
          <RouterLink class="links__btn links__btn--white" to="/bookings" data-tap="book">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.5h16M8 3v5M16 3v5" /></svg>
            <FlipLabel text="Book a wash or detail" />
            <small>{{ hoursLabel }}</small>
            <Arrow />
          </RouterLink>

          <p class="links__label links__label--follow">Follow our work</p>
          <ul class="links__follow">
            <li v-for="s in socials" :key="s.id">
              <a class="links__social" :href="s.href" target="_blank" rel="noopener" :data-tap="s.id">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" :d="socialIcons[s.id]" /></svg>
                <span>{{ s.name }}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="links__side links__side--paper">
        <figure class="links__photo">
          <img
            src="/img/golf-gti-bonnet-carport-cape-town.webp"
            srcset="/img/golf-gti-bonnet-carport-cape-town-800.webp 800w, /img/golf-gti-bonnet-carport-cape-town.webp 1500w"
            sizes="(min-width: 960px) 50vw, 100vw"
            width="1500" height="1000" fetchpriority="high"
            alt="A white Golf GTI under a carport, just washed by The Car Bath"
          />
        </figure>

        <section class="links__team" aria-labelledby="links-team">
          <p class="links__label">Who comes to your home</p>
          <h2 id="links-team" class="links__h2" data-snap><span>We wash every</span> <span>car ourselves.</span></h2>
          <ul class="links__faces" data-rows>
            <li v-for="p in team" :key="p.name">
              <figure>
                <img :src="p.img" width="440" height="440" alt="" loading="lazy" />
                <figcaption>{{ p.name }}</figcaption>
              </figure>
            </li>
          </ul>
          <p class="links__who" data-rise><span>Three cousins and one registered company.</span> <span>You always know who is in your driveway.</span></p>
          <ul class="links__ticks" data-rows>
            <li v-for="t in ticks" :key="t">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M3 10.5l4.5 4.5L17 5" /></svg>
              <span>{{ t }}</span>
            </li>
          </ul>
        </section>

        <footer class="links__foot">
          <p class="links__more">
            <RouterLink to="/prices" data-tap="prices">Prices</RouterLink>
            <a :href="contact.phoneHref" data-tap="call">Call {{ contact.phone }}</a>
            <RouterLink to="/" data-tap="website">Website</RouterLink>
          </p>
          <p class="links__legal">The Car Bath (Pty) Ltd, registration 2026/952711/07</p>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import Arrow from '../components/Arrow.vue'
import FlipLabel from '../components/FlipLabel.vue'
import { useChoreography } from '../composables/useChoreography'
import { useFestive } from '../composables/useFestive'
import { useSeo } from '../composables/useSeo'
import { hoursText } from '../data/hours'
import { count, track } from '../lib/analytics'
import { visitMedium, visitSource } from '../lib/source'
import { contact, priceFor, rating, services } from '../data/site'
import { socialIcons } from '../data/social'

const root = useChoreography()
useSeo('/links')
const festiveOn = useFestive()

// The lowest price: an Essential Wash on a car.
const fromPrice = priceFor(services.find((s) => s.id === 'essential-wash'), 'car')
const hoursLabel = hoursText.charAt(0).toUpperCase() + hoursText.slice(1)

const socials = [
  { id: 'instagram', name: 'Instagram', href: contact.instagram },
  { id: 'tiktok', name: 'TikTok', href: contact.tiktok },
  { id: 'linkedin', name: 'LinkedIn', href: contact.linkedin },
]

// The same three portraits, in the same order, as the pamphlet.
const team = [
  { name: 'Zubayr', img: '/img/team-zubayr.webp' },
  { name: 'Dayaan', img: '/img/team-dayaan.webp' },
  { name: 'Qanit', img: '/img/team-qanit.webp' },
]

const ticks = [
  'We stay outside: all we need is a tap and a plug point, and we can bring our own water on request',
  'Soft cloths and pH-balanced soap, safe on your paint and ceramic coatings',
  'Pay when it’s done. No contract',
]

// A QR code or a profile link says where it is (?utm_source=pamphlet). The WhatsApp message then says
// so too, which tells the team where the enquiry came from: a WhatsApp chat cannot be followed once the
// visitor leaves the site. Read after hydration: it is per visitor.
const HELLO = {
  pamphlet: 'Hi The Car Bath, I got your pamphlet.',
  flyer: 'Hi The Car Bath, I saw your flyer.',
  instagram: 'Hi The Car Bath, I found you on Instagram.',
  tiktok: 'Hi The Car Bath, I found you on TikTok.',
  linkedin: 'Hi The Car Bath, I found you on LinkedIn.',
}
const route = useRoute()
const source = ref('')
onMounted(() => {
  source.value = String(route.query.utm_source || '')
  // Counted once per opening of the page: every opening, and the ones that came from a QR code.
  count('view:links', visitSource())
  if (visitMedium() === 'qr') {
    track('qr_scan', { qr_source: visitSource() })
    count('qr', visitSource())
  }
})
const whatsapp = computed(() => `${contact.whatsapp}?text=${encodeURIComponent(HELLO[source.value] || 'Hi The Car Bath.')}`)
</script>
