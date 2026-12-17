<template>
  <section class="reels chapter-ink" aria-labelledby="reels-title">
    <div class="wrap reels__head">
      <h2 id="reels-title" class="quiet" data-snap>Cars we’ve done.</h2>
      <p class="lead">Photographs and short clips of our own work, from a Porsche 911 GT3 and an Aston Martin DBS to a BMW X3 and a Toyota Fortuner.</p>
    </div>
    <ReelRow label="Photographs and video clips of cars we have valeted and detailed">
      <li v-for="item in homeStrip" :key="item.slug">
        <WorkStill v-if="item.kind === 'photo'" :item="item" />
        <WorkReel v-else :item="item" />
      </li>
      <template #foot>
        <RouterLink class="arrow-link" to="/our-work"><FlipLabel text="See all our work" /><Arrow /></RouterLink>
      </template>
    </ReelRow>
  </section>
</template>

<script setup>
import Arrow from './Arrow.vue'
import FlipLabel from './FlipLabel.vue'
import ReelRow from './ReelRow.vue'
import WorkReel from './WorkReel.vue'
import WorkStill from './WorkStill.vue'
import { homeStrip } from '../data/work'
</script>
