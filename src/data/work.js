// Our own work: clips filmed on the job in November 2026, and the photographs and clips the
// owner added in December 2026 (taken between November 2025 and December 2026).
// Captions say only what the footage shows. Each date is the one the phone recorded.
import { SITE } from './seo.js'

const reel = (slug, name, caption, alt, seconds, date) => ({
  slug,
  name,
  caption,
  alt,
  seconds,
  date,
  src: `/video/${slug}.mp4`,
  poster: `/video/${slug}.webp`,
})

/** A tall photograph for the same 9:16 card a clip sits in. Where a number plate could be left out, the crop leaves it out. */
const photo = (slug, name, caption, alt, date) => ({
  kind: 'photo',
  slug,
  name,
  caption,
  alt,
  date,
  src: `/img/${slug}.webp`,
  src540: `/img/${slug}-540.webp`,
  width: 900,
  height: 1600,
})

// ---- December 2026: the cars are grouped, because most have one photograph or one clip.

const gt3 = photo('porsche-911-gt3-red-rear-three-quarter', 'Porsche 911 GT3', 'Rear three-quarter, in the sun.', 'Red Porsche 911 GT3 parked on brick paving, with farmland and mountains behind it', '2025-12-13')
const dbs = photo('aston-martin-dbs-superleggera-front', 'Aston Martin DBS Superleggera', 'Front wheel, headlight and bonnet.', 'Aston Martin DBS Superleggera in a paved car park, front three-quarter view of its wheel, headlight and bonnet', '2026-12-03')
const c63 = photo('mercedes-c63-amg-tail-light', 'Mercedes-Benz C 63 AMG', 'Tail light and AMG badge.', 'Rear corner of a white Mercedes-Benz C 63 AMG: tail light, AMG badge and alloy wheel', '2026-11-22')
const clsRear = photo('mercedes-cls63-amg-tail-light', 'Mercedes-Benz CLS 63 AMG', 'Tail light, AMG badge and exhaust.', 'Rear corner of a grey Mercedes-Benz CLS 63 AMG: tail light, AMG badge and exhaust tips', '2025-11-16')
const clsFront = photo('mercedes-cls63-amg-front', 'Mercedes-Benz CLS 63 AMG, front', 'Bonnet, headlight and front wheel.', 'Grey Mercedes-Benz CLS 63 AMG under trees, front three-quarter view of its bonnet, headlight and wheel', '2025-11-16')
const e55 = reel('mercedes-e55-amg-black-paint-dusk', 'Mercedes-Benz E 55 AMG', 'Black paint at dusk.', 'Glossy black paint and the tail light of a Mercedes-Benz E 55 AMG at dusk', 4.7, '2026-11-20')

const x3Foam = photo('bmw-x3-snow-foam-cape-town', 'BMW X3 in snow foam', 'Covered in snow foam, before the hand wash.', 'BMW X3 under a carport, its bonnet and windscreen covered in snow foam', '2026-12-14')
const x3Front = photo('bmw-x3-front-after-wash-cape-town', 'BMW X3, finished', 'Bonnet and headlight after the wash.', 'Clean BMW X3 under a carport, its bonnet reflecting the roof, with a wet-and-dry vacuum behind it', '2026-12-14')
const x3Badge = photo('bmw-x3-tail-light-badge-cape-town', 'BMW X3 tail light', 'Tail light, X3 badge and exhaust.', 'Rear of a BMW X3: tail light, X3 badge and exhaust trim', '2026-12-14')
const x3Wheel = photo('bmw-x3-rear-wheel-cape-town', 'BMW X3 rear wheel', 'Rear wheel and flank.', 'Rear wheel and glossy flank of a BMW X3 on brick paving', '2026-12-14')
const fortunerFoam = reel('toyota-fortuner-snow-foam-cape-town', 'Toyota Fortuner in snow foam', 'Covered in snow foam, at a home.', 'White Toyota Fortuner covered in snow foam under a tree', 3.1, '2026-12-05')
const fortunerCabin = reel('toyota-fortuner-interior-cape-town', 'Toyota Fortuner cabin', 'Steering wheel, console and leather seats.', 'Inside a Toyota Fortuner: steering wheel, centre console and black leather seats', 4.1, '2026-12-05')
const handWash = reel('suv-hand-wash-window', 'Washing an SUV by hand', 'Windows washed by hand.', 'Hands in blue gloves washing the soapy side windows of a white SUV', 1.9, '2026-11-22')

export const groups = [
  {
    id: 'performance-cars',
    name: 'Performance cars',
    summary: 'A Porsche 911 GT3, an Aston Martin DBS Superleggera and three AMG cars from Mercedes-Benz: a C 63, a CLS 63 and an E 55. Photographed and filmed between November 2025 and December 2026.',
    items: [gt3, dbs, c63, clsRear, e55, clsFront],
  },
  {
    id: 'suvs-at-home',
    name: 'SUVs, at home',
    summary: 'A BMW X3, a Toyota Fortuner and one more SUV, washed at homes in November and December 2026: snow foam first, then the wash by hand, then the finished car.',
    items: [x3Foam, x3Front, fortunerFoam, handWash, x3Badge, fortunerCabin, x3Wheel],
  },
]

// ---- November 2026: three cars, filmed on the job.

export const cars = [
  {
    id: 'bmw-m340i',
    name: 'BMW M340i',
    date: '2026-11-06',
    dateLabel: '6 November 2026',
    summary: 'A white BMW M340i sedan: paint, rear lights, wheels and the black leather cabin.',
    still: { src: '/img/bmw-m340i-rear-three-quarter-cape-town.webp', src600: '/img/bmw-m340i-rear-three-quarter-cape-town-600.webp', width: 1200, height: 1600, alt: 'White BMW M340i parked on a Cape Town street, rear three-quarter view with clean paint and glowing tail lights' },
    reels: [
      reel('bmw-m340i-rear-lights-after-wash-cape-town', 'BMW M340i under the carport', 'Tail lights on, the floor still wet.', 'White BMW M340i under a carport with its tail lights on and a wet floor after washing', 6.2),
      reel('bmw-m340i-rear-walkaround-cape-town', 'BMW M340i walk-around', 'Round the back, in full sun.', 'Walking around the rear of a clean white BMW M340i in bright sunshine', 6),
      reel('bmw-m340i-headlight-front-cape-town', 'BMW M340i headlight', 'Headlight, grille and front wheel.', 'Front of a white BMW M340i: LED headlight, kidney grille and alloy wheel', 4.1),
      reel('bmw-m340i-side-detailed-cape-town', 'BMW M340i in the sun', 'Down the side, in full sun.', 'Camera moving along the side of a clean white BMW M340i in bright sunlight', 4.1),
      reel('bmw-m340i-interior-leather-cape-town', 'BMW M340i cabin', 'Steering wheel, console and leather seats.', 'Inside a BMW M340i: steering wheel, centre console and black leather seats', 4.3),
    ],
  },
  {
    id: 'vw-golf-gti',
    name: 'Volkswagen Golf GTI',
    date: '2026-11-04',
    dateLabel: '4 November 2026',
    summary: 'A white Golf 7 GTI: drying by hand, headlights and tail lights, and the cabin.',
    still: { src: '/img/golf-gti-front-carport-cape-town.webp', src600: '/img/golf-gti-front-carport-cape-town-600.webp', width: 1200, height: 1600, alt: 'White Volkswagen Golf GTI under a carport, low front view of its glossy bonnet and red-striped headlight' },
    reels: [
      reel('golf-gti-hand-drying-cape-town', 'Drying a Golf GTI by hand', 'Dried by hand with a towel.', 'Drying a white Volkswagen Golf GTI by hand with a yellow towel', 4.3),
      reel('golf-gti-headlights-carport-cape-town', 'Golf GTI headlights', 'Headlights on, under the carport.', 'White Volkswagen Golf GTI under a carport with its headlights on', 4.2),
      reel('golf-gti-rear-lights-carport-cape-town', 'Golf GTI rear lights', 'Tail lights and rear fog light glowing.', 'Rear of a white Volkswagen Golf GTI under a carport with its tail lights and rear fog light on', 8.2),
      reel('golf-gti-interior-clean-cape-town', 'Golf GTI cabin', 'Steering wheel and seats.', 'Inside a Volkswagen Golf GTI: steering wheel, gear lever and leather seats', 4.9),
    ],
  },
  {
    id: 'vw-tiguan-r-line',
    name: 'Volkswagen Tiguan R-Line',
    date: '2026-11-06',
    dateLabel: '6 November 2026',
    summary: 'A white Tiguan R-Line SUV: running lights, bodywork, tail lights and leather seats.',
    reels: [
      reel('vw-tiguan-r-line-side-walkaround-cape-town', 'Tiguan R-Line walk-around', 'Running lights on, then down the side.', 'White Volkswagen Tiguan R-Line with its running lights on, filmed along the side of the SUV', 8.8),
      reel('vw-tiguan-r-line-front-detailed-cape-town', 'Tiguan R-Line front', 'Bonnet, headlight and wheel.', 'Front of a clean white Volkswagen Tiguan R-Line: bonnet, headlight and alloy wheel', 5.5),
      reel('vw-tiguan-r-line-tail-light-cape-town', 'Tiguan R-Line tail light', 'Tail light and rear quarter.', 'Rear quarter and tail light of a white Volkswagen Tiguan R-Line', 4.3),
      reel('vw-tiguan-r-line-tailgate-cape-town', 'Tiguan R-Line tailgate', 'Tailgate and rear window.', 'Tailgate, rear window and tail lights of a white Volkswagen Tiguan R-Line', 3.7),
      reel('vw-tiguan-r-line-leather-seats-cape-town', 'Tiguan R-Line seats', 'Black leather seats, front row.', 'Front leather seats inside a Volkswagen Tiguan R-Line', 5.9),
    ],
  },
]

/** The picture at the top of the Our Work page. */
export const workLead = {
  src: '/img/porsche-911-gt3-red-rear-three-quarter-wide.webp',
  width: 1200,
  height: 900,
  alt: 'Red Porsche 911 GT3 parked on brick paving, with farmland and mountains behind it',
}

/** The home strip: the newest cars first, photographs and clips in turn, then the November clips. */
export const homeStrip = [gt3, fortunerFoam, dbs, handWash, x3Front, e55, c63, cars[0].reels[0], cars[1].reels[0], x3Foam, cars[0].reels[4], cars[2].reels[0]]

const iso = (s) => `PT${Math.round(s)}S`

const videoObject = (r, date) => ({
  '@type': 'VideoObject',
  name: `${r.name}, The Car Bath, Cape Town`,
  description: r.alt + '.',
  thumbnailUrl: `${SITE}${r.poster}`,
  contentUrl: `${SITE}${r.src}`,
  uploadDate: `${date}T12:00:00+02:00`,
  duration: iso(r.seconds),
  width: 720,
  height: 1280,
})

/** VideoObject and ImageObject markup, so search and answer engines can read each clip and photograph. */
export function workSchema() {
  const items = []
  for (const group of groups) {
    for (const item of group.items) {
      items.push(item.kind === 'photo'
        ? { '@type': 'ImageObject', name: `${item.name}, The Car Bath, Cape Town`, description: item.alt + '.', contentUrl: `${SITE}${item.src}`, width: item.width, height: item.height }
        : videoObject(item, item.date))
    }
  }
  for (const car of cars) {
    for (const r of car.reels) items.push(videoObject(r, car.date))
    if (car.still) {
      items.push({ '@type': 'ImageObject', name: `${car.name}, The Car Bath, Cape Town`, description: car.still.alt + '.', contentUrl: `${SITE}${car.still.src}`, width: car.still.width, height: car.still.height })
    }
  }
  return {
    '@type': 'ItemList',
    '@id': `${SITE}/our-work#work`,
    name: 'Recent car valeting and detailing work by The Car Bath in Cape Town',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
  }
}
