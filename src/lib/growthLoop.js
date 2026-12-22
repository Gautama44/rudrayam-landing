import {COUNTRIES, PRICING_VERSION, VERTICALS} from './marketRegistry.js'

export const GROWTH_EVENTS = ['landing_view', 'vertical_view', 'country_view', 'market_cell_view', 'pricing_interest', 'demo_request', 'contact_submit', 'qualified_lead', 'meeting_request']

export function buildGrowthRouteInventory() {
  const industries = VERTICALS.map((item) => `/industries/${item.slug}`)
  const countries = COUNTRIES.map((item) => `/countries/${item.slug}`)
  const marketCells = COUNTRIES.flatMap((country) => VERTICALS.map((vertical) => `/solutions/${country.slug}/${vertical.slug}`))
  return {industries, countries, marketCells, pricingVersion: PRICING_VERSION}
}

export function createGrowthAttribution({campaignId, variantId, channel, landingPage}) {
  if (![campaignId, variantId, channel, landingPage].every(Boolean)) throw new Error('GROWTH_ATTRIBUTION_REQUIRED')
  const stable = Array.from(`${campaignId}:${variantId}`).reduce((value, char) => ((value * 31) + char.charCodeAt(0)) >>> 0, 2166136261).toString(16)
  return {utm_source: channel.toLowerCase(), utm_medium: 'governed_growth', utm_campaign: campaignId, utm_content: stable, landingPage, pricingVersion: PRICING_VERSION, won: false, paid: false, goLive: false}
}

export function classifySeoGrowthInput({searchConsoleRows = [], ga4Rows = [], indexedUrls = [], sitemapUrls = []}) {
  return {observed: {searchConsoleRows: searchConsoleRows.map((row) => ({...row, classification: 'OBSERVED'})), ga4Rows: ga4Rows.map((row) => ({...row, classification: 'OBSERVED'})), indexedUrls, sitemapUrls}, recommendations: {keywordClusters: searchConsoleRows.map((row) => ({seed: row.query, classification: 'AI_RECOMMENDATION'})), faqSchema: 'HUMAN_REVIEW_REQUIRED', internalLinks: 'AI_RECOMMENDATION'}, fabricatedMetrics: false, autoPublish: false, paidSpend: false}
}
