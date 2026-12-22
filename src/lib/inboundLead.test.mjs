import assert from 'node:assert/strict'
import test from 'node:test'
import { buildInboundPayload, createInboundPreview, INBOUND_API_ENABLED, submitInboundInquiry } from './inboundLead.js'

const request = (changes = {}) => ({ intent: 'PACKAGING_MES_INQUIRY', firstName: 'Synthetic', lastName: 'Buyer', role: 'Operations Head', companyName: 'Synthetic Packaging Limited', businessEmail: 'sales@synthetic.invalid', businessPhone: '+91 00000 00000', countryCode: 'IN', industryCode: 'PACKAGING', companySizeBand: 'MEDIUM', plantCount: 1, interestedProducts: ['PACKAGING_MES'], privacyAcknowledged: true, consentToRespond: true, website: '', requestedAtEpoch: 0, attribution: { source: 'RUDRAYAMX_LANDING' }, ...changes })

test('creates deterministic local preview', () => assert.deepEqual(createInboundPreview(request()), createInboundPreview(request())))
test('uses a reusable deterministic retry idempotency key', () => {
  const first = createInboundPreview(request(), { idempotencyKey: 'retry-key-1' })
  const replay = createInboundPreview(request(), { idempotencyKey: 'retry-key-1' })
  assert.equal(first.ok, true)
  assert.equal(first.idempotencyKey, 'retry-key-1')
  assert.deepEqual(first, replay)
})
test('carries the retry key through the payload builder', () => assert.equal(buildInboundPayload(request(), { retryIdempotencyKey: 'retry-key-2' }).payload.idempotencyKey, 'retry-key-2'))
test('rejects values outside the server allowlists and required identity fields', () => {
  assert.equal(createInboundPreview(request({ intent: 'UNKNOWN' })).code, 'INVALID_OR_INCOMPLETE')
  assert.equal(createInboundPreview(request({ countryCode: 'ZZ' })).code, 'INVALID_OR_INCOMPLETE')
  assert.equal(createInboundPreview(request({ industryCode: 'UNKNOWN' })).code, 'INVALID_OR_INCOMPLETE')
  assert.equal(createInboundPreview(request({ companySizeBand: 'UNKNOWN' })).code, 'INVALID_OR_INCOMPLETE')
  assert.equal(createInboundPreview(request({ firstName: '' })).code, 'INVALID_OR_INCOMPLETE')
  assert.equal(createInboundPreview(request({ plantCount: 1001 })).code, 'INVALID_OR_INCOMPLETE')
})
test('keeps local preview mutation-free even when API is enabled', () => { const result = createInboundPreview(request()); assert.equal(INBOUND_API_ENABLED, true); assert.equal(result.persistenceAuthorized, false); assert.equal(result.emailAuthorized, false); assert.equal(result.leadCreationAuthorized, false); assert.equal(result.outreachAuthorized, false) })
test('does not expose raw contact values', () => { const result = JSON.stringify(createInboundPreview(request())); assert.equal(result.includes('sales@synthetic.invalid'), false); assert.equal(result.includes('00000'), false) })
test('rejects missing consent', () => assert.equal(createInboundPreview(request({ consentToRespond: false })).ok, false))
test('rejects honeypot input', () => assert.equal(createInboundPreview(request({ website: 'bot' })).code, 'SPAM_REJECTED'))
test('rejects script-like content with the server payload code', () => assert.equal(createInboundPreview(request({ message: '<script>alert(1)</script>' })).code, 'PAYLOAD_REJECTED'))
test('builds server payload without browser-controlled client scope', () => { const built = buildInboundPayload(request()); assert.equal(built.ok, true); assert.equal('clientId' in built.payload, false); assert.equal('tenantId' in built.payload, false); assert.equal(built.payload.marketingConsent, false) })
test('submits to backend and preserves review-required language', async () => {
  const result = await submitInboundInquiry(request(), async (_url, options) => {
    const body = JSON.parse(options.body)
    assert.equal(body.privacyAcknowledged, true)
    assert.equal(body.consentToRespond, true)
    assert.equal(body.marketingConsent, false)
    assert.equal('clientId' in body, false)
    return { ok: true, json: async () => ({ ok: true, code: 'INBOUND_REVIEW_REQUIRED', state: 'REVIEW_REQUIRED', message: 'Request received for review', leadCreationAuthorized: false, clientCreationAuthorized: false, tenantCreationAuthorized: false, outreachAuthorized: false }) }
  })
  assert.equal(result.state, 'REVIEW_REQUIRED')
  assert.equal(result.leadCreationAuthorized, false)
  assert.equal(result.clientCreationAuthorized, false)
  assert.equal(result.tenantCreationAuthorized, false)
  assert.equal(result.outreachAuthorized, false)
})
