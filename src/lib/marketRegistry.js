export const PRICING_VERSION = 'RUDRAYAMX_B10_PRICING_V1'

export const VERTICALS = [
  ['fmcg', 'FMCG', 'FMCG'], ['packaging', 'Packaging', 'PACKAGING'], ['automotive', 'Automotive', 'AUTOMOTIVE'],
  ['pharma', 'Pharma', 'PHARMA'], ['medical', 'Medical', 'MEDICAL'], ['food', 'Food', 'FOOD'],
  ['chemical', 'Chemical', 'CHEMICAL'], ['steel-metal', 'Steel/Metal', 'STEEL_METAL'], ['textile', 'Textile', 'TEXTILE'],
  ['electronics', 'Electronics', 'ELECTRONICS'], ['plastic', 'Plastic', 'PLASTIC'], ['paper', 'Paper', 'PAPER'],
  ['rubber', 'Rubber', 'RUBBER'], ['semiconductor', 'Semiconductor', 'SEMICONDUCTOR'], ['aerospace', 'Aerospace', 'AEROSPACE'],
].map(([slug, name, id]) => ({ slug, name, id }))

export const COUNTRIES = [
  ['india', 'India', 'IN'], ['united-states', 'United States', 'US'],
  ['united-kingdom', 'United Kingdom', 'GB'], ['germany', 'Germany', 'DE'],
  ['france', 'France', 'FR'], ['netherlands', 'Netherlands', 'NL'],
  ['uae', 'UAE', 'AE'], ['saudi-arabia', 'Saudi Arabia', 'SA'],
  ['singapore', 'Singapore', 'SG'], ['australia', 'Australia', 'AU'],
  ['canada', 'Canada', 'CA'], ['japan', 'Japan', 'JP'],
  ['south-korea', 'South Korea', 'KR'], ['indonesia', 'Indonesia', 'ID'],
  ['brazil', 'Brazil', 'BR'],
].map(([slug, name, code]) => ({ slug, name, code }))

const byVertical = new Map(VERTICALS.map((value) => [value.slug, value]))
const byCountry = new Map(COUNTRIES.map((value) => [value.slug, value]))

export const MARKET_CELLS = COUNTRIES.flatMap((country) =>
  VERTICALS.map((vertical) => ({
    id: `${country.code}:${vertical.id}`,
    country,
    vertical,
    pricingVersion: PRICING_VERSION,
  })),
)

export function resolveMarketRoute(pathname) {
  const parts = String(pathname || '/').split('/').filter(Boolean)
  if (parts[0] === 'industries' && parts.length === 2) {
    const vertical = byVertical.get(parts[1])
    return vertical ? { kind: 'VERTICAL', vertical } : { kind: 'NOT_FOUND' }
  }
  if (parts[0] === 'countries' && parts.length === 2) {
    const country = byCountry.get(parts[1])
    return country ? { kind: 'COUNTRY', country } : { kind: 'NOT_FOUND' }
  }
  if (parts[0] === 'solutions' && parts.length === 3) {
    const country = byCountry.get(parts[1])
    const vertical = byVertical.get(parts[2])
    return country && vertical
      ? { kind: 'MARKET_CELL', country, vertical, marketCellId: `${country.code}:${vertical.id}`, pricingVersion: PRICING_VERSION }
      : { kind: 'NOT_FOUND' }
  }
  return parts.length === 0 ? { kind: 'HOME' } : { kind: 'STATIC', pathname: `/${parts.join('/')}` }
}

export function publicEstimateRequest(input) {
  const country = byCountry.get(input.countrySlug)
  const vertical = byVertical.get(input.verticalSlug)
  const plantCount = Math.max(1, Math.min(1000, Number(input.plantCount) || 1))
  if (!country || !vertical) return { ok: false, code: 'UNKNOWN_MARKET_CELL' }
  return {
    ok: true,
    marketCellId: `${country.code}:${vertical.id}`,
    pricingVersion: PRICING_VERSION,
    plantCount,
    modules: [...new Set(input.modules || [])].sort(),
    integrationScope: input.integrationScope || 'DISCOVERY_REQUIRED',
    implementationScope: input.implementationScope || 'DISCOVERY_REQUIRED',
    publicPriceDisclosure: 'ESTIMATE_AFTER_SCOPED_DISCOVERY',
    confidentialFieldsExposed: false,
  }
}

// International acquisition scope is separate from the broader product catalog.
export const WAVE1_COUNTRY_CODES = Object.freeze(['US', 'GB', 'DE', 'FR', 'NL', 'AE', 'SA', 'SG', 'AU', 'CA', 'JP', 'KR', 'ID', 'BR'])
export const WAVE1_COUNTRIES = Object.freeze(WAVE1_COUNTRY_CODES.map(code => COUNTRIES.find(country => country.code === code)))
export const WAVE1_VERTICALS = Object.freeze(['FMCG', 'PACKAGING', 'AUTOMOTIVE', 'PHARMA', 'MEDICAL', 'FOOD', 'CHEMICAL', 'STEEL_METAL', 'TEXTILE', 'ELECTRONICS', 'PLASTIC', 'PAPER', 'RUBBER', 'SEMICONDUCTOR', 'AEROSPACE'].map(id => VERTICALS.find(vertical => vertical.id === id)))
export const WAVE1_MARKET_CELLS = Object.freeze(WAVE1_COUNTRIES.flatMap(country => WAVE1_VERTICALS.map(vertical => ({ id: `${country.code}:${vertical.id}`, country, vertical }))))
