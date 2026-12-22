// RDX V8.6 commercial launch foundation. Pure policy/validation models only.
export const LC_FIRST_FIVE = Object.freeze({
  targetLockedClients: 5,
  policyState: 'LC_FIRST_FIVE_ACTIVE',
  countingRule: 'DISTINCT_REAL_CLIENT_LEGAL_ENTITY',
  transitionAfterFive: 'FOUNDER_PAYMENT_METHOD_CONFIGURATION_REQUIRED',
})

export const COMMERCIAL_LIFECYCLE = Object.freeze([
  'TARGET', 'CONTACTABLE', 'OUTREACH_READY', 'SENT_WITH_AUTHORITATIVE_RECEIPT',
  'REPLIED', 'MEETING', 'DEMO', 'PROPOSAL', 'COMMERCIAL_ACCEPTANCE',
  'SIGNED_CONTRACT', 'INVOICE', 'LC_INITIATED', 'COLLECTION_PENDING',
  'VERIFIED_PAYMENT', 'PROVISIONED', 'IMPLEMENTATION', 'UAT_ACCEPTED',
  'GO_LIVE', 'SUPPORT_HANDOVER',
])

export const DOCUMENT_STATES = Object.freeze(['DRAFT', 'INTERNAL_REVIEW_REQUIRED', 'LEGAL_REVIEW_REQUIRED', 'SECURITY_REVIEW_REQUIRED', 'COMMERCIAL_REVIEW_REQUIRED', 'APPROVED_FOR_SIGNATURE', 'SIGNATURE_REQUIRED', 'SIGNATURE_IN_PROGRESS', 'PARTIALLY_SIGNED', 'FULLY_SIGNED', 'SIGNATURE_VALIDATED', 'VALID_FOR_EXTERNAL_USE', 'REJECTED', 'SUPERSEDED', 'EXPIRED', 'REVOKED', 'SIGNATURE_INVALID', 'NOT_VALID'])
export const SIGNATURE_METHODS = Object.freeze(['NONE', 'WET_SIGNATURE_SCAN', 'ELECTRONIC_SIGNATURE', 'DSC', 'PROVIDER_DIGITAL_SIGNATURE'])
export const VALIDATION_STATES = Object.freeze(['NOT_EVALUATED', 'PENDING', 'VALID', 'INVALID', 'EXPIRED', 'REVOKED', 'UNTRUSTED_CERTIFICATE'])
export const PROOF_STATES = Object.freeze(['UPLOADED', 'REDACTION_REQUIRED', 'READY_FOR_SOURCE_REVIEW', 'SOURCE_VERIFIED', 'LEGAL_REVIEW_REQUIRED', 'SECURITY_REVIEW_REQUIRED', 'COMMERCIAL_REVIEW_REQUIRED', 'APPROVED_FOR_CANONICAL_TRUTH', 'REJECTED', 'SUPERSEDED', 'EXPIRED'])
export const PROVIDER_READINESS = Object.freeze(['DISCOVERED', 'ACCOUNT_REQUIRED', 'CONFIG_REQUIRED', 'CONTENT_READY', 'SOURCE_REVIEW_REQUIRED', 'LEGAL_REVIEW_REQUIRED', 'ACTIVATION_READY', 'ACTIVATED_WITH_EVIDENCE', 'BLOCKED'])

export const FOUNDER_PILOT_OFFER = Object.freeze({ offerName: 'Manufacturing Operations Visibility Pilot', duration: '4 weeks', standardPriceUSD: 12500, minimumAuthorizedPriceUSD: 10000, approvalToken: 'APPROVE_FOUNDER_PILOT_V1' })

export const TARGET_NAMES = Object.freeze(['Coveris', 'Romar Engineering', 'Cascades', 'Hotpack', 'ProAmpac', 'Falcon Pack', 'Faller Packaging', 'OPACKGROUP', 'Parkside Flexibles', 'ALPLA'])
export const TARGET_PIPELINE = Object.freeze(TARGET_NAMES.map((legalEntityName) => Object.freeze({ legalEntityName, officialWebsite: null, country: null, industry: null, manufacturingEvidence: [], sourceEvidence: [], contactability: 'UNKNOWN', contactEvidence: [], needHypothesis: null, personalizationEvidence: [], commercialFit: 'UNASSESSED', riskFlags: ['NO_REPOSITORY_EVIDENCE_LOCATED'], targetOwner: null, nextAction: 'SOURCE_REVIEW_REQUIRED', commercialStage: 'TARGET', proofState: 'READY_FOR_SOURCE_REVIEW' })))
export const PROVIDER_PIPELINE = Object.freeze(Array.from({ length: 26 }, (_, i) => Object.freeze({ providerId: `provider-${String(i + 1).padStart(2, '0')}`, readiness: 'DISCOVERED', evidence: [], activated: false })))

export function isVerifiedPayment(payment = {}) { return payment.method === 'LC' && payment.settlementEvidence?.authoritative === true && payment.financeVerification === 'PASSED' }
export function countDistinctVerifiedLcClients(clients = []) { return new Set(clients.filter(isVerifiedPayment).map(c => c.legalEntityId).filter(Boolean)).size }
export function canTransitionToNormalCollection(clients = []) { return countDistinctVerifiedLcClients(clients) >= LC_FIRST_FIVE.targetLockedClients && clients.every(c => !c.gatewayEnabled) }
export function canEnableGateway({ clients = [], founderConfigured = false, founderVerified = false } = {}) { return founderConfigured && founderVerified && canTransitionToNormalCollection(clients) }

export function canAdvanceLifecycle(current, next, evidence = {}) {
  const index = COMMERCIAL_LIFECYCLE.indexOf(current); const nextIndex = COMMERCIAL_LIFECYCLE.indexOf(next)
  if (index < 0 || nextIndex !== index + 1) return false
  if (next === 'SENT_WITH_AUTHORITATIVE_RECEIPT' && evidence.authoritativeReceipt !== true) return false
  if (next === 'VERIFIED_PAYMENT' && !isVerifiedPayment(evidence)) return false
  return true
}

export function canUseDocumentExternally(document = {}) {
  return Boolean(document.state === 'SIGNATURE_VALIDATED' && document.validationState === 'VALID' && document.authorityApproved === true && document.versionHash && document.immutableEvidenceRef)
}
export function canCreateSignatureEvent(event = {}) { return Boolean(event.documentId && event.versionHash && event.signerId && event.freshSigningEvent === true) && !Object.keys(event).some(k => /private.?key|pin|otp|secret|signatureBytes/i.test(k)) }
export function gmailSendReady(readiness = {}) { return readiness.senderIdentity === 'PROVEN' && readiness.sendScope === 'PROVEN' && readiness.receiptCapability === 'PROVEN' && readiness.recipientAuthority === 'PROVEN' && readiness.unsubscribeHandling === 'PROVEN' && readiness.messageApproval === 'PROVEN' && readiness.templateAuthority === 'PROVEN' && readiness.sendAuthorization === true && readiness.receiptCapture === 'PROVEN' }
export function providerCanActivate(provider = {}) { return provider.readiness === 'ACTIVATION_READY' && provider.evidence?.authoritative === true && provider.submissionAuthorized === true }

export const AUTHORITY_DEFAULTS = Object.freeze({ rawGsaBypass: false, tenantOperationalMutation: false, externalSideEffectAuthorized: false, productionDeploymentAuthorized: false, sendAuthorized: false, schedulerActivation: false, paidSpendAuthorized: false })
