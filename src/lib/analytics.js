// What the site counts, and where the numbers go.
//
// 1. Google Analytics 4. It loads only in the browser and only when VITE_GA_ID is set at build
//    time (.env.production). Page views count themselves: GA4's enhanced measurement follows the
//    browser's history, so route changes need no code. Named events go through track().
// 2. Our own plain counters in the booking system, through count(). They feed the team's Monday
//    email and hold nothing about a person: only how many times a thing happened that day.
//
// Both run on the live site only, so a preview or a test run stays out of the numbers.
// A test opts in by setting localStorage 'tcb-count' to 'test'.
//
// Events (the names the dashboard and the Monday email read):
//   qr_scan             the link page opened from a QR code
//   links_tap_<button>  a tap on the link page: whatsapp, book, instagram, tiktok, linkedin,
//                       prices, call, website, reviews
//   whatsapp_click      any WhatsApp link, anywhere on the site
//   call_click          any phone link, anywhere on the site
//   booking_start       the visitor began filling in the booking form
//   booking_made        a booking went through
import { visitSource } from './source'

const GA_ID = import.meta.env.VITE_GA_ID
const API = 'https://thecarbath-mail.vercel.app/api'
const LIVE_HOSTS = ['thecarbath.co.za', 'www.thecarbath.co.za']

function counting() {
  if (typeof window === 'undefined') return false
  if (LIVE_HOSTS.includes(window.location.hostname)) return true
  try { return window.localStorage.getItem('tcb-count') === 'test' } catch { return false }
}

export function loadAnalytics() {
  if (!GA_ID || !counting() || window.gtag) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(s)
}

/** Sends a named event to Google Analytics. */
export function track(name, params = {}) {
  if (!GA_ID || !counting()) return
  // The tag must be configured before any event, or Google drops the event without a word.
  loadAnalytics()
  window.gtag('event', name, { source_tag: visitSource(), ...params })
}

/** Adds one to our own counter for today: count('qr', 'pamphlet'), count('tap:whatsapp'). */
export function count(what, source = '') {
  if (!counting()) return
  try {
    // A plain string goes as text/plain, which a browser sends to another site without asking first.
    const body = JSON.stringify({ e: what, s: source })
    if (navigator.sendBeacon) navigator.sendBeacon(`${API}/seen`, body)
    else fetch(`${API}/seen`, { method: 'POST', body, keepalive: true }).catch(() => {})
  } catch { /* counting must never break the page */ }
}

/**
 * One listener for the whole site: a link marked data-tap is a button on the link page, and any
 * WhatsApp or phone link is counted wherever it is.
 */
export function watchClicks() {
  if (typeof document === 'undefined') return
  document.addEventListener('click', (event) => {
    const link = event.target && event.target.closest ? event.target.closest('a[href]') : null
    if (!link) return
    const href = link.getAttribute('href') || ''
    // Google's tag keeps the name page_path for itself, so the page a tap happened on is sent as on_page.
    const page = window.location.pathname
    const tap = link.dataset.tap
    if (tap) {
      track(`links_tap_${tap}`)
      count(`tap:${tap}`, visitSource())
    }
    if (href.startsWith('https://wa.me/')) {
      track('whatsapp_click', { on_page: page })
      count('wa')
    } else if (href.startsWith('tel:')) {
      track('call_click', { on_page: page })
      count('call')
    }
  }, true)
}
