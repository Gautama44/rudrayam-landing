import React from 'react'
import './PrivacyPolicy.css'
import { COMPANY_COMMUNICATIONS, mailto } from './lib/companyCommunications'

export default function DataDeletionPolicy() {
  return (
    <>
      <nav className="privacy-nav" aria-label="Data deletion page navigation">
        <a href="/" className="privacy-brand">RudrayamX</a>
        <a href="/">Back to website</a>
      </nav>

      <main className="privacy-page">
        <div className="container">
          <div className="privacy-header">
            <h1>User Data Deletion Instructions</h1>
            <p>Last updated: September 2026</p>
          </div>

          <div className="privacy-content">
            <div className="privacy-section">
              <h2>1. About This Page</h2>
              <p>
                This page explains how individuals can request deletion of
                personal information provided to RUDRAYAMX PRIVATE LIMITED
                through our website, business communication channels or
                supported third-party integrations.
              </p>
            </div>

            <div className="privacy-section">
              <h2>2. How to Request Deletion</h2>
              <p>
                To request deletion of your personal information, email
                <a href={mailto(COMPANY_COMMUNICATIONS.PRIVACY)}>
                  {' '}{COMPANY_COMMUNICATIONS.PRIVACY.email}
                </a>
                {' '}with the subject line <strong>Data Deletion Request</strong>.
              </p>

              <p>Please include enough information for us to identify the relevant record, such as:</p>

              <ul>
                <li>Your name</li>
                <li>The email address or phone number used to contact us</li>
                <li>The service, inquiry or communication related to the request</li>
                <li>A short description of the information you want deleted</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>3. Verification</h2>
              <p>
                We may need to verify that the requester is the individual
                concerned, an authorised representative or an authorised
                representative of the relevant organisation before processing
                a deletion request.
              </p>
            </div>

            <div className="privacy-section">
              <h2>4. What Happens After a Request</h2>
              <p>
                We review valid deletion requests and remove or anonymise
                eligible personal information from systems under our control,
                subject to applicable legal, contractual, security, fraud
                prevention, accounting and regulatory retention requirements.
              </p>
            </div>

            <div className="privacy-section">
              <h2>5. Information We May Need to Retain</h2>
              <p>
                Some information may be retained where required to comply with
                law, resolve disputes, maintain security and audit records,
                prevent abuse, enforce agreements or meet legitimate
                regulatory and accounting obligations.
              </p>
            </div>

            <div className="privacy-section">
              <h2>6. Third-Party Platforms</h2>
              <p>
                If information is also held by an independent third-party
                service or platform, deletion from RudrayamX systems does not
                automatically delete information controlled by that provider.
                You may also need to use that provider's privacy or deletion
                controls.
              </p>
            </div>

            <div className="privacy-section">
              <h2>7. No Automatic Commercial Action</h2>
              <p>
                Submitting a data deletion request does not create a Lead,
                Client, Tenant, payment obligation, production deployment or
                other commercial commitment.
              </p>
            </div>

            <div className="privacy-section">
              <h2>8. Contact</h2>

              <div className="privacy-contact">
                <p><strong>RUDRAYAMX PRIVATE LIMITED</strong></p>
                <p>
                  📧 <a href={mailto(COMPANY_COMMUNICATIONS.PRIVACY)}>
                    {COMPANY_COMMUNICATIONS.PRIVACY.email}
                  </a>
                </p>
                <p>
                  🌐 <a href="https://www.rudrayam.com">www.rudrayam.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="privacy-footer">
        <div className="privacy-container">
          <p className="copyright">
            © 2026 RUDRAYAMX PRIVATE LIMITED | www.rudrayam.com | All Rights Reserved
          </p>
        </div>
      </footer>
    </>
  )
}
