import test from 'node:test'
import assert from 'node:assert/strict'
import { INBOUND_API_URL } from './inboundLead.js'
import { isGyanHandoffInFlight, submitGyanDiscoveryHandoff } from './gyanInboundClient.js'

const validInput = {
  firstName: 'Synthetic', lastName: 'Reviewer', companyName: 'Synthetic Manufacturing Limited', businessEmail: 'reviewer@example.invalid',
  countryCode: 'IN', industryCode: 'PACKAGING', companySizeBand: 'UNKNOWN_REVIEW_REQUIRED', role: 'Operations review', plantCount: 1,
  privacyAcknowledged: true, consentToRespond: true, message: 'Discovery draft for human review.', correlationId: 'gyan_test_fixed_001',
}

test('rejects an incomplete GYAN handoff before network access', async () => {
  let called = false
  const result = await submitGyanDiscoveryHandoff({ ...validInput, businessEmail: '' }, async () => { called = true })
  assert.equal(result.ok, false)
  assert.equal(result.code, 'CLIENT_VALIDATION_ERROR')
  assert.equal(called, false)
})

test('posts the structured handoff to the approved Functions endpoint with correlation header', async () => {
  let request
  const result = await submitGyanDiscoveryHandoff(validInput, async (url, options) => {
    request = { url, options }
    return { ok: true, status: 200, json: async () => ({ ok: true, code: 'REVIEW_REQUIRED' }) }
  })
  assert.equal(result.ok, true)
  assert.equal(request.url, INBOUND_API_URL)
  assert.equal(request.options.headers['X-Correlation-Id'], validInput.correlationId)
  assert.equal(JSON.parse(request.options.body).idempotencyKey, validInput.correlationId)
})

test('returns explicit server validation and network outcomes', async () => {
  const badRequest = await submitGyanDiscoveryHandoff(validInput, async () => ({ ok: false, status: 400, json: async () => ({ code: 'INVALID_OR_INCOMPLETE' }) }))
  assert.deepEqual({ ok: badRequest.ok, code: badRequest.code, status: badRequest.status }, { ok: false, code: 'SERVER_400_VALIDATION_ERROR', status: 400 })
  const networkFailure = await submitGyanDiscoveryHandoff(validInput, async () => { throw new Error('offline') })
  assert.equal(networkFailure.code, 'NETWORK_ERROR')
})

test('locks duplicate handoffs while the first request is in flight', async () => {
  let release
  const first = submitGyanDiscoveryHandoff(validInput, async () => new Promise((resolve) => { release = resolve }))
  assert.equal(isGyanHandoffInFlight(), true)
  const duplicate = await submitGyanDiscoveryHandoff(validInput, async () => ({ ok: true, status: 200, json: async () => ({ ok: true }) }))
  assert.equal(duplicate.code, 'DUPLICATE_SUBMISSION_IN_FLIGHT')
  release({ ok: true, status: 200, json: async () => ({ ok: true }) })
  await first
  assert.equal(isGyanHandoffInFlight(), false)
})
