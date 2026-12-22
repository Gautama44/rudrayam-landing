import React from 'react'
import './PrivacyPolicy.css'
import { COMPANY_COMMUNICATIONS, mailto } from './lib/companyCommunications'

export default function PrivacyPolicy() {
  return (
    <>
      <nav className="privacy-nav" aria-label="Privacy page navigation">
        <a href="/" className="privacy-brand">RudrayamX</a>
        <a href="/">Back to website</a>
      </nav>

      <main className="privacy-page">
        <div className="container">
          <div className="privacy-header">
            <h1>Privacy Policy</h1>
            <p>Last updated: July 2026</p>
          </div>
          <div className="privacy-content">
            <div className="privacy-section">
              <h2>1. Introduction</h2>
              <p>Welcome to RUDRAYAMX PRIVATE LIMITED. We are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your information when you visit <a href="https://www.rudrayam.com">www.rudrayam.com</a>.</p>
            </div>
            <div className="privacy-section">
              <h2>2. Information We Collect</h2>
              <ul>
              <li><strong>Inquiry information:</strong> Business contact and company details you submit through the Contact Sales / Request Demo form for human review.</li>
              <li><strong>Review controls:</strong> Submitted inquiries may be retained with a duplicate-detection reference, consent record and security audit record so repeated or abusive requests can be handled safely.</li>
              <li><strong>Correspondence:</strong> Information you choose to send through your configured email client or other reviewed contact channels.</li>
                <li><strong>Technical data:</strong> Limited request and device information processed by hosting providers for security and delivery.</li>
              </ul>
            </div>
            <div className="privacy-section">
              <h2>3. How We Use Your Information</h2>
              <ul>
                <li>Provide and maintain our Industrial SaaS Platform</li>
              <li>Review and respond to consultation, demo and support inquiries</li>
                <li>Plan reviewed implementation and onboarding work</li>
                <li>Maintain website and platform security</li>
              </ul>
            </div>
            <div className="privacy-section">
              <h2>4. Data Security</h2>
              <ul>
                <li>HTTPS transport for the public website</li>
                <li>Role and tenant controls for authenticated platform services</li>
                <li>Audit controls for governed application operations</li>
              </ul>
            </div>
            <div className="privacy-section">
              <h2>5. Data Sharing</h2>
              <p>We do not sell or share your personal information except to comply with legal requirements or with trusted service providers under strict confidentiality agreements.</p>
            </div>
            <div className="privacy-section">
              <h2>6. Client Data Ownership</h2>
              <p>All production data, inventory records and operational data belongs entirely to the respective client. We do not access or use your operational data for any other purpose.</p>
            </div>
            <div className="privacy-section">
              <h2>7. Your Rights</h2>
              <ul>
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Export your operational data</li>
              </ul>
            </div>
            <div className="privacy-section">
              <h2>8. Contact Us</h2>
              <div className="privacy-contact">
                <p><strong>RUDRAYAMX PRIVATE LIMITED</strong></p>
                <p>📧 <a href={mailto(COMPANY_COMMUNICATIONS.PRIVACY)}>{COMPANY_COMMUNICATIONS.PRIVACY.email}</a></p>
                <p>🌐 <a href="https://www.rudrayam.com">www.rudrayam.com</a></p>
              </div>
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
