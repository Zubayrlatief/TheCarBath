import { ViteSSG } from 'vite-ssg'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/young-serif/400.css'
import './styles/site.css'
import App from './App.vue'
import { coverPage } from './lib/curtain'
import { loadAnalytics, watchClicks } from './lib/analytics'
import { rememberSource } from './lib/source'
import { routes, scrollBehavior } from './router'

export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ router, isClient }) => {
  if (!isClient) return
  // Where the visitor came from is read first, so every count that follows can carry it.
  rememberSource()
  loadAnalytics()
  watchClicks()
  router.beforeEach(async (to, from) => {
    if (from.matched.length && to.path !== from.path) {
      await coverPage()
    }
  })
})
