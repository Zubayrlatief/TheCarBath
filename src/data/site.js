export const contact = {
  phone: '068 507 0088',
  phoneHref: 'tel:+27685070088',
  email: 'thecarsbath@gmail.com',
  whatsapp: 'https://wa.me/27685070088',
  address: '27 Honeyside Rd W, Frere Estate, Cape Town',
  hours: 'Saturday 9am to 6pm, Sunday 10am to 6pm, by appointment',
  facebook: 'https://www.facebook.com/profile.php?id=61581993734031',
  instagram: 'https://www.instagram.com/thecar.bath/',
  tiktok: 'https://www.tiktok.com/@thecarbath',
  linkedin: 'https://www.linkedin.com/company/the-car-bath/',
  google: 'https://www.google.com/maps/place/The+Car+Bath/data=!4m2!3m1!1s0x1dcc43832d05cf6b:0x15664932bc784450',
}

export const highEndNote = 'Prices for high-end cars may go up after we inspect the car, because of the extra care they need. We’ll tell you the new price before we start.'

export const rating = { score: '5.0', count: 24 }

/**
 * A price depends on two things.
 * Size: a wash or a valet costs more on an SUV or bakkie (suvLabel, suvAmount).
 * Place: priceLabel and suvLabel are the prices at our bay, where the client brings the car.
 * When we come to them (their home, office or business park) the prices in `home` apply.
 * The Executive Detail is one price for any car, anywhere, so it has neither.
 * The booking server holds the same prices (TheCarBath_mail, lib/services.js): change both together.
 */
export const sizes = [
  { id: 'car', name: 'Car', line: 'Hatchback, sedan or coupé.' },
  { id: 'suv', name: 'SUV or bakkie', line: 'Any SUV or bakkie.' },
]

/** The two places a price can be for. Mobile and on-site bookings are 'home'; a drop-off is 'bay'. */
export const places = [
  { id: 'home', name: 'When we come to you', line: 'At your home or office, or at your business park or block on its set day.' },
  { id: 'bay', name: 'When you bring it to us', line: 'At our bay in Frere Estate, by appointment. It costs less, because we do not travel.' },
]
export const placeOf = (mode) => (mode === 'dropoff' ? 'bay' : 'home')

export const services = [
  {
    id: 'essential-wash',
    tab: 'Essential',
    name: 'Essential Wash',
    price: 'R160',
    priceLabel: 'R160',
    amount: 160,
    suvLabel: 'R200',
    suvAmount: 200,
    home: { priceLabel: 'R180', amount: 180, suvLabel: 'R220', suvAmount: 220 },
    image: '/img/golf-gti-front-carport-cape-town.webp',
    alt: 'White Volkswagen Golf GTI under a carport, low front view of its glossy bonnet and red-striped headlight',
    line: 'Quick and affordable, for weekly or biweekly bookings.',
    includes: ['Hand wash and dry', 'Wheels cleaned and tyre shine', 'Windows and mirrors, inside and out', 'Vacuum: seats, carpets, mats and boot', 'Dashboard, console and door panels wiped'],
  },
  {
    id: 'signature-valet',
    tab: 'Signature',
    name: 'Signature Valet',
    price: 'R450',
    priceLabel: 'R450',
    amount: 450,
    suvLabel: 'R650',
    suvAmount: 650,
    home: { priceLabel: 'R550', amount: 550, suvLabel: 'R750', suvAmount: 750 },
    image: '/img/bmw-m340i-interior-cape-town.webp',
    alt: 'Steering wheel, console and leather seat inside a BMW M340i',
    line: 'A complete clean with a spray wax finish, for biweekly or monthly bookings.',
    includes: ['Everything in the Essential Wash', 'Spray wax for extra gloss', 'Engine bay clean', 'Stains on seats and carpets spot cleaned', 'Leather seats conditioned'],
  },
  {
    id: 'executive-detail',
    tab: 'Executive',
    name: 'Executive Detail',
    price: 'R1500',
    priceLabel: 'R1500',
    amount: 1500,
    image: '/img/bmw-x6m-matte-black-front.webp',
    alt: 'Matte black BMW X6 M under a carport, front view of its grille and headlight',
    line: 'Clay bar and hand polish for the paint, with headlight restoration. By appointment only.',
    byAppointment: true,
    includes: ['Everything in the Signature Valet', 'Clay bar treatment, so the paint feels smooth', 'Hand polish for shine (not paint correction)', 'Headlight restoration'],
  },
]

// Verbatim from the Google listing, read 1 Nov 2026.
export const reviews = [
  { text: 'Absolutely amazing service! My car looks spotless, inside and out. The team was friendly, professional and paid great attention to detail. You can really see the effort they put into making sure everything is done properly. Definitely worth the visit, and I’ll be coming back again. Highly recommend!', name: 'Caitlin D.' },
  { text: 'Amazing service - very happy with my car.', name: 'Raniya H.' },
  { text: 'Amazing work. Effective and exactly what I was looking for', name: 'Haadi M.' },
  { text: 'The Car Bath is next-level. My car looked brand new—inside and out. Super friendly staff, fast service, and flawless results. They don’t miss a spot. Won’t go anywhere else!', name: 'Liam Z.' },
  { text: 'Very good service would definitely come here again they did a very good job and I’ve never seen my car this clean before', name: 'Naledi A.' },
  { text: 'I absolutely recommend you to leverage off their services. They use quality products and their prices are competitive. What makes them unique is the quality of their products, their speedy services and mostly the attention to detail!', name: 'Nadia G.' },
  { text: 'Best ever, my car literally looked brand new!!!', name: 'Siddiq C.' },
  { text: 'Amazing service with an amazing crew. The work ethic is admirable.', name: 'Trey S.' },
  { text: 'Great value for money! Cheap price but great quality service.', name: 'Gerard U.' },
  { text: 'Amazing service !!! Highly recommend.', name: 'Zubair M.' },
  { text: 'Amazing service Highly recommend', name: 'Tara A.' },
  { text: 'On time with the wash best experience', name: 'Dayaan I.' },
  { text: 'top tier service', name: 'Nurjehan D.' },
  { text: 'Great service. Quick and easy', name: 'Mohamed K.' },
  { text: 'Professional and effective', name: 'Taulgah R.' },
]

export const care = [
  { title: 'The right products', text: 'pH-balanced soaps and waxes that protect your paint and won’t cause damage or fading.' },
  { title: 'Trained hands', text: 'Proper washing technique, soft microfibre cloths and gentle methods that prevent scratches.' },
  { title: 'Your keys stay safe', text: 'We never leave your vehicle unattended, and it comes back exactly as we found it.' },
  { title: 'A check before handover', text: 'Every wash ends with an inspection against our checklist.' },
  { title: 'Covered', text: 'We carry public liability insurance and take every precaution with your finish, wheels and interior.' },
]

/** A service's inclusions as one readable sentence. Semicolons, because some items hold commas. */
export const includesSentence = (service) =>
  service.includes.map((item, i) => (i === 0 || item.startsWith('Essential') ? item : item.charAt(0).toLowerCase() + item.slice(1))).join('; ')

/** A service's prices for one place: the `home` prices when we come to the client, else the bay prices. */
const pricesAt = (service, place) => (place === 'home' && service.home ? service.home : service)

/** The price of a service for a size of vehicle ('car' or 'suv') at a place ('home' or 'bay'). */
export const priceFor = (service, size, place) => {
  const p = pricesAt(service, place)
  return size === 'suv' && p.suvLabel ? p.suvLabel : p.priceLabel
}

/** The short price for a card or a heading: the lowest price, 'From R160', or 'R1500' when there is only one. */
export const fromLabel = (service) => (service.suvLabel ? `From ${service.priceLabel}` : service.priceLabel)

/** The line under a price: what an SUV or bakkie pays at that place, or that one price covers every car. */
export const sizeNote = (service, place) => {
  const p = pricesAt(service, place)
  return p.suvLabel ? `SUVs and bakkies ${p.suvLabel}` : 'Any car'
}

/** A price in running text for one place: 'R180 (SUVs and bakkies R220)', or 'R1500' alone. */
export const priceInText = (service, place) => {
  const p = pricesAt(service, place)
  return p.suvLabel ? `${p.priceLabel} (SUVs and bakkies ${p.suvLabel})` : p.priceLabel
}
