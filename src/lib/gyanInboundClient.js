import { buildInboundPayload, INBOUND_API_URL } from './inboundLead.js'

let handoffInFlight = false

const newCorrelationId = () => {
  try {
    if (globalThis.crypto?.randomUUID) return `gyan_${globalThis.crypto.randomUUID()}`
  } catch {
    // Fall through to the non-sensitive browser fallback.
  }
  return `gyan_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`
}

export function createGyanCorrelationId() {
  return newCorrelationId()
}

export function isGyanHandoffInFlight() {
  return handoffInFlight
}

export async function submitGyanDiscoveryHandoff(input, fetchImpl = globalThis.fetch) {
  if (handoffInFlight) return { ok: false, code: 'DUPLICATE_SUBMISSION_IN_FLIGHT' }
  handoffInFlight = true
  const correlationId = input?.correlationId || newCorrelationId()
  try {
    const built = buildInboundPayload({
      ...input,
      intent: 'MANUFACTURING_INQUIRY',
      idempotencyKey: correlationId,
      attribution: { source: 'RUDRAYAMX_CHATBOT_GYAN_HANDOFF', ...(input?.attribution || {}) },
    })
    if (!built.ok) return { ok: false, code: 'CLIENT_VALIDATION_ERROR', detail: built.code, correlationId }
    if (typeof fetchImpl !== 'function') return { ok: false, code: 'NETWORK_UNAVAILABLE', correlationId }

    let response
    try {
      response = await fetchImpl(INBOUND_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Correlation-Id': correlationId },
        body: JSON.stringify(built.payload),
      })
    } catch {
      return { ok: false, code: 'NETWORK_ERROR', correlationId }
    }

    const data = await response.json().catch(() => ({}))
    if (response.status === 400) return { ok: false, code: 'SERVER_400_VALIDATION_ERROR', status: 400, detail: data.code || 'BAD_REQUEST', correlationId }
    if (!response.ok) return { ok: false, code: data.code || 'SERVER_ERROR', status: response.status, correlationId }
    if (!data || typeof data !== 'object') return { ok: false, code: 'INVALID_SERVER_RESPONSE', correlationId }
    return { ...data, ok: data.ok !== false, correlationId }
  } finally {
    handoffInFlight = false
  }
}
