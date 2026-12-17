<template>
  <figure class="reel" data-open>
    <div class="reel__frame">
      <img class="reel__video" :src="item.src540" :srcset="`${item.src540} 540w, ${item.src} 900w`" sizes="(max-width: 700px) 64vw, 280px" :alt="item.alt" :width="item.width" :height="item.height" loading="lazy" />
    </div>
    <figcaption class="reel__caption">
      <strong>{{ item.name }}</strong>
    </figcaption>
  </figure>
</template>

<script setup>
// One photograph of our own work, in the same tall card as a clip (WorkReel), so the two can share a row.
defineProps({ item: { type: Object, required: true } })
</script>
