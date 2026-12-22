import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './i18n/config'
import App from './App.jsx'
import './index.css'
import './overrides.css'
import PrivacyPolicy from './PrivacyPolicy.jsx'
import TermsPolicy from './TermsPolicy.jsx'
import DataDeletionPolicy from './DataDeletionPolicy.jsx'
import { initAnalytics, trackAnalyticsEvent } from './lib/analytics.js'
import { resolveMarketRoute } from './lib/marketRegistry.js'

const route = resolveMarketRoute(window.location.pathname)
const Root = window.location.pathname === '/privacy' ? PrivacyPolicy : window.location.pathname === '/terms' ? TermsPolicy : window.location.pathname === '/data-deletion' ? DataDeletionPolicy : App
if (route.kind === 'MARKET_CELL') {
  const robots = document.querySelector('meta[name="robots"]') || document.head.appendChild(document.createElement('meta'))
  robots.name = 'robots'; robots.content = 'noindex,follow'
  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) canonical.href = `https://rudrayam.com/countries/${route.country.slug}`
}
initAnalytics()
const eventName = route.kind === 'VERTICAL' ? 'vertical_view' : route.kind === 'COUNTRY' ? 'country_view' : route.kind === 'MARKET_CELL' ? 'market_cell_view' : 'landing_view'
trackAnalyticsEvent(eventName, { market_cell_id: route.marketCellId, pricing_version: route.pricingVersion })

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Root route={route} />
    </BrowserRouter>
  </React.StrictMode>,
)
