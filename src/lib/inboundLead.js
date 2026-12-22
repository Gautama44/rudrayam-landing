const PRODUCT_CODES = new Set(['PACKAGING_MES', 'PRODUCTION_PLANNING', 'INVENTORY_WAREHOUSE', 'QUALITY_CONTROL', 'TRACEABILITY_GENEALOGY', 'MACHINE_OEE_MONITORING', 'MAINTENANCE', 'ERP_INTEGRATION', 'COMPANY_OFFICE'])
const INTENTS = new Set(['CONTACT_SALES', 'REQUEST_DEMO', 'PACKAGING_MES_INQUIRY', 'MANUFACTURING_INQUIRY'])
const COMPANY_SIZE_BANDS = new Set(['MICRO', 'SMALL', 'MEDIUM', 'LARGE', 'ENTERPRISE', 'UNKNOWN_REVIEW_REQUIRED'])
const COUNTRY_CODES = new Set(['IN', 'US', 'GB', 'DE', 'FR', 'NL', 'AE', 'SA', 'SG', 'AU', 'CA', 'JP', 'KR', 'ID', 'BR'])
const VERTICAL_CODES = new Set(['FMCG', 'PACKAGING', 'AUTOMOTIVE', 'PHARMA', 'MEDICAL', 'FOOD', 'CHEMICAL', 'STEEL_METAL', 'TEXTILE', 'ELECTRONICS', 'PLASTIC', 'PAPER', 'RUBBER', 'SEMICONDUCTOR', 'AEROSPACE'])

export const INBOUND_API_ENABLED = true
export const INBOUND_API_URL = 'https://asia-south1-qrproducationapp-d91d7.cloudfunctions.net/postRequestDemoInboundInquiryHttp'

function stableHash(value) {
  let hash = 2166136261
  for (const character of value) {
    hash ^= character.codePointAt(0)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

function text(value, maxLength) {
  return String(value ?? '').normalize('NFKC').trim().replace(/\s+/g, ' ').slice(0, maxLength)
}

function booleanValue(value) {
  return value === true || value === 'true' || value === 'on'
}

function hasScriptLikeContent(value) {
  return /<\s*script|<\//i.test(value) || /javascript:|onerror\s*=|onload\s*=|BEGIN PRIVATE KEY|firebase-admin|service_account/i.test(value)
}

function normalizedProducts(value) {
  const values = Array.isArray(value) ? value : [value]
  return [...new Set(values.map((code) => text(code, 64).toUpperCase()).filter((code) => PRODUCT_CODES.has(code)))].sort().slice(0, 8)
}

function normalizedAttribution(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const allowed = new Set(['source', 'medium', 'campaign', 'content', 'keyword', 'landingPage', 'referrer', 'term'])
  return Object.fromEntries(Object.entries(value).filter(([key]) => allowed.has(key)).map(([key, raw]) => [key, text(raw, 256)]).filter(([, value]) => value && !hasScriptLikeContent(value)))
}

export function createInboundPreview(input, options = {}) {
  const companyName = text(input.companyName, 160)
  const firstName = text(input.firstName, 80)
  const lastName = text(input.lastName, 80)
  const businessEmail = text(input.businessEmail, 254).toLowerCase()
  const phone = text(String(input.businessPhone ?? '').replace(/[^0-9+()\-\s]/g, ''), 32) || null
  const countryCode = text(input.countryCode, 2).toUpperCase()
  const intent = text(input.intent, 64).toUpperCase()
  const industryCode = text(input.industryCode, 64).toUpperCase()
  const companySizeBand = text(input.companySizeBand, 32).toUpperCase() || 'UNKNOWN_REVIEW_REQUIRED'
  const role = text(input.role, 80)
  const plantCount = input.plantCount === undefined || input.plantCount === null || input.plantCount === '' ? 1 : Number(input.plantCount)
  const products = normalizedProducts(input.interestedProducts)
  const attribution = normalizedAttribution(input.attribution)
  const textFields = [companyName, firstName, lastName, role, businessEmail, phone || '', countryCode, industryCode, companySizeBand, text(input.currentSystems, 500), text(input.primaryChallenge, 500), text(input.implementationTimeline, 64) || 'DISCOVERY_REQUIRED', text(input.message, 1000), ...Object.values(attribution)]
  if (textFields.some(hasScriptLikeContent)) return {ok: false, code: 'PAYLOAD_REJECTED'}
  if (!INTENTS.has(intent) || companyName.length < 2 || firstName.length < 1 || lastName.length < 1 || role.length < 1 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail) || !/^[A-Z]{2}$/.test(countryCode) || !COUNTRY_CODES.has(countryCode) || !VERTICAL_CODES.has(industryCode) || !COMPANY_SIZE_BANDS.has(companySizeBand) || !Number.isInteger(plantCount) || plantCount < 1 || plantCount > 1000 || !booleanValue(input.privacyAcknowledged) || !booleanValue(input.consentToRespond)) return {ok: false, code: 'INVALID_OR_INCOMPLETE'}
  if (text(input.website, 512)) return {ok: false, code: 'SPAM_REJECTED'}
  const normalizedCompanyHash = stableHash(companyName.toLowerCase())
  const emailHash = stableHash(businessEmail)
  const duplicateKey = stableHash([intent, normalizedCompanyHash, emailHash, countryCode].join('|'))
  const suppliedIdempotencyKey = options.retryIdempotencyKey || options.idempotencyKey || input.idempotencyKey
  const idempotencyKey = text(suppliedIdempotencyKey, 128) || `landing_${stableHash(`${duplicateKey}|${input.requestedAtEpoch || 0}`)}`
  return {ok: true, code: 'LOCAL_PREVIEW_ONLY', inboundRequestId: `inbound_${stableHash(`${duplicateKey}|${input.requestedAtEpoch || 0}`)}`, duplicateKeyHash: duplicateKey, idempotencyKey, companyHash: normalizedCompanyHash, emailHash, phoneHash: phone ? stableHash(phone) : null, countryCode, industryCode, companySizeBand, interestedProducts: products, attributionHash: stableHash(JSON.stringify(attribution)), persistenceAuthorized: false, emailAuthorized: false, leadCreationAuthorized: false, outreachAuthorized: false}
}

export function buildInboundPayload(input, options = {}) {
  const preview = createInboundPreview(input, options)
  if (!preview.ok) return { ok: false, code: preview.code }
  return {
    ok: true,
    payload: {
      intent: input.intent,
      companyName: input.companyName,
      firstName: input.firstName,
      lastName: input.lastName,
      businessEmail: input.businessEmail,
      businessPhone: input.businessPhone,
      countryCode: input.countryCode,
      regionCode: input.regionCode,
      industryCode: input.industryCode,
      companySizeBand: input.companySizeBand,
      role: input.role,
      plantCount: Number(input.plantCount || 1),
      currentSystems: input.currentSystems || '',
      primaryChallenge: input.primaryChallenge || '',
      implementationTimeline: input.implementationTimeline || 'DISCOVERY_REQUIRED',
      marketCellId: input.marketCellId,
      pricingVersion: input.pricingVersion,
      interestedProducts: input.interestedProducts || [],
      message: input.message || '',
      privacyAcknowledged: Boolean(input.privacyAcknowledged),
      consentToRespond: Boolean(input.consentToRespond),
      marketingConsent: Boolean(input.marketingConsent),
      website: input.website || '',
      attribution: input.attribution || {},
      idempotencyKey: preview.idempotencyKey,
    },
  }
}

export async function submitInboundInquiry(input, fetchImpl = globalThis.fetch, options = {}) {
  const built = buildInboundPayload(input, options)
  if (!built.ok) return built
  if (!INBOUND_API_ENABLED) {
    return { ok: false, code: 'INBOUND_API_DISABLED' }
  }
  if (typeof fetchImpl !== 'function') {
    return { ok: false, code: 'FETCH_UNAVAILABLE' }
  }
  const response = await fetchImpl(INBOUND_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Correlation-Id': built.payload.idempotencyKey },
    body: JSON.stringify(built.payload),
  })
  const data = await response.json().catch(() => ({ ok: false, code: 'INVALID_SERVER_RESPONSE' }))
  if (!response.ok) {
    return { ok: false, code: data.code || 'SERVER_ERROR', status: response.status }
  }
  return data
}
