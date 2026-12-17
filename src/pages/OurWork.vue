<template>
  <div ref="root">
    <section class="svc-head svc-head--text chapter-ink">
      <div class="wrap svc-head__grid">
        <div>
          <nav class="crumbs" aria-label="Breadcrumb"><RouterLink to="/">Home</RouterLink> <span aria-hidden="true">/</span> <span aria-current="page">Our work</span></nav>
          <h1 class="quiet svc-head__title" data-snap>Our work, car by car.</h1>
          <p class="lead svc-head__answer" data-rise>Cars we have valeted and detailed in and around Cape Town, photographed and filmed on the job: a Porsche 911 GT3, an Aston Martin DBS Superleggera, three AMG cars from Mercedes-Benz, a BMW X3, a Toyota Fortuner, a BMW M340i, a Volkswagen Golf GTI and a Volkswagen Tiguan R-Line.</p>
        </div>
        <figure class="svc-head__pic"><img :src="workLead.src" :alt="workLead.alt" :width="workLead.width" :height="workLead.height" fetchpriority="high" /></figure>
      </div>
    </section>

    <section v-for="(group, n) in groups" :key="group.id" :id="group.id" class="work-car" :class="n % 2 ? 'chapter-paper' : 'chapter-white'" :aria-labelledby="`${group.id}-title`">
      <div class="wrap work-car__head">
        <h2 :id="`${group.id}-title`" class="quiet" data-snap>{{ group.name }}.</h2>
        <p class="lead">{{ group.summary }}</p>
      </div>
      <ReelRow :label="`Photographs and clips: ${group.name}`">
        <li v-for="item in group.items" :key="item.slug">
          <WorkStill v-if="item.kind === 'photo'" :item="item" />
          <WorkReel v-else :item="item" />
        </li>
      </ReelRow>
    </section>

    <section v-for="(car, n) in cars" :key="car.id" :id="car.id" class="work-car" :class="(n + groups.length) % 2 ? 'chapter-paper' : 'chapter-white'" :aria-labelledby="`${car.id}-title`">
      <div class="wrap work-car__head">
        <h2 :id="`${car.id}-title`" class="quiet" data-snap>{{ car.name }}.</h2>
        <p class="lead">{{ car.summary }} <time :datetime="car.date">{{ car.dateLabel }}</time>.</p>
      </div>
      <ReelRow :label="`Clips and photos of the ${car.name}`">
        <li v-for="r in car.reels" :key="r.slug"><WorkReel :item="r" /></li>
        <li v-if="car.still">
          <figure class="reel" data-open>
            <div class="reel__frame"><img class="reel__video" :src="car.still.src600" :srcset="`${car.still.src600} 600w, ${car.still.src} 1200w`" sizes="(max-width: 700px) 70vw, 300px" :alt="car.still.alt" width="1200" height="1600" loading="lazy" /></div>
            <figcaption class="reel__caption"><strong>{{ car.name }}</strong></figcaption>
          </figure>
        </li>
      </ReelRow>
    </section>

    <section class="svc-block chapter-ink">
      <div class="wrap care__grid">
        <h2 class="quiet" data-snap>Which cars do you work on?</h2>
        <div>
          <p class="lead">Any car, bakkie or SUV, from a hatchback like the Golf to a sports car like the 911. An Essential Wash is from {{ services[0].priceLabel }}, a Signature Valet from {{ services[1].priceLabel }} and an Executive Detail {{ services[2].priceLabel }}, at your home or office, at your business park, or at our bay by appointment.</p>
          <p>{{ highEndNote }}</p>
          <RouterLink class="arrow-link" to="/prices"><FlipLabel text="See what each service includes" /><Arrow /></RouterLink>
        </div>
      </div>
    </section>

    <ClosingCall />
  </div>
</template>

<script setup>
import Arrow from '../components/Arrow.vue'
import ClosingCall from '../components/ClosingCall.vue'
import FlipLabel from '../components/FlipLabel.vue'
import ReelRow from '../components/ReelRow.vue'
import WorkReel from '../components/WorkReel.vue'
import WorkStill from '../components/WorkStill.vue'
import { useChoreography } from '../composables/useChoreography'
import { useSeo } from '../composables/useSeo'
import { highEndNote, services } from '../data/site'
import { cars, groups, workLead, workSchema } from '../data/work'

const root = useChoreography()
useSeo('/our-work', { schema: [workSchema()] })
</script>
