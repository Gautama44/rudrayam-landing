import assert from 'node:assert/strict'
import test from 'node:test'
import { COMPANY_PROFILE, ENTERPRISE_ROUTES, PRIORITY_INDUSTRIES, REVIEW_WORKFLOW, getEnterpriseRoute } from './enterpriseContent.js'

test('enterprise profile stays factual and uses exactly five priority industries', () => {
  assert.deepEqual(PRIORITY_INDUSTRIES, ['Packaging', 'FMCG', 'Food', 'Pharma', 'Automotive'])
  assert.equal(COMPANY_PROFILE.legalName, 'RUDRAYAMX PRIVATE LIMITED')
  assert.doesNotMatch(JSON.stringify(COMPANY_PROFILE), /trusted by|guaranteed ROI|market leader|award-winning/i)
})

test('enterprise routes provide dedicated product, trust, company and contact content', () => {
  assert.deepEqual(Object.keys(ENTERPRISE_ROUTES).sort(), ['/about', '/contact', '/manufacturing-os', '/security'])
  assert.equal(getEnterpriseRoute('/security/').title, 'Security and operational governance')
  assert.match(getEnterpriseRoute('/contact').summary, /does not create a customer/)
})

test('review workflow requires genuine customer evidence and never auto-publishes', () => {
  assert.equal(REVIEW_WORKFLOW.neutralRequestRequired, true)
  assert.equal(REVIEW_WORKFLOW.incentivesAllowed, false)
  assert.equal(REVIEW_WORKFLOW.automaticPublicationAllowed, false)
  assert.deepEqual(REVIEW_WORKFLOW.states, ['REVIEW_ELIGIBLE', 'REVIEW_REQUEST_PREPARED', 'FOUNDER_APPROVED', 'CUSTOMER_SUBMITTED', 'PROVIDER_VERIFIED'])
})
