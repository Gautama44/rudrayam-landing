import { writeFileSync } from 'node:fs'
import { WAVE1_COUNTRIES, VERTICALS } from '../src/lib/marketRegistry.js'

const base = 'https://rudrayam.com'
const routes = ['/', '/about', '/manufacturing-os', '/security', '/contact', '/privacy', '/terms', '/data-deletion', ...VERTICALS.map((item) => `/industries/${item.slug}`), ...WAVE1_COUNTRIES.map((item) => `/countries/${item.slug}`)]
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${base}${route}</loc></url>`).join('\n')}\n</urlset>\n`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`Generated ${routes.length} canonical landing routes.`)
