// Writes sitemap.xml, robots.txt and llms.txt into public/ before each build,
// from the same page list the site's head tags use, so they cannot drift apart.
import { writeFileSync } from 'node:fs'
import { pages, SITE } from '../src/data/seo.js'
import { contact, includesSentence, priceInText, rating, services } from '../src/data/site.js'

const today = new Date().toISOString().slice(0, 10)
const priority = { '/': '1.0', '/bookings': '0.9', '/auto-detailing': '0.9', '/mobile-car-wash-cape-town': '0.9', '/prices': '0.8', '/our-work': '0.8' }

const urls = Object.keys(pages).filter((p) => !pages[p].hidden).map((p) => `  <url>
    <loc>${SITE}${p === '/' ? '/' : p}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority[p] ?? '0.7'}</priority>
  </url>`)

writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`)

// Search and answer crawlers are welcome by name, so nobody has to guess the policy.
const bots = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckDuckBot']

writeFileSync('public/robots.txt', `User-agent: *
Allow: /

${bots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${SITE}/sitemap.xml
`)

const line = (p, label, note) => `- [${label}](${SITE}${p}): ${note}`

writeFileSync('public/llms.txt', `# The Car Bath

> Mobile car valet and detailing business in Cape Town, South Africa. Not a drive-through car wash: every car is cleaned by hand, inside and out, one at a time and by appointment. Comes to homes and offices, works on site at business parks and apartment blocks on a set day, and takes drop-offs by appointment at ${contact.address}. ${rating.score} stars from ${rating.count} Google reviews (December 2026). In business for 4+ years, with public liability insurance.

## Key facts

${services.map((s) => `- ${s.name}: ${priceInText(s)}${s.suvLabel ? '' : ' for any car'}${s.byAppointment ? ', by appointment only' : ''}. ${includesSentence(s)}.`).join('\n')}
- Headlight restoration: included in the Executive Detail; on its own, priced by quote.
- Paint correction: not offered.
- Ceramic coating: not offered.
- SUVs and bakkies cost more for a wash or a valet, as shown above. Prices are the same at your home or office, on site at your business park or block, or dropped at our bay. Prices for high-end cars may go up after we inspect the car, because of the extra care they need. We’ll tell you the new price before we start.
- Hours: ${contact.hours}. One car at a time. No walk-ins. Online bookings are confirmed instantly by email, with a reminder the evening before.
- Service area: 15km from Milnerton as standard; also Woodstock and Frere Estate. Further areas may carry a travel charge.
- Payment: cash, card or electronic transfer on completion.
- Contact: ${contact.phone} (phone and WhatsApp), ${contact.email}
- Book: ${SITE}/bookings

## Pages

${line('/auto-detailing', 'Car detailing', 'the three services and what each includes')}
${line('/mobile-car-wash-cape-town', 'Mobile car wash', 'how on-site washing works and where')}
${line('/headlight-restoration-cape-town', 'Headlight restoration', 'clearing cloudy lenses')}
${line('/business-parks', 'Business parks and apartment blocks', 'what hosting needs and how it works')}
${line('/prices', 'Prices', 'every price in one table')}
${line('/our-work', 'Our work', 'photos and video clips of cars we have valeted and detailed, from a Porsche 911 GT3 to a Toyota Fortuner')}
${line('/faq', 'FAQ', 'answers about prices, booking, cover and care')}
${line('/about', 'About', 'who we are and how to reach us')}
`)

console.log(`SEO files written for ${urls.length} pages`)
