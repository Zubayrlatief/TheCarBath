// The Christmas special, as the owner asked on 23 Dec 2026: free call-out, open over the festive
// season, book online, shown as "a fun Christmas creative at the top" of the home page.
// The idea: there is no snow in Cape Town at Christmas, so the snow is our snow foam, brought to the door.
// The look is the open-today flyer's: our own photograph left as it is, a huge headline with the car
// standing in front of it, and a flat teal panel for the facts. (Two earlier tries, a gift tag and a
// string of lights, "looked cheap" to him.)
// Nothing is discounted: the call-out is free, so it is never worded as a price cut.
//
// It shows up to and including LAST_DAY (a Cape Town date). After that every page hides it by itself
// and the home page goes back to its usual first screen; delete this file and its uses at the next change.

import { priceFor, services } from './site'
import { todayInCapeTown } from './hours'

const LAST_DAY = '2027-01-03'

const essential = services.find((s) => s.id === 'essential-wash')

export const festive = {
  title: ['White', 'Christmas.'],
  heading: 'No snow in Cape Town, so we bring our own.',
  line: 'Snow foam and a hand valet at your door, every day this festive season.',
  facts: [
    { label: 'Call-out', value: 'Free', note: 'Within 15km of Milnerton' },
    { label: 'Essential Wash', value: priceFor(essential, 'car'), note: `SUVs & bakkies ${priceFor(essential, 'suv')}` },
  ],
  action: 'Book online',
  actionNote: 'Pick a time',
  short: 'Christmas special: free call-out. Open every day this festive season.',
  // A frame of our own snow-foam clip (5 Dec 2026). No number plate or house number is in it.
  photo: {
    src: '/img/toyota-fortuner-snow-foam-festive.webp',
    src720: '/img/toyota-fortuner-snow-foam-festive-720.webp',
    width: 1080,
    height: 1920,
    alt: 'A white Christmas: a Toyota Fortuner covered in white snow foam under a tree on a sunny Cape Town driveway',
  },
}

/** True while the special still runs. */
export function festiveRuns(now = new Date()) {
  return todayInCapeTown(now) <= LAST_DAY
}
