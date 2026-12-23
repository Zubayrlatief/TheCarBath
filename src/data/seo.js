import { contact, rating, services } from './site.js'

export const SITE = 'https://thecarbath.co.za'
export const BUSINESS_ID = `${SITE}/#business`
export const OG_IMAGE = `${SITE}/img/og-the-car-bath.jpg`

/**
 * One line per page. Consumed by the page head and by scripts/generate-seo-files.mjs,
 * so the sitemap cannot drift from the routes.
 */
export const pages = {
  '/': {
    title: 'Mobile Car Valet & Detailing, Cape Town | The Car Bath',
    description: `Not a normal car wash: a hand valet and detailing service at your home, office or business park in Cape Town. From R180. ${rating.score} stars from ${rating.count} Google reviews.`,
    crumb: 'Home',
    image: '/img/hero-bmw-x6m-matte-black.webp',
    imageSrcset: '/img/hero-bmw-x6m-matte-black-600.webp 600w, /img/hero-bmw-x6m-matte-black.webp 896w',
    imageSizes: '100vw',
  },
  '/auto-detailing': {
    title: 'Car Detailing in Cape Town, Mobile or On Site | The Car Bath',
    description: 'Car detailing in Cape Town, at your home, office or business park. Essential Wash from R180, Signature Valet from R550, Executive Detail R1500 by appointment.',
    crumb: 'Auto detailing',
  },
  '/mobile-car-wash-cape-town': {
    title: 'Mobile Car Wash in Cape Town, We Come to You | The Car Bath',
    description: 'A mobile car wash that comes to your home or office in Cape Town. We bring our own water. R180 for a car, R220 for an SUV or bakkie. 5.0 stars on Google.',
    crumb: 'Mobile car wash',
  },
  '/headlight-restoration-cape-town': {
    title: 'Headlight Restoration in Cape Town | The Car Bath',
    description: 'Cloudy or yellowed headlights restored in Cape Town, at your home or office or by appointment at our bay. Send a photo for a quote.',
    crumb: 'Headlight restoration',
  },
  '/business-parks': {
    title: 'On-Site Car Wash at Business Parks, Cape Town | The Car Bath',
    description: 'On-site car wash at Cape Town business parks and apartment blocks, on a set day each week. Book for your car, or host us with just 2 parking bays.',
    crumb: 'Business parks',
  },
  '/prices': {
    title: 'Car Wash, Valet & Detailing Prices in Cape Town | The Car Bath',
    description: 'Essential Wash R180, Signature Valet R550, Executive Detail R1500. SUVs and bakkies cost more. The same price at your home or at our bay. Every price listed.',
    crumb: 'Prices',
  },
  '/faq': {
    title: 'Car Wash & Detailing Questions Answered | The Car Bath',
    description: 'Prices, what is included, where we work, insurance, payment and cancellation. Straight answers about car washing and detailing with The Car Bath in Cape Town.',
    crumb: 'FAQ',
  },
  '/our-work': {
    title: 'Our Work: Cars We Detailed in Cape Town | The Car Bath',
    description: 'Photos and clips of cars we have valeted and detailed around Cape Town: a Porsche 911 GT3, an Aston Martin DBS, a BMW X3, a Toyota Fortuner and more. From R180.',
    crumb: 'Our work',
  },
  '/about': {
    title: 'About The Car Bath, Cape Town Car Wash & Detailing',
    description: `The Car Bath is a car valet and detailing team that works at homes, offices and business parks across Cape Town, with ${rating.score} stars from ${rating.count} Google reviews. How to reach us and book.`,
    crumb: 'About',
  },
  // Opened from QR codes on printed pieces. Hidden: not in the sitemap, and search engines are asked not to list it.
  '/links': {
    title: 'All Your Cars, Washed at Home | The Car Bath',
    description: 'WhatsApp The Car Bath, book a car wash or detail in Cape Town, or follow our work on Instagram, TikTok and LinkedIn.',
    crumb: 'Links',
    hidden: true,
  },
  '/bookings': {
    title: 'Book a Car Wash or Detail in Cape Town | The Car Bath',
    description: 'Book a car wash, valet or detail in Cape Town online. Choose the service, the place and a free time, and you are booked straight away.',
    crumb: 'Book',
  },
}

export const notFound = {
  title: 'Page not found | The Car Bath',
  description: 'That page does not exist. See our car valet and detailing services in Cape Town.',
}

const serviceOffers = services.map((s) => ({
  '@type': 'Offer',
  priceCurrency: 'ZAR',
  // A wash or a valet runs from the price for a car to the price for an SUV or bakkie.
  ...(s.suvAmount
    ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: s.amount, maxPrice: s.suvAmount, priceCurrency: 'ZAR' } }
    : { price: s.amount }),
  itemOffered: { '@type': 'Service', name: s.name, description: s.line },
}))

/**
 * Deliberately no aggregateRating or Review here: Google treats a business marking up
 * reviews of itself as self-serving, and asks sites not to aggregate from other sites.
 * The rating stays visible in the page text, and the Google listing is linked in sameAs.
 * Opening hours match src/data/hours.js: weekdays 17:00 to 20:00, weekends 08:00 to 19:00 (the owner's decision, 23 Dec 2026).
 */
export const business = {
  '@type': 'AutoWash',
  '@id': BUSINESS_ID,
  name: 'The Car Bath',
  url: `${SITE}/`,
  description: 'Mobile car valet and detailing business in Cape Town, not a drive-through car wash. The team cleans cars by hand at homes and offices, works on site at business parks and apartment blocks, and takes drop-offs by appointment in Frere Estate.',
  telephone: '+27685070088',
  email: contact.email,
  image: OG_IMAGE,
  logo: `${SITE}/img/logo-512.png`,
  priceRange: 'R180 to R1500',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => `https://schema.org/${day}`),
      opens: '17:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'].map((day) => `https://schema.org/${day}`),
      opens: '08:00',
      closes: '19:00',
    },
  ],
  currenciesAccepted: 'ZAR',
  paymentAccepted: 'Cash, Card, EFT',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '27 Honeyside Rd W',
    addressLocality: 'Frere Estate, Cape Town',
    addressRegion: 'Western Cape',
    postalCode: '7700',
    addressCountry: 'ZA',
  },
  geo: { '@type': 'GeoCoordinates', latitude: -33.9799268, longitude: 18.5107974 },
  hasMap: contact.google,
  areaServed: [
    { '@type': 'City', name: 'Cape Town' },
    { '@type': 'Place', name: 'Milnerton' },
    { '@type': 'Place', name: 'Woodstock' },
    { '@type': 'Place', name: 'Frere Estate' },
  ],
  sameAs: [contact.google, contact.facebook, contact.instagram, contact.tiktok, contact.linkedin],
  knowsAbout: ['Car washing', 'Car valeting', 'Car detailing', 'Headlight restoration'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Car valet and detailing services', itemListElement: serviceOffers },
  potentialAction: {
    '@type': 'ReserveAction',
    name: 'Book a car valet or detail',
    target: { '@type': 'EntryPoint', urlTemplate: `${SITE}/bookings` },
  },
}

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'The Car Bath',
  inLanguage: 'en-ZA',
  publisher: { '@id': BUSINESS_ID },
}

export function breadcrumbs(path) {
  const page = pages[path]
  if (path === '/' || !page) return null
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: `${SITE}${path}` },
    ],
  }
}

export function faqSchema(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function serviceSchema({ path, name, serviceType, description, amount, fromPrice }) {
  return {
    '@type': 'Service',
    '@id': `${SITE}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE}${path}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: 'Cape Town' },
    ...(amount
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'ZAR',
            url: `${SITE}/bookings`,
            ...(fromPrice ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: amount, priceCurrency: 'ZAR' } } : { price: amount }),
          },
        }
      : {}),
  }
}

export const ratingLine = `${rating.score} stars from ${rating.count} Google reviews`
