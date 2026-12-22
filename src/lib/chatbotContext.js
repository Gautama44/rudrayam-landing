import { PRICING_VERSION, resolveMarketRoute } from './marketRegistry.js'

const cleanPathname = (pathname) => {
  const value = String(pathname || '/').trim()
  return value.startsWith('/') ? value.slice(0, 512) || '/' : `/${value.slice(0, 511)}`
}

export function buildChatbotRouteContext({ pathname = '/', locale = 'en' } = {}) {
  const safePathname = cleanPathname(pathname)
  const route = resolveMarketRoute(safePathname)
  return {
    pathname: safePathname,
    marketCellId: route.kind === 'MARKET_CELL' ? route.marketCellId : null,
    pricingVersion: route.pricingVersion || PRICING_VERSION,
    locale: String(locale || 'en').slice(0, 24),
  }
}

export function chatbotContextAnalyticsParams(context = {}) {
  return {
    pathname: context.pathname || '/',
    market_cell_id: context.marketCellId || null,
    pricing_version: context.pricingVersion || PRICING_VERSION,
    locale: context.locale || 'en',
  }
}
