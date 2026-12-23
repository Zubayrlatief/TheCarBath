<template>
  <section v-if="on" class="festive" aria-labelledby="festive-title">
    <div class="wrap">
      <h2 id="festive-title" class="festive__title"><span>{{ festive.title[0] }}</span> <span>{{ festive.title[1] }}</span></h2>
      <div class="festive__foot">
        <p class="lead">{{ festive.line }}</p>
        <RouterLink class="btn btn--ink" to="/bookings"><FlipLabel :text="festive.action" /></RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import FlipLabel from './FlipLabel.vue'
import { useFestive } from '../composables/useFestive'
import { festive } from '../data/festive'

const on = useFestive()
</script>
