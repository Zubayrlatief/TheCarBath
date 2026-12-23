// The Christmas special, as the owner asked on 23 Dec 2026: free call-out, open over the festive
// season, book online. Nothing is discounted: the call-out is free, so it is never worded as a price cut.
//
// It shows up to and including LAST_DAY (a Cape Town date). After that every page hides it by itself;
// delete this file and its uses at the next change to the site.

import { hoursText, todayInCapeTown } from './hours'

const LAST_DAY = '2027-01-03'

export const festive = {
  title: ['Christmas special.', 'Free call-out.'],
  short: 'Christmas special: free call-out. Open every day this festive season.',
  line: `We’re open every day this festive season, and we come to your home or office at no extra charge, anywhere within 15km of Milnerton. ${hoursText.charAt(0).toUpperCase() + hoursText.slice(1)}.`,
  action: 'Book online',
}

/** True while the special still runs. */
export function festiveRuns(now = new Date()) {
  return todayInCapeTown(now) <= LAST_DAY
}
