import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { INDUSTRIES } from '../src/lib/industryContent.js'
import { COUNTRIES } from '../src/lib/marketRegistry.js'
import { ENTERPRISE_ROUTES } from '../src/lib/enterpriseContent.js'
const base = new URL('../dist/', import.meta.url)
const html = readFileSync(new URL('index.html', base), 'utf8')
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const pages = [
  ...INDUSTRIES.map(industry => ({ ...industry, path: `industries/${industry.slug}` })),
  ...COUNTRIES.map(country => ({ path: `countries/${country.slug}`, seoTitle: `Manufacturing Discovery for ${country.name} | RUDRAYAMX`, seoDescription: `Explore Packaging, FMCG, Food, Pharma and Automotive manufacturing workflows with your ${country.name} team. Scope, deployment and validation start with discovery.` })),
  ...Object.entries(ENTERPRISE_ROUTES).map(([path, content]) => ({ path: path.slice(1), seoTitle: `${content.title} | RUDRAYAMX`, seoDescription: content.summary })),
]
for (const i of pages) {
  const url = `https://rudrayam.com/${i.path}`
  let page = html.replace(/<title>.*?<\/title>/s, `<title>${escape(i.seoTitle)}</title>`)
  for (const key of ['title', 'og:title', 'twitter:title']) page = page.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`), `$1${escape(i.seoTitle)}`)
  for (const key of ['description', 'og:description', 'twitter:description']) page = page.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`), `$1${escape(i.seoDescription)}`)
  page = page.replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`).replace(/(<link rel="alternate" hreflang="en" href=")[^"]*/, `$1${url}`)
  for (const key of ['og:url', 'twitter:url']) page = page.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`), `$1${url}`)
  const dir = new URL(`${i.path}/`, base)
  mkdirSync(dir, { recursive: true })
  writeFileSync(new URL('index.html', dir), page)
}
console.log(`Generated ${pages.length} industry, country and enterprise HTML entries with canonical metadata; UI remains client-rendered.`)
