import assert from 'node:assert/strict'
import test from 'node:test'
import { COUNTRIES, MARKET_CELLS, PRICING_VERSION, VERTICALS, publicEstimateRequest, resolveMarketRoute } from './marketRegistry.js'

test('exposes exactly 15 verticals, 15 countries and 225 reusable market cells', () => {
  assert.equal(VERTICALS.length, 15); assert.equal(COUNTRIES.length, 15); assert.equal(MARKET_CELLS.length, 225)
  assert.equal(new Set(MARKET_CELLS.map((cell) => cell.id)).size, 225)
})
test('resolves vertical, country and market-cell routes deterministically', () => {
  assert.equal(resolveMarketRoute('/industries/packaging').kind, 'VERTICAL')
  assert.equal(resolveMarketRoute('/countries/germany').kind, 'COUNTRY')
  assert.deepEqual(resolveMarketRoute('/solutions/india/packaging'), resolveMarketRoute('/solutions/india/packaging'))
  assert.equal(resolveMarketRoute('/solutions/unknown/packaging').kind, 'NOT_FOUND')
})
test('returns public-safe estimate request metadata without confidential pricing', () => {
  const value = publicEstimateRequest({ countrySlug: 'india', verticalSlug: 'packaging', plantCount: 2, modules: ['quality'] })
  assert.equal(value.pricingVersion, PRICING_VERSION); assert.equal(value.confidentialFieldsExposed, false)
  assert.equal('floorPrice' in value, false); assert.equal('approvalLevel' in value, false); assert.equal('margin' in value, false)
})
