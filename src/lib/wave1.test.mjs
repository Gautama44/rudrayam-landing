import { test } from 'node:test'
import assert from 'node:assert/strict'
import { WAVE1_COUNTRIES, WAVE1_MARKET_CELLS, WAVE1_VERTICALS } from './marketRegistry.js'
import { trackAnalyticsEvent } from './analytics.js'
test('international Wave 1 is exactly 14 countries and 210 unique cells without India', () => {
  assert.equal(WAVE1_COUNTRIES.length, 14)
  assert.equal(WAVE1_VERTICALS.length, 15)
  assert.equal(WAVE1_MARKET_CELLS.length, 210)
  assert.equal(new Set(WAVE1_MARKET_CELLS.map(cell => cell.id)).size, 210)
  assert.ok(WAVE1_COUNTRIES.every(country => country.code !== 'IN'))
  assert.ok(WAVE1_MARKET_CELLS.every(cell => cell.country.code !== 'IN'))
})
test('conversion instrumentation uses the existing analytics sink', () => {
  const calls = []; const sink = { gtag: (...args) => calls.push(args) }
  for (const event of ['cta_click', 'industry_selected', 'country_selected', 'demo_intent', 'discovery_intent', 'inbound_submitted', 'form_validation_failure']) assert.equal(trackAnalyticsEvent(event, { surface: 'fixture' }, sink), true)
  assert.equal(calls.length, 7)
  assert.equal(trackAnalyticsEvent('unknown_event', {}, sink), false)
})
