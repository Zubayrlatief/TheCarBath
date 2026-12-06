<template>
  <ul class="apps" aria-label="The Car Bath on social media">
    <li v-for="a in apps" :key="a.name">
      <a class="apps__tile" :class="`apps__tile--${a.id}`" :href="a.href" target="_blank" rel="noopener" :aria-label="a.name">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" :d="a.d" /></svg>
      </a>
    </li>
  </ul>
</template>

<script setup>
import { contact } from '../data/site'
import { socialIcons } from '../data/social'

const apps = [
  { id: 'whatsapp', name: 'WhatsApp', href: contact.whatsapp },
  { id: 'instagram', name: 'Instagram', href: contact.instagram },
  { id: 'tiktok', name: 'TikTok', href: contact.tiktok },
  { id: 'linkedin', name: 'LinkedIn', href: contact.linkedin },
  { id: 'facebook', name: 'Facebook', href: contact.facebook },
].map((a) => ({ ...a, d: socialIcons[a.id] }))
</script>
