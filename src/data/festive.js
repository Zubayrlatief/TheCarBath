// The Christmas special, as the owner asked on 23 Dec 2026: free call-out, open over the festive
// season, book online, shown as "a fun Christmas creative at the top" of the home page.
// The idea: the red Porsche is the sleigh. The look is the open-today flyer's: our own photograph left
// as it is, a huge headline with the car standing in front of it, and a flat teal panel for the facts.
// (Earlier tries he turned down: a gift tag and a string of lights "looked cheap", and he did not like
// the snow-foam Fortuner picture under WHITE CHRISTMAS.)
// Nothing is discounted: the call-out is free, so it is never worded as a price cut.
//
// It shows up to and including LAST_DAY (a Cape Town date). After that every page hides it by itself
// and the home page goes back to its usual first screen; delete this file and its uses at the next change.

import { priceFor, services } from './site'
import { todayInCapeTown } from './hours'

const LAST_DAY = '2027-01-03'

const essential = services.find((s) => s.id === 'essential-wash')

export const festive = {
  title: ['Sleigh', 'ready.'],
  heading: 'Your sleigh, valeted by hand at your door.',
  line: 'Free call-out, and we’re open every day this festive season.',
  facts: [
    { label: 'Call-out', value: 'Free', note: 'Within 15km of Milnerton' },
    { label: 'Essential Wash', value: priceFor(essential, 'car'), note: `SUVs & bakkies ${priceFor(essential, 'suv')}` },
  ],
  action: 'Book online',
  actionNote: 'Pick a time',
  short: 'Christmas special: free call-out. Open every day this festive season.',
  // The red Porsche 911 GT3, cut square so its number plate is out of the picture (his choice, 23 Dec 2026).
  photo: {
    src: '/img/porsche-911-gt3-red-festive.webp',
    small: '/img/porsche-911-gt3-red-festive-800.webp',
    width: 1600,
    height: 1600,
    alt: 'Sleigh ready: a red Porsche 911 GT3 on brick paving under a deep blue sky, with farmland and mountains behind it',
  },
}

/** True while the special still runs. */
export function festiveRuns(now = new Date()) {
  return todayInCapeTown(now) <= LAST_DAY
}
