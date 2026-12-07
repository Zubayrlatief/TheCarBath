// Where a visitor came from.
//
// A printed QR code or a link in a social profile carries a tag (?utm_source=pamphlet&utm_medium=qr).
// A visitor without a tag is placed by the site they clicked from (Google, Instagram), or "direct"
// if they typed the address or used a saved link.
//
// Two answers are kept, in this browser only:
//   this visit   for the counters and for the WhatsApp message on the link page
//   first visit  for 60 days, so a booking made next week can still say "pamphlet"
// A booking sends both to the booking system, which shows them to the team. Nothing here
// identifies a person: it is only a label such as "pamphlet / qr".

const FIRST = 'tcb-first-source'
const VISIT = 'tcb-visit-source'
const KEEP_DAYS = 60
const SEARCH = ['google.', 'bing.com', 'duckduckgo.com', 'yahoo.', 'ecosia.org', 'brave.com']

const clean = (v) => String(v || '').toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 30)
const label = (s) => (s && s.source ? (s.medium ? `${s.source} / ${s.medium}` : s.source) : '')

let visit = null

function fromAddress() {
  const q = new URLSearchParams(window.location.search)
  const source = clean(q.get('utm_source'))
  return source ? { source, medium: clean(q.get('utm_medium')), tagged: true } : null
}

function fromReferrer() {
  let host = ''
  try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '' } catch { host = '' }
  const here = window.location.hostname.replace(/^www\./, '')
  if (!host || host === here) return { source: 'direct', medium: '', tagged: false }
  return { source: clean(host), medium: SEARCH.some((s) => host.includes(s)) ? 'search' : 'link', tagged: false }
}

const read = (store, key) => { try { return JSON.parse(store.getItem(key) || 'null') } catch { return null } }
const write = (store, key, value) => { try { store.setItem(key, JSON.stringify(value)) } catch { /* private mode: the visit still works */ } }

/** Works out where this visit came from. Call once when the site starts in the browser. */
export function rememberSource() {
  if (typeof window === 'undefined') return
  // A reload or a second page in the same tab is still the same visit.
  const tagged = fromAddress()
  visit = tagged || read(window.sessionStorage, VISIT) || fromReferrer()
  write(window.sessionStorage, VISIT, visit)

  const first = read(window.localStorage, FIRST)
  const fresh = first && Date.now() - first.at < KEEP_DAYS * 86400000
  // The first answer stays, except that a tagged link (a QR code) replaces an untagged one.
  if (!fresh || (visit.tagged && !first.tagged)) write(window.localStorage, FIRST, { ...visit, at: Date.now() })
}

/** This visit's source on its own, such as 'pamphlet', 'google.com' or 'direct'. */
export function visitSource() {
  return visit ? visit.source : ''
}

/** This visit's medium, such as 'qr'. */
export function visitMedium() {
  return visit ? visit.medium : ''
}

/** What a booking sends: where the visitor first came from, and where this visit came from. */
export function bookingSource() {
  if (typeof window === 'undefined') return { source: '', sourceVisit: '' }
  const first = read(window.localStorage, FIRST)
  const fresh = first && Date.now() - first.at < KEEP_DAYS * 86400000
  return { source: label(fresh ? first : visit), sourceVisit: label(visit) }
}
