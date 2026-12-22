import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { COMPANY_COMMUNICATIONS, mailto } from './companyCommunications.js'

test('public routing uses one canonical role-address registry', () => {
  assert.equal(Object.keys(COMPANY_COMMUNICATIONS).length, 10)
  assert.equal(COMPANY_COMMUNICATIONS.PUBLIC_GENERAL.email, 'info@rudrayam.com')
  assert.equal(COMPANY_COMMUNICATIONS.SALES.email, 'sales@rudrayam.com')
  assert.equal(COMPANY_COMMUNICATIONS.SUPPORT.email, 'support@rudrayam.com')
  assert.equal(COMPANY_COMMUNICATIONS.SECURITY.email, 'security@rudrayam.com')
  assert.equal(COMPANY_COMMUNICATIONS.PRIVACY.email, 'privacy@rudrayam.com')
  assert.equal(COMPANY_COMMUNICATIONS.LEGAL.email, 'legal@rudrayam.com')
  assert.equal(COMPANY_COMMUNICATIONS.CAREERS.email, 'careers@rudrayam.com')
  assert.equal(COMPANY_COMMUNICATIONS.PARTNERS.email, 'partners@rudrayam.com')
  assert.equal(COMPANY_COMMUNICATIONS.INTERNAL_ADMIN.publicVisibility, false)
  assert.equal(mailto(COMPANY_COMMUNICATIONS.SALES), 'mailto:sales@rudrayam.com')
})

test('public landing preserves canonical inbound first and role-based alternate routes', () => {
  const contact = readFileSync('src/components/Contact.jsx', 'utf8')
  const hero = readFileSync('src/components/Hero.jsx', 'utf8')
  const footer = readFileSync('src/components/Footer.jsx', 'utf8')
  assert.match(contact, /submitInboundInquiry/)
  assert.match(contact, /Submit for human review/)
  assert.match(hero, /Book a Manufacturing Discovery[\s\S]*Request Enterprise Demo[\s\S]*Explore Industry Solutions/)
  assert.match(footer, /COMPANY_COMMUNICATIONS\.PUBLIC_GENERAL/)
  assert.doesNotMatch(`${contact}\n${hero}\n${footer}`, /COMPANY_COMMUNICATIONS\.INTERNAL_ADMIN/)
})
