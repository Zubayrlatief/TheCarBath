<template>
  <section class="hero hero--short fhero">
    <div class="fhero__poster">
      <div class="fhero__frame">
        <img class="fhero__photo" :src="p.src" :srcset="`${p.src720} 720w, ${p.src} 1080w`" sizes="(min-width: 1000px) 58vw, 100vw" :width="p.width" :height="p.height" :alt="p.alt" fetchpriority="high" decoding="async" />
        <p class="fhero__title"><span v-for="l in festive.title" :key="l">{{ l }}</span></p>
        <!-- The car again, from the same photograph, so it stands in front of the words. -->
        <img class="fhero__photo fhero__photo--car" :src="p.src" :srcset="`${p.src720} 720w, ${p.src} 1080w`" sizes="(min-width: 1000px) 58vw, 100vw" :width="p.width" :height="p.height" alt="" aria-hidden="true" decoding="async" />
      </div>
    </div>

    <div class="fhero__panel">
      <div class="fhero__say">
        <p class="quiet fhero__heading">{{ festive.heading }}</p>
        <p class="lead fhero__line">{{ festive.line }}</p>
      </div>
      <dl class="fhero__facts">
        <div v-for="f in festive.facts" :key="f.label">
          <dt>{{ f.label }}</dt>
          <dd><b>{{ f.value }}</b><span>{{ f.note }}</span></dd>
        </div>
      </dl>
      <RouterLink class="fhero__book" to="/bookings">
        <b>{{ festive.action }}</b>
        <span>{{ festive.actionNote }}</span>
        <Arrow />
      </RouterLink>
      <div class="fhero__foot">
        <h1 class="fhero__h1">{{ h1 }}</h1>
        <a class="fhero__rating" :href="contact.google" target="_blank" rel="noopener">{{ rating.score }} stars from {{ rating.count }} Google reviews</a>
      </div>
    </div>
  </section>
</template>

<script setup>
// The home page's first screen while the Christmas special runs (src/data/festive.js).
import Arrow from './Arrow.vue'
import { festive } from '../data/festive'
import { contact, rating } from '../data/site'

defineProps({ h1: { type: String, required: true } })

const p = festive.photo
</script>
