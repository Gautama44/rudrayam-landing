export const GA4_MEASUREMENT_ID = 'G-M67TG3ERN7'
import { chatbotContextAnalyticsParams } from './chatbotContext.js'

export const ANALYTICS_EVENTS = new Set(['landing_view', 'vertical_view', 'country_view', 'market_cell_view', 'pricing_interest', 'demo_request', 'contact_submit', 'qualified_lead', 'meeting_request', 'cta_click', 'industry_selected', 'country_selected', 'demo_intent', 'discovery_intent', 'inbound_submitted', 'form_validation_failure', 'chatbot_message', 'chatbot_discovery_started', 'chatbot_draft_updated', 'chatbot_cleared', 'chatbot_copy', 'chatbot_gyan_handoff_started', 'chatbot_gyan_handoff_succeeded', 'chatbot_gyan_handoff_failed'])

export function initAnalytics(documentRef = document, windowRef = window) {
  windowRef.dataLayer = windowRef.dataLayer || []
  windowRef.gtag = windowRef.gtag || function gtag(){ windowRef.dataLayer.push(arguments) }
  windowRef.gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  if (!documentRef.querySelector(`script[data-rudrayam-ga4="${GA4_MEASUREMENT_ID}"]`)) {
    const script = documentRef.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`
    script.dataset.rudrayamGa4 = GA4_MEASUREMENT_ID
    documentRef.head.appendChild(script)
  }
  windowRef.gtag('js', new Date())
  windowRef.gtag('config', GA4_MEASUREMENT_ID, { send_page_view: false, allow_google_signals: false })
}

export function trackAnalyticsEvent(name, params = {}, windowRef = window) {
  if (!ANALYTICS_EVENTS.has(name) || typeof windowRef.gtag !== 'function') return false
  windowRef.gtag('event', name, params)
  return true
}

export function trackChatbotAnalyticsEvent(name, routeContext, params = {}, windowRef = window) {
  return trackAnalyticsEvent(name, { ...chatbotContextAnalyticsParams(routeContext), ...params }, windowRef)
}
