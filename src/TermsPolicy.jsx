import React from 'react'
import './PrivacyPolicy.css'
import { COMPANY_COMMUNICATIONS, mailto } from './lib/companyCommunications'

export default function TermsPolicy() {
  return (
    <>
      <nav className="privacy-nav" aria-label="Terms page navigation">
        <a href="/" className="privacy-brand">RudrayamX</a>
        <a href="/">Back to website</a>
      </nav>

      <main className="privacy-page">
        <div className="container">
          <div className="privacy-header">
            <h1>Website Terms</h1>
            <p>Last updated: August 2026</p>
          </div>
          <div className="privacy-content">
            <div className="privacy-section">
              <h2>1. Company</h2>
              <p>This website is operated by RUDRAYAMX PRIVATE LIMITED for commercial information, consultation and demo-request purposes.</p>
            </div>
            <div className="privacy-section">
              <h2>2. Product Information</h2>
              <p>Website content describes platform capabilities and implementation approach. Availability, deployment scope, pricing, integrations and timelines require a separate reviewed proposal or agreement.</p>
            </div>
            <div className="privacy-section">
              <h2>3. No Automatic Commitment</h2>
              <p>Submitting an inquiry does not create a client account, a production deployment, a support obligation, a payment obligation or an outreach subscription. Inquiries are received for human review and do not automatically create Leads, Clients or Tenants.</p>
            </div>
            <div className="privacy-section">
              <h2>4. Responsible Use</h2>
              <p>Visitors must not attempt unauthorized access, misuse forms, submit unlawful content or interfere with website availability.</p>
            </div>
            <div className="privacy-section">
              <h2>5. Contact</h2>
              <p>For reviewed commercial discussions, use the Contact Sales / Request Demo section of the website. Requests are reviewed by the RudrayamX team before any CRM or sales action.</p>
              <p>Legal enquiries: <a href={mailto(COMPANY_COMMUNICATIONS.LEGAL)}>{COMPANY_COMMUNICATIONS.LEGAL.email}</a></p>
            </div>
          </div>
        </div>
      </main>

      <footer className="privacy-footer">
        <div className="privacy-container">
          <p className="copyright">© 2026 RUDRAYAMX PRIVATE LIMITED | www.rudrayam.com | All Rights Reserved</p>
        </div>
      </footer>
    </>
  )
}
