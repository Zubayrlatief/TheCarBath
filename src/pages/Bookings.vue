<template>
  <div ref="root">
    <section class="book-head chapter-ink">
      <div class="wrap">
        <h1 class="quiet" data-snap>Book a car wash or detail in Cape Town.</h1>
        <p class="lead" data-rise>Pick the service, the place and a free time, and you’re booked. We’ll email your confirmation and remind you the evening before.</p>
      </div>
    </section>

    <section class="book chapter-paper">
      <div v-if="sent" class="wrap book__done" role="status">
        <h2 class="quiet">You’re booked.</h2>
        <p class="lead">{{ sent }}</p>
        <p class="book__help">Need to change it? <a :href="contact.whatsapp" target="_blank" rel="noopener">WhatsApp us</a> or call <a :href="contact.phoneHref">{{ contact.phone }}</a>.</p>
        <div class="book__done-actions">
          <RouterLink class="btn btn--ink" to="/"><FlipLabel text="Back home" /></RouterLink>
          <button class="arrow-link" type="button" @click="sent = ''"><FlipLabel text="Book another" /><Arrow /></button>
        </div>
      </div>

      <form v-else class="wrap book__grid" novalidate @submit.prevent="handleSubmit">
        <div class="book__form">
          <fieldset id="step-size" class="step" :class="{ 'is-missing': show('size') }">
            <legend class="book__legend"><span class="step__n">1</span> What are we washing?</legend>
            <div class="svc-list svc-list--pair">
              <label v-for="z in sizes" :key="z.id" class="svc svc--mode" :class="{ 'is-on': form.vehicleSize === z.id }">
                <input v-model="form.vehicleSize" type="radio" name="vehicleSize" :value="z.id" />
                <span class="svc__name">{{ z.name }}</span>
                <span class="svc__line">{{ z.line }}</span>
              </label>
            </div>
            <p v-if="show('size')" class="step__error">Choose a car, or an SUV or bakkie.</p>
          </fieldset>

          <fieldset id="step-service" class="step" :class="{ 'is-missing': show('service') }">
            <legend class="book__legend"><span class="step__n">2</span> Which service?</legend>
            <div class="svc-list">
              <label v-for="s in bookable" :key="s.id" class="svc" :class="{ 'is-on': form.service === s.id }">
                <input v-model="form.service" type="radio" name="service" :value="s.id" />
                <span class="svc__name">{{ s.name }}</span>
                <span class="svc__line">{{ s.includes.slice(0, 2).join('. ') }}.</span>
                <span class="svc__price"><small v-if="!priceKnown && s.suvLabel">From</small>{{ priceFor(s, form.vehicleSize || 'car', place || 'bay') }}</span>
              </label>
            </div>
            <p class="field-note book__exec">The Executive Detail is by appointment only. <a :href="executiveWhatsApp" target="_blank" rel="noopener">WhatsApp us</a> to arrange it.</p>
            <p v-if="show('service')" class="step__error">Choose a service.</p>
          </fieldset>

          <fieldset id="step-where" class="step" :class="{ 'is-missing': show('mode') || show('place') }">
            <legend class="book__legend"><span class="step__n">3</span> Where is the car?</legend>
            <div class="svc-list">
              <label v-for="m in modes" :key="m.id" class="svc svc--mode" :class="{ 'is-on': mode === m.id }">
                <input v-model="mode" type="radio" name="mode" :value="m.id" />
                <span class="svc__name">{{ m.name }}</span>
                <span class="svc__line">{{ m.line }}</span>
              </label>
            </div>
            <div v-if="mode === 'mobile'" class="field step__more">
              <label for="privateLocation">Your home or office address</label>
              <input id="privateLocation" v-model="form.privateLocation" type="text" autocomplete="street-address" placeholder="Street and suburb" />
            </div>
            <div v-else-if="mode === 'onsite'" class="field step__more">
              <label for="customBusinessPark">Your business park or apartment block</label>
              <input id="customBusinessPark" v-model="form.customBusinessPark" type="text" autocomplete="organization" placeholder="Its name and area" />
            </div>
            <p v-else-if="mode === 'dropoff'" class="book__drop step__more">Book first, then bring your car to <a :href="contact.google" target="_blank" rel="noopener">{{ contact.address }}</a> at your booked time. No walk-ins.</p>
            <p v-if="show('mode')" class="step__error">Choose mobile, on site or drop off.</p>
            <p v-else-if="show('place')" class="step__error">{{ mode === 'onsite' ? 'Tell us the business park or block.' : 'Tell us the address.' }}</p>
          </fieldset>

          <fieldset id="step-when" class="step" :class="{ 'is-missing': show('date') || show('time') }">
            <legend class="book__legend"><span class="step__n">4</span> When?</legend>
            <p class="field-note book__hours">We're open {{ hoursText }}, and you can book until {{ noticeText }} before a time. One car at a time, so a booked time disappears for everyone else.</p>
            <p id="day-label" class="book__label">Day</p>
            <div class="times days" role="radiogroup" aria-labelledby="day-label">
              <label v-for="d in days" :key="d" class="time day" :class="{ 'is-on': form.preferredDate === d }">
                <input v-model="form.preferredDate" type="radio" name="day" :value="d" /><span>{{ dayName(d) }}</span><small>{{ dayDate(d) }}</small>
              </label>
            </div>
            <p id="time-label" class="book__label">Time</p>
            <div class="times" role="radiogroup" aria-labelledby="time-label" aria-describedby="slot-note">
              <label v-for="t in times" :key="t" class="time" :class="{ 'is-on': form.preferredTime === t, 'is-taken': taken.includes(t) }">
                <input v-model="form.preferredTime" type="radio" name="time" :value="t" :disabled="taken.includes(t)" />{{ taken.includes(t) ? 'Booked' : formatTime(t) }}
              </label>
            </div>
            <p id="slot-note" class="field-note" :class="{ 'is-error': slotError }" aria-live="polite">
              {{ loadingSlots ? 'Checking which times are free…' : slotError || (form.preferredDate && !times.length ? 'No times are left on that day. Please choose another day.' : times.length && taken.length === times.length ? 'That day is fully booked. Please choose another day.' : '') }}
            </p>
            <p v-if="show('date') || show('time')" class="step__error">Choose a {{ show('date') ? 'day' : 'time' }}.</p>
          </fieldset>

          <fieldset id="step-you" class="step" :class="{ 'is-missing': show('you') }">
            <legend class="book__legend"><span class="step__n">5</span> Your details</legend>
            <div class="field-row">
              <div class="field" :class="{ 'is-missing': show('firstName') }"><label for="firstName">First name</label><input id="firstName" v-model="form.firstName" type="text" autocomplete="given-name" /></div>
              <div class="field" :class="{ 'is-missing': show('lastName') }"><label for="lastName">Last name</label><input id="lastName" v-model="form.lastName" type="text" autocomplete="family-name" /></div>
            </div>
            <div class="field-row">
              <div class="field" :class="{ 'is-missing': show('phone') }"><label for="phone">Phone</label><input id="phone" v-model="form.phone" type="tel" inputmode="tel" autocomplete="tel" /></div>
              <div class="field" :class="{ 'is-missing': show('email') }"><label for="email">Email</label><input id="email" v-model="form.email" type="email" inputmode="email" autocomplete="email" /></div>
            </div>
            <div class="field" :class="{ 'is-missing': show('vehicleMake') }"><label for="vehicleMake">Your car</label><input id="vehicleMake" v-model="form.vehicleMake" type="text" placeholder="Make and model, e.g. VW Golf" /></div>
            <div class="field"><label for="notes">Anything we should know? (optional)</label><textarea id="notes" v-model="form.notes" rows="2"></textarea></div>
            <p v-if="show('you')" class="step__error">Fill in the fields marked in red.</p>
          </fieldset>

          <label id="agree" class="agree" :class="{ 'is-missing': show('agree') }">
            <input v-model="form.agreedToTerms" type="checkbox" />
            <span>I agree to The Car Bath’s <a href="/terms-of-service.html" target="_blank" rel="noopener">terms of service</a> and <a href="/privacy-policy.html" target="_blank" rel="noopener">privacy policy</a>.</span>
          </label>
        </div>

        <aside class="book__summary" aria-label="Your booking">
          <p class="book__summary-title">{{ serviceName }}</p>
          <FlipPrice v-if="servicePrice" :value="servicePrice" class="book__summary-price" :on-view="false" />
          <dl>
            <div><dt>Vehicle</dt><dd>{{ sizeName }}</dd></div>
            <div><dt>Where</dt><dd>{{ mode ? locationName : 'Not chosen yet' }}</dd></div>
            <div><dt>When</dt><dd>{{ whenText }}</dd></div>
          </dl>
          <p v-if="error" class="book__error" role="alert">{{ error }}</p>
          <p v-else-if="tried && missing.length" class="book__error" role="alert">{{ missing.length === 1 ? 'One thing is' : missing.length + ' things are' }} still needed, marked in red.</p>
          <button class="btn btn--teal book__submit" type="submit" :disabled="submitting">
            <FlipLabel :text="submitting ? 'Sending…' : 'Complete booking'" />
          </button>
          <p class="book__help">{{ highEndNote }}</p>
          <p class="book__help">Rather talk? <a :href="contact.phoneHref">{{ contact.phone }}</a> or <a :href="contact.whatsapp" target="_blank" rel="noopener">WhatsApp</a>.</p>
        </aside>
      </form>
    </section>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Arrow from '../components/Arrow.vue'
import FlipLabel from '../components/FlipLabel.vue'
import FlipPrice from '../components/FlipPrice.vue'
import { useChoreography } from '../composables/useChoreography'
import { useSeo } from '../composables/useSeo'
import { contact, placeOf, priceFor, services, sizes, highEndNote } from '../data/site'
import { hoursText, nextOpenDays, noticeText, openSlots, stillBookable, todayInCapeTown } from '../data/hours'
import { count, track } from '../lib/analytics'
import { bookingSource, visitSource } from '../lib/source'

const API = 'https://thecarbath-mail.vercel.app/api'

const root = useChoreography()
useSeo('/bookings')
const route = useRoute()

const blank = () => ({
  vehicleSize: '',
  service: '',
  businessPark: '',
  customBusinessPark: '',
  privateLocation: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  vehicleMake: '',
  preferredDate: '',
  preferredTime: '',
  notes: '',
  agreedToTerms: false,
})

const form = reactive(blank())

// The Executive Detail is by appointment only, so it is arranged on WhatsApp, not booked here.
const bookable = services.filter((s) => !s.byAppointment)
const executiveWhatsApp = `${contact.whatsapp}?text=${encodeURIComponent('Hi The Car Bath, I would like to book an Executive Detail.')}`

// "R20 off an Essential Wash, R100 off a Signature Valet": what a drop-off saves on a visit to the client.
const savings = bookable.filter((s) => s.home).map((s) => `R${s.home.amount - s.amount} off ${/^[AEIOU]/.test(s.name) ? 'an' : 'a'} ${s.name}`).join(', ')
const modes = [
  { id: 'mobile', name: 'Mobile', line: 'We come to your home or office.' },
  { id: 'onsite', name: 'On site', line: 'At your business park or apartment block, on its set day.' },
  { id: 'dropoff', name: 'Drop off', line: `You bring it to our bay in Frere Estate, by appointment. It costs less: ${savings}.` },
]
const mode = ref('')
// A price needs the size of the vehicle and the place: we come to the client ('home'), or they come to our bay.
const place = computed(() => (mode.value ? placeOf(mode.value) : ''))
const priceKnown = computed(() => Boolean(form.vehicleSize && place.value))
const DROP_OFF = `Drop-off at our bay, ${contact.address}`

// The booking API only knows locations, so each mode maps onto the fields it expects.
watch(mode, (m) => {
  if (m === 'mobile') {
    form.businessPark = 'private'
    form.privateLocation = ''
  } else if (m === 'dropoff') {
    form.businessPark = 'private'
    form.privateLocation = DROP_OFF
  } else if (m === 'onsite') {
    // On site: the visitor names their own park or block.
    form.businessPark = 'other'
    form.privateLocation = ''
  } else {
    form.businessPark = ''
    form.privateLocation = ''
  }
})
// Days and times are Cape Town's. A time can be booked until two hours before it starts, so today is
// offered while it still has one, and times drop off the list as the day goes on.
// `now` is set once the page is in the browser (the pre-rendered page has no "now") and kept fresh.
const now = ref(null)
const days = computed(() => (now.value ? nextOpenDays(14, now.value) : []))
// What the booking system itself offers on the chosen day, once it has answered. It has the last
// word, in case the clock on the visitor's phone is wrong.
const serverTimes = ref({ date: '', times: null })
// The day the chosen time was picked on (kept by the watcher on `times` below).
let pickedOn = ''
const times = computed(() => {
  if (!form.preferredDate || !now.value) return []
  const date = form.preferredDate
  const answer = serverTimes.value
  const offered = openSlots(date, now.value).filter((t) => answer.date !== date || !answer.times || answer.times.includes(t))
  // A time the visitor has already picked stays a few minutes after it stops being offered, so they
  // can finish the form. The booking system allows the same few minutes.
  const picked = form.preferredTime
  if (picked && pickedOn === date && !offered.includes(picked) && stillBookable(date, picked, now.value)) return [picked, ...offered].sort()
  return offered
})
const taken = ref([])
const loadingSlots = ref(false)
const dayName = (d) => (now.value && d === todayInCapeTown(now.value) ? 'Today' : new Date(`${d}T12:00:00`).toLocaleDateString('en-ZA', { weekday: 'short' }))
const dayDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })

// Ask the server which times on the chosen day can still be booked and which are taken.
async function loadTaken(date) {
  taken.value = []
  serverTimes.value = { date: '', times: null }
  if (!date) return
  loadingSlots.value = true
  try {
    const r = await fetch(`${API}/slots?date=${date}`, { cache: 'no-store' })
    const j = await r.json()
    if (form.preferredDate === date) {
      taken.value = Array.isArray(j.taken) ? j.taken : []
      serverTimes.value = { date, times: Array.isArray(j.times) ? j.times : null }
    }
  } catch {
    // If the check fails, every time stays open; the server still refuses a double booking.
  } finally {
    loadingSlots.value = false
  }
}
let dayRanOut = false
watch(() => form.preferredDate, (d) => {
  slotError.value = dayRanOut ? 'That day has no times left, so the next day is chosen. Please choose a time.' : ''
  dayRanOut = false
  loadTaken(d)
})
// If the chosen day runs out of times while the page is open, the next day is chosen instead. The
// time is cleared too, so nobody books the same hour on a different day without noticing.
watch(days, (list) => {
  if (!list.length || list.includes(form.preferredDate)) return
  dayRanOut = Boolean(form.preferredDate)
  if (dayRanOut) form.preferredTime = ''
  form.preferredDate = list[0]
})
// A chosen time is dropped when it is no longer on the list: the visitor moved to a day that does
// not have it, or it has come too close, and then the page says so.
watch(times, (list) => {
  if (!form.preferredTime) return
  if (list.includes(form.preferredTime)) { pickedOn = form.preferredDate; return }
  if (pickedOn === form.preferredDate && !slotError.value) slotError.value = `That time is now less than ${noticeText} away. Please choose a later one.`
  form.preferredTime = ''
})
watch(taken, (t) => { if (t.includes(form.preferredTime)) form.preferredTime = '' })
const refreshNow = () => { if (!document.hidden) now.value = new Date() }
let tick

// Counted once: the visitor has begun the form (they said what we are washing, or typed their name).
let started = false
watch(() => form.vehicleSize || form.firstName, (begun) => {
  if (!begun || started) return
  started = true
  track('booking_start')
  count('start', visitSource())
})

onMounted(() => {
  count('view:bookings', visitSource())
  // Date and query are per-visitor, so they are set after the pre-rendered page hydrates.
  now.value = new Date()
  form.preferredDate = days.value[0] || ''
  // Keep "now" fresh while the page is open, and when the visitor comes back to the tab.
  tick = setInterval(refreshNow, 30000)
  document.addEventListener('visibilitychange', refreshNow)
  if (bookable.some((s) => s.id === route.query.service)) form.service = route.query.service
  if (modes.some((m) => m.id === route.query.mode)) mode.value = route.query.mode
})
onBeforeUnmount(() => {
  clearInterval(tick)
  document.removeEventListener('visibilitychange', refreshNow)
})

const submitting = ref(false)
const checking = ref(false)
const slotError = ref('')
const error = ref('')
const sent = ref('')
const tried = ref(false)

const chosen = computed(() => services.find((s) => s.id === form.service))
const serviceName = computed(() => chosen.value?.name ?? 'Choose a service')
// The price waits for the size of the vehicle and the place: an SUV or bakkie pays more, and so does a visit to the client.
const servicePrice = computed(() => (chosen.value && priceKnown.value ? priceFor(chosen.value, form.vehicleSize, place.value) : ''))
const sizeName = computed(() => sizes.find((z) => z.id === form.vehicleSize)?.name ?? 'Not chosen yet')

const locationName = computed(() => {
  if (form.businessPark === 'other') return form.customBusinessPark || 'Your business park or block'
  if (form.businessPark === 'private') return form.privateLocation || 'Your address'
  return 'Not chosen yet'
})

function formatTime(t) {
  const [h, m] = t.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}

const whenText = computed(() => {
  if (!form.preferredDate) return 'Not chosen yet'
  const date = new Date(`${form.preferredDate}T12:00:00`).toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' })
  return form.preferredTime ? `${date}, ${formatTime(form.preferredTime)}` : date
})

// Each gap is keyed, so the form can mark the exact step or field and jump to the first one.
const YOU = ['firstName', 'lastName', 'phone', 'email', 'vehicleMake']
const missing = computed(() => {
  const out = []
  if (!form.vehicleSize) out.push('size')
  if (!form.service) out.push('service')
  if (!mode.value) out.push('mode')
  else if ((form.businessPark === 'other' && !form.customBusinessPark) || (form.businessPark === 'private' && !form.privateLocation)) out.push('place')
  if (!form.preferredDate) out.push('date')
  if (!form.preferredTime) out.push('time')
  for (const f of YOU) if (!form[f]) out.push(f)
  if (!form.agreedToTerms) out.push('agree')
  return out
})
const show = (key) => tried.value && (key === 'you' ? YOU.some((k) => missing.value.includes(k)) : missing.value.includes(key))
const STEP = { size: 'step-size', service: 'step-service', mode: 'step-where', place: 'step-where', date: 'step-when', time: 'step-when', agree: 'agree' }

function jumpToFirstGap() {
  const key = missing.value[0]
  const el = document.getElementById(STEP[key] || key)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: reduce ? 'auto' : 'smooth' })
  if (!STEP[key]) setTimeout(() => el.focus({ preventScroll: true }), reduce ? 0 : 450)
}

async function slotIsFree() {
  if (!form.preferredDate || !form.preferredTime) return true
  checking.value = true
  slotError.value = ''
  try {
    const response = await fetch(`${API}/check-availability`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date: form.preferredDate, time: form.preferredTime, location: locationName.value }),
    })
    const result = await response.json()
    if (result.available) return true
    if (result.reason === 'notice') {
      // The time has come too close while the page was open: drop it and bring the list up to date.
      slotError.value = `That time is now less than ${noticeText} away. Please choose a later one.`
      form.preferredTime = ''
      now.value = new Date()
      loadTaken(form.preferredDate)
    } else {
      slotError.value = 'That time is already booked. Please choose another.'
    }
    return false
  } catch {
    // A failed check should not lose the customer: the booking itself re-checks the time atomically.
    return true
  } finally {
    checking.value = false
  }
}

watch(() => [form.preferredDate, form.preferredTime], ([d, t]) => {
  if (d && t) slotIsFree()
})

async function handleSubmit() {
  tried.value = true
  error.value = ''
  if (missing.value.length) { jumpToFirstGap(); return }
  if (!(await slotIsFree())) return

  submitting.value = true
  try {
    const response = await fetch(`${API}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        mode: mode.value,
        // Where the visitor came from (a label such as "pamphlet / qr"), so the team's email can say so.
        ...bookingSource(),
        // The API expects customBusinessPark for both 'other' and 'private'.
        customBusinessPark: form.businessPark === 'private' ? form.privateLocation : form.customBusinessPark,
      }),
    })
    const result = await response.json()
    if (response.ok) {
      // The booking system counts the booking itself; this tells Google Analytics, with its value in rands.
      track('booking_made', {
        service: form.service,
        vehicle_size: form.vehicleSize,
        place: place.value,
        value: Number(String(servicePrice.value).replace(/[^0-9.]/g, '')) || 0,
        currency: 'ZAR',
      })
      sent.value = result.message || `See you ${whenText.value}. Check your email for the confirmation.`
      Object.assign(form, blank(), { preferredDate: days.value[0] })
      mode.value = ''
      tried.value = false
      return
    }
    if (response.status === 409) {
      slotError.value = result.message || 'That time is no longer free. Please choose another.'
      form.preferredTime = ''
      now.value = new Date()
      loadTaken(form.preferredDate)
      document.getElementById('step-when')?.scrollIntoView({ block: 'start' })
      return
    }
    error.value = result.error || result.message || `We couldn’t send your booking. Please call ${contact.phone}.`
  } catch {
    error.value = `We couldn’t send your booking. Please try again, or call ${contact.phone}.`
  } finally {
    submitting.value = false
  }
}
</script>
