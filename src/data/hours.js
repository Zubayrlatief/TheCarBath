// Opening hours, as the owner set them on 6 Dec 2026: every day, 08:00 to 19:00.
// (Before that: Saturday 09:00-18:00 and Sunday 10:00-18:00 only.) One-hour slots, one car at a time.
// The booking server (TheCarBath_mail, lib/hours.js) enforces the same hours: keep them in step.

const EVERY_DAY = { open: 8, close: 19 }
// Keyed by day of the week, 0 = Sunday. A day left out is a closed day.
export const OPEN = { 0: EVERY_DAY, 1: EVERY_DAY, 2: EVERY_DAY, 3: EVERY_DAY, 4: EVERY_DAY, 5: EVERY_DAY, 6: EVERY_DAY }

export const hoursText = 'every day, 8am to 7pm'

const pad = (n) => String(n).padStart(2, '0')
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

/** Start times ('HH:00') on a 'YYYY-MM-DD' date; [] when closed. */
export function slotsFor(date) {
  const h = OPEN[new Date(`${date}T12:00:00`).getDay()]
  if (!h) return []
  const out = []
  for (let t = h.open; t < h.close; t++) out.push(`${pad(t)}:00`)
  return out
}

/** The next `count` open days, starting tomorrow. */
export function nextOpenDays(count = 8, from = new Date()) {
  const out = []
  const d = new Date(from)
  d.setHours(12, 0, 0, 0)
  for (let i = 0; out.length < count && i < 120; i++) {
    d.setDate(d.getDate() + 1)
    if (OPEN[d.getDay()]) out.push(iso(d))
  }
  return out
}
