import React from 'react'
import './Footer.css'
import { COMPANY_COMMUNICATIONS, mailto } from '../lib/companyCommunications'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-icon">⚡</span>
              <div>
                <div className="footer-logo-name">RudrayamX</div>
                <div className="footer-logo-subtitle">Enterprise Platform</div>
              </div>
            </div>
            <p>One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as the flagship vertical.</p>
            <p className="footer-founder">Founder &amp; Director — Deepak Kumar Singh</p>
            <a href={mailto(COMPANY_COMMUNICATIONS.PUBLIC_GENERAL, 'Company enquiry')}>
              {COMPANY_COMMUNICATIONS.PUBLIC_GENERAL.email}
            </a>
          </div>

          <div className="footer-section">
            <h4>Platform</h4>
            <ul>
              <li><a href="#products">Company Office</a></li>
              <li><a href="#products">Packaging MES</a></li>
              <li><a href="#products">Industrial Intelligence</a></li>
              <li><a href="#products">Implementation & Support</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About RudrayamX</a></li>
              <li><a href="/manufacturing-os">Manufacturing OS</a></li>
              <li><a href="/security">Security &amp; Trust</a></li>
              <li><a href="#industries">Manufacturing industries</a></li>
              <li><a href="#features">Capabilities</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#contact">Contact</a></li>
              <li><a href={mailto(COMPANY_COMMUNICATIONS.SALES, 'Manufacturing OS enquiry')}>Talk to Sales</a></li>
              <li><a href={mailto(COMPANY_COMMUNICATIONS.SUPPORT)}>Support</a></li>
              <li><a href={mailto(COMPANY_COMMUNICATIONS.BILLING)}>Billing</a></li>
              <li><a href={mailto(COMPANY_COMMUNICATIONS.SECURITY)}>Security</a></li>
              <li><a href={mailto(COMPANY_COMMUNICATIONS.CAREERS)}>Careers</a></li>
              <li><a href={mailto(COMPANY_COMMUNICATIONS.PARTNERS)}>Partners</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms</a></li>
              <li><a href="/data-deletion">Data Deletion</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; {currentYear} RUDRAYAMX PRIVATE LIMITED. All rights reserved.</p>
          </div>
          <div className="footer-links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/data-deletion">Data Deletion</a>
            <a href="https://rudrayam.com">rudrayam.com</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
