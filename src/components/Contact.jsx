import React, { useState } from 'react'
import './Contact.css'
import { submitInboundInquiry, INBOUND_API_ENABLED } from '../lib/inboundLead'
import { COUNTRIES, PRICING_VERSION, VERTICALS } from '../lib/marketRegistry'
import { trackAnalyticsEvent } from '../lib/analytics'
import { COMPANY_COMMUNICATIONS, mailto } from '../lib/companyCommunications'

const Contact = () => {
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const submitPreview = async (event) => {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)
    const data = new FormData(event.currentTarget)
    const query = new URLSearchParams(window.location.search)
    const idempotencyKey = `rudrayam_landing_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
    const marketCellId = `${String(data.get('countryCode')).toUpperCase()}:${String(data.get('industryCode')).toUpperCase()}`
    const result = await submitInboundInquiry({
      intent: data.get('intent'), companyName: data.get('companyName'), businessEmail: data.get('businessEmail'),
      businessPhone: data.get('businessPhone'), countryCode: data.get('countryCode'), regionCode: data.get('regionCode'),
      industryCode: data.get('industryCode'), companySizeBand: data.get('companySizeBand'),
      interestedProducts: data.getAll('interestedProducts'), privacyAcknowledged: data.get('privacyAcknowledged') === 'on',
      consentToRespond: data.get('consentToRespond') === 'on', marketingConsent: data.get('marketingConsent') === 'on',
      firstName: data.get('firstName'), lastName: data.get('lastName'), role: data.get('role'), plantCount: data.get('plantCount'),
      currentSystems: data.get('currentSystems'), primaryChallenge: data.get('primaryChallenge'), implementationTimeline: data.get('implementationTimeline'),
      message: `${String(data.get('message') || '')}\nPreferred meeting mode: ${String(data.get('meetingMode') || 'Not specified')}`, website: data.get('website'), requestedAtEpoch: 0, idempotencyKey, pricingVersion: PRICING_VERSION,
      marketCellId,
      attribution: { source: query.get('utm_source') || 'RUDRAYAMX_LANDING', medium: query.get('utm_medium') || 'organic', campaign: query.get('utm_campaign'), content: query.get('utm_content'), term: query.get('utm_term'), landingPage: window.location.pathname, referrer: document.referrer || null },
    }).catch(() => ({ ok: false, code: 'NETWORK_OUTCOME_UNCONFIRMED' }))
    trackAnalyticsEvent(data.get('intent') === 'REQUEST_DEMO' ? 'demo_request' : 'contact_submit', { market_cell_id: marketCellId, pricing_version: PRICING_VERSION })
    if (result.ok) trackAnalyticsEvent('inbound_submitted', { surface: 'inbound' })
    else trackAnalyticsEvent('form_validation_failure', { surface: 'inbound', reason: result.code })
    setStatus(result)
    setSubmitting(false)
  }
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label">International manufacturing discovery</div>
          <h2>Discuss Your Manufacturing Digitalization Plan</h2>
          <p>Discuss your plant, request a demo or talk to a manufacturing specialist. Every inquiry follows the same governed human-review path.</p>
        </div>

        <div className="contact-content">
          <form className="contact-form-wrapper inbound-form" onSubmit={submitPreview} onInvalid={() => trackAnalyticsEvent('form_validation_failure', { surface: 'inbound' })} onChange={(event) => { if (event.target.name === 'countryCode') trackAnalyticsEvent('country_selected', { country_code: event.target.value }); if (event.target.name === 'industryCode') trackAnalyticsEvent('industry_selected', { industry_code: event.target.value }) }}>
            <h3>Contact Sales / Request Demo</h3>
            <p className="contact-note">Requests are received for human review. This does not create an account, Client, Tenant, invoice, payment or outreach subscription.</p>
            <div className="inbound-grid">
              <label>Inquiry type<select name="intent" defaultValue={new URLSearchParams(window.location.search).get("intent") === "demo" ? "REQUEST_DEMO" : "CONTACT_SALES"}><option value="CONTACT_SALES">Book a Discovery / Enterprise Inquiry</option><option value="REQUEST_DEMO">Request a Demo</option><option value="PACKAGING_MES_INQUIRY">Packaging MES inquiry</option><option value="MANUFACTURING_INQUIRY">Discuss Your Plant / Talk to Manufacturing Specialist</option></select></label>
              <label>First name<input name="firstName" required maxLength="80" /></label>
              <label>Last name<input name="lastName" required maxLength="80" /></label>
              <label>Company name<input name="companyName" required maxLength="160" /></label>
              <label>Preferred meeting mode<select name="meetingMode" defaultValue="Not specified"><option>Not specified</option><option>Online discussion</option><option>Phone discussion</option><option>Discuss an on-site visit</option></select></label>
              <label>Business email<input name="businessEmail" type="email" required /></label>
              <label>Business phone (optional)<input name="businessPhone" type="tel" /></label>
              <label>Country<select name="countryCode" defaultValue="" required><option value="" disabled>Select your country</option>{COUNTRIES.map((country) => <option key={country.code} value={country.code}>{country.name}</option>)}</select></label>
              <label>State / region<input name="regionCode" maxLength="64" /></label>
              <label>Vertical<select name="industryCode" defaultValue="PACKAGING">{VERTICALS.map((vertical) => <option key={vertical.slug} value={vertical.id}>{vertical.name}</option>)}</select></label>
              <label>Role<select name="role" defaultValue="PLANT_HEAD"><option>Founder/CEO</option><option value="PLANT_HEAD">Plant Head</option><option>Operations Head</option><option>Production Manager</option><option>Quality Head</option><option>Maintenance Head</option><option>CIO/CTO</option><option>Procurement</option></select></label>
              <label>Plant count<input name="plantCount" type="number" min="1" max="1000" defaultValue="1" required /></label>
              <label>Company size<select name="companySizeBand" defaultValue="UNKNOWN_REVIEW_REQUIRED"><option value="MICRO">Micro</option><option value="SMALL">Small</option><option value="MEDIUM">Medium</option><option value="LARGE">Large</option><option value="ENTERPRISE">Enterprise</option><option value="UNKNOWN_REVIEW_REQUIRED">Prefer not to say</option></select></label>
              <label>Implementation timeline<select name="implementationTimeline" defaultValue="DISCOVERY_REQUIRED"><option value="DISCOVERY_REQUIRED">Discovery required</option><option value="0_3_MONTHS">0–3 months</option><option value="3_6_MONTHS">3–6 months</option><option value="6_12_MONTHS">6–12 months</option><option value="12_PLUS_MONTHS">12+ months</option></select></label>
            </div>
            <label>Current systems<textarea name="currentSystems" maxLength="500" placeholder="ERP, MES, spreadsheets, or other current systems" /></label>
            <label>Primary challenge<textarea name="primaryChallenge" maxLength="500" placeholder="Describe the operational challenge to review" /></label>
            <label>Request context<textarea name="message" maxLength="1000" placeholder="Tell us what you want to review with RudrayamX." /></label>
            <fieldset><legend>Interested modules</legend><label><input type="checkbox" name="interestedProducts" value="PACKAGING_MES" /> Production execution</label><label><input type="checkbox" name="interestedProducts" value="PRODUCTION_PLANNING" /> Planning</label><label><input type="checkbox" name="interestedProducts" value="INVENTORY_WAREHOUSE" /> Inventory</label><label><input type="checkbox" name="interestedProducts" value="QUALITY_CONTROL" /> Quality</label><label><input type="checkbox" name="interestedProducts" value="TRACEABILITY_GENEALOGY" /> Traceability</label><label><input type="checkbox" name="interestedProducts" value="MAINTENANCE" /> Maintenance</label><label><input type="checkbox" name="interestedProducts" value="ERP_INTEGRATION" /> Configured integration discovery</label></fieldset>
            <input className="inbound-honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <label className="inbound-check"><input type="checkbox" name="privacyAcknowledged" required /> I acknowledge the <a href="/privacy">privacy notice</a>.</label>
            <label className="inbound-check"><input type="checkbox" name="consentToRespond" required /> I consent to RudrayamX responding to this inquiry.</label>
            <label className="inbound-check"><input type="checkbox" name="marketingConsent" /> I separately agree to receive future marketing updates. This is optional.</label>
            <button className="btn btn-primary btn-lg" type="submit" disabled={!INBOUND_API_ENABLED || submitting}>{submitting ? 'Submitting for review…' : 'Submit for human review'}</button>
            {status && <p role="status" className="inbound-status">{status.ok ? 'Request received for review. No account, Client, Tenant, payment or automatic outreach was created.' : status.code === 'NETWORK_OUTCOME_UNCONFIRMED' ? 'We could not confirm the submission outcome. Please contact us before submitting again.' : status.code === 'PAYLOAD_REJECTED' ? 'Please remove unsupported content and try again.' : status.code === 'SPAM_REJECTED' ? 'The request could not be accepted.' : status.status === 429 ? 'Too many attempts. Please wait before trying again.' : status.code === 'CLIENT_SCOPE_REJECTED' ? 'This request could not be processed.' : 'Please review the required fields. Submission was not confirmed.'}</p>}
            {!INBOUND_API_ENABLED && <p className="contact-note">Submission, persistence, Lead creation, CAPTCHA verification, analytics and outreach are disabled.</p>}
          </form>

          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <path d="m22 6-10 7L2 6"/>
                </svg>
              </div>
              <h4>Email</h4>
              <p>Use the reviewed Contact Sales / Request Demo form for inbound inquiries.</p>
              <p><a href={mailto(COMPANY_COMMUNICATIONS.SALES, 'Manufacturing OS enquiry')}>{COMPANY_COMMUNICATIONS.SALES.email}</a></p>
              <p>General: <a href={mailto(COMPANY_COMMUNICATIONS.PUBLIC_GENERAL)}>{COMPANY_COMMUNICATIONS.PUBLIC_GENERAL.email}</a></p>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <h4>Delivery approach</h4>
              <p>Discovery, assessment, implementation, training and managed support</p>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h4>Legal company</h4>
              <p>RUDRAYAMX PRIVATE LIMITED</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
