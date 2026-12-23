// Opening hours, as the owner set them on 23 Dec 2026: Monday to Friday 17:00 to 20:00, Saturday and
// Sunday 08:00 to 19:00. (Before that: every day 08:00 to 19:00.) One-hour slots, one car at a time.
//
// Notice, as the owner set it on 12 Dec 2026: a time can be booked until two hours before it starts,
// today included. (Before that: from tomorrow on.)
//
// The booking server (TheCarBath_mail, lib/hours.js) enforces the same hours and notice: keep them in step.

const WEEKDAY = { open: 17, close: 20 }
const WEEKEND = { open: 8, close: 19 }
// Keyed by day of the week, 0 = Sunday. A day left out is a closed day.
export const OPEN = { 0: WEEKEND, 1: WEEKDAY, 2: WEEKDAY, 3: WEEKDAY, 4: WEEKDAY, 5: WEEKDAY, 6: WEEKEND }

export const hoursText = 'weekdays 5pm to 8pm, weekends 8am to 7pm'

// How long before its start a time stops being offered.
export const NOTICE_MINUTES = 120
export const noticeText = 'two hours'
// Someone who picked a time just before it stopped being offered gets this long to finish the form.
export const FORM_GRACE_MINUTES = 15

// Cape Town is UTC+2 all year (no daylight saving). Days and times here are Cape Town's, whatever
// time zone the visitor's phone is in.
const SAST_OFFSET_HOURS = 2

const pad = (n) => String(n).padStart(2, '0')

/** Start times ('HH:00') on a 'YYYY-MM-DD' date; [] when closed. */
export function slotsFor(date) {
  const h = OPEN[new Date(`${date}T12:00:00Z`).getUTCDay()]
  if (!h) return []
  const out = []
  for (let t = h.open; t < h.close; t++) out.push(`${pad(t)}:00`)
  return out
}

/** Today's date in Cape Town, 'YYYY-MM-DD'. */
export function todayInCapeTown(now = new Date()) {
  return new Date(now.getTime() + SAST_OFFSET_HOURS * 3600000).toISOString().slice(0, 10)
}

/** 'YYYY-MM-DD' plus n days. */
export function addDays(date, n) {
  const d = new Date(`${date}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

/** The instant (in milliseconds) a Cape Town 'YYYY-MM-DD' + 'HH:MM' starts at. */
function slotStart(date, time) {
  const [y, m, d] = date.split('-').map(Number)
  const [h, min] = time.split(':').map(Number)
  return Date.UTC(y, m - 1, d, h - SAST_OFFSET_HOURS, min || 0)
}

/** The start times on a date that can still be booked: opening hours, at least two hours away. */
export function openSlots(date, now = new Date()) {
  return slotsFor(date).filter((t) => slotStart(date, t) - now.getTime() >= NOTICE_MINUTES * 60000)
}

/** True while a booking for this time is still accepted: until a few minutes after it stops being offered. */
export function stillBookable(date, time, now = new Date()) {
  return slotsFor(date).includes(time) && slotStart(date, time) - now.getTime() >= (NOTICE_MINUTES - FORM_GRACE_MINUTES) * 60000
}

/** The next `count` days that still have a time to book, starting today. */
export function nextOpenDays(count = 8, now = new Date()) {
  const out = []
  let date = todayInCapeTown(now)
  for (let i = 0; out.length < count && i < 120; i++) {
    if (openSlots(date, now).length) out.push(date)
    date = addDays(date, 1)
  }
  return out
}
