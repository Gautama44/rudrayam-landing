import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { INDUSTRIES } from './industryContent.js'
import { INBOUND_API_URL } from './inboundLead.js'
test('exactly 15 distinct canonical industries and routes', () => { assert.equal(INDUSTRIES.length, 15); assert.equal(new Set(INDUSTRIES.map(i => i.slug)).size, 15); for (const i of INDUSTRIES) {assert.equal(i.workflows.length, 3); assert.ok(i.seoTitle); assert.ok(i.discoveryQuestions.length)} })
test('industry text contains no fabricated adoption or guarantees', () => { assert.doesNotMatch(JSON.stringify(INDUSTRIES), /trusted by|guaranteed|customers in|certified|[0-9]+%/i) })
test('inbound reuses canonical endpoint and links real privacy route', () => { assert.equal(INBOUND_API_URL, 'https://asia-south1-qrproducationapp-d91d7.cloudfunctions.net/postRequestDemoInboundInquiryHttp'); assert.match(readFileSync(new URL('../components/Contact.jsx', import.meta.url), 'utf8'), /href="\/privacy"/) })
test('home does not render duplicate primary headings from route and hero', () => { assert.match(readFileSync(new URL('../App.jsx', import.meta.url), 'utf8'), /route.kind === 'HOME' \? <Hero \/> : <MarketRoute/) })
