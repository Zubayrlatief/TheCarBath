<template>
  <div ref="root" class="page-detail">
    <section class="svc-head svc-head--text chapter-ink">
      <div class="wrap svc-head__grid">
        <div>
        <nav class="crumbs" aria-label="Breadcrumb"><RouterLink to="/">Home</RouterLink> <span aria-hidden="true">/</span> <span aria-current="page">Prices</span></nav>
        <h1 class="quiet svc-head__title" data-snap>Car wash and detailing prices in Cape Town.</h1>
        <p class="lead svc-head__answer" data-rise>An Essential Wash costs R180 at your home and R160 at our bay. A Signature Valet costs R550 at your home and R450 at our bay. SUVs and bakkies cost R40 more for the wash and R200 more for the valet. An Executive Detail costs R1500 for any car, by appointment only. High-end cars may cost more after inspection. Prices include VAT where applicable, and you pay when the work is done.</p>
      </div>
        <figure class="svc-head__pic"><img src="/img/vw-tiguan-r-line-leather-seats-cape-town.webp" alt="Clean black leather front seats inside a Volkswagen Tiguan R-Line" width="1000" height="750" fetchpriority="high" /></figure>
      </div>
    </section>

    <section class="prices prices--page chapter-paper">
      <div class="wrap">
        <template v-for="place in places" :key="place.id">
          <h2 class="quiet prices__group" data-snap>{{ place.name }}.</h2>
          <p class="prices__where">{{ place.line }}</p>
          <table class="price-table">
            <caption class="sr-only">Car wash, valet and detail prices: {{ place.name.toLowerCase() }}</caption>
            <thead class="sr-only"><tr><th scope="col">Service</th><th scope="col">What it is for</th><th scope="col">Price</th></tr></thead>
            <tbody>
              <tr v-for="s in services" :key="s.id">
                <th scope="row">{{ s.name }}</th>
                <td>{{ s.line }}</td>
                <td class="price-table__price">{{ priceFor(s, 'car', place.id) }}<small class="price-alt">{{ sizeNote(s, place.id) }}</small></td>
              </tr>
            </tbody>
          </table>
        </template>
        <p class="prices__links"><RouterLink to="/headlight-restoration-cape-town">Headlight restoration</RouterLink> is included in every Executive Detail. On its own, it is by quote.</p>
        <p class="prices__note">{{ highEndNote }}</p>
        <h2 class="quiet prices__compare-title" data-snap>What each step up adds.</h2>
        <div class="compare-wrap">
          <table class="compare">
            <caption class="sr-only">What each service includes</caption>
            <thead>
              <tr><th scope="col">Included</th><th v-for="s in services" :key="s.id" scope="col">{{ s.tab }}<span>{{ fromLabel(s) }}</span></th></tr>
            </thead>
            <tbody>
              <tr v-for="row in compare" :key="row.label">
                <th scope="row">{{ row.label }}</th>
                <td v-for="(on, i) in row.tiers" :key="i">
                  <svg v-if="on" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="Included"><path d="m4 10.500 4 4 8-9" /></svg>
                  <span v-else class="sr-only">Not included</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="prices__why">Every service is a full wash, inside and out. Signature adds a spray wax for extra gloss, an engine bay clean, a spot clean of stains on the seats and carpets, and leather conditioning. Executive is a different job for the paint: a clay bar treatment, then a polish by hand, with the headlights restored too. That’s where the step up to R1500 goes, and why it is by appointment only. A visit to your home costs R20 more for an Essential Wash and R100 more for a Signature Valet than a drop-off at our bay, because we travel to you.</p>
        <p class="prices__note">Extra charges may apply for added services, difficult conditions, or travel beyond our standard 15km radius from Milnerton. We’ll tell you before we start. Business parks and apartment blocks: <RouterLink to="/business-parks">see how hosting works</RouterLink>.</p>
        <RouterLink class="btn btn--ink" to="/bookings"><FlipLabel text="Book now" /></RouterLink>
      </div>
    </section>

    <section class="svc-faq chapter-white">
      <div class="wrap svc-faq__grid">
        <h2 class="quiet" data-snap>Price questions.</h2>
        <FaqList :items="faqPricing" />
      </div>
    </section>

    <ProofStrip />
    <ClosingCall />
  </div>
</template>

<script setup>
import ClosingCall from '../components/ClosingCall.vue'
import FaqList from '../components/FaqList.vue'
import FlipLabel from '../components/FlipLabel.vue'
import ProofStrip from '../components/ProofStrip.vue'
import { useChoreography } from '../composables/useChoreography'
import { useSeo } from '../composables/useSeo'
import { faqPricing } from '../data/faq'
import { faqSchema } from '../data/seo'
import { fromLabel, places, priceFor, services, sizeNote, highEndNote } from '../data/site'

const root = useChoreography()

// One row per thing the customer gets; each column is Essential, Signature, Executive.
// Each service lists what it adds to the one before it ('Everything in the ...'), so a row
// is ticked for the service that adds it and for every service after that one.
const compare = services.flatMap((service, at) =>
  service.includes
    .filter((item) => !item.startsWith('Everything in'))
    .map((label) => ({ label, tiers: services.map((_, i) => i >= at) })))
useSeo('/prices', { schema: [faqSchema(faqPricing)] })
</script>
