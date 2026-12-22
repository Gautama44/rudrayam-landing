import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { COMPANY_COMMUNICATIONS, mailto } from '../lib/companyCommunications'

const Footer = () => {
  const { t } = useTranslation()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-brand">
            <div className="footer-logo"><span className="footer-logo-icon" aria-hidden="true">◈</span><div><div className="footer-logo-name">RudrayamX</div><div className="footer-logo-subtitle">{t('Enterprise Platform')}</div></div></div>
            <p>{t('One operating system for manufacturing and company operations, with Packaging as flagship vertical.')}</p>
            <p>{t('Packaging manufacturing is our current primary market focus.')}</p>
            <p>{t('Founder & Director — Deepak Kumar Singh')}</p>
            <p><a href={mailto(COMPANY_COMMUNICATIONS.PUBLIC_GENERAL)}>{COMPANY_COMMUNICATIONS.PUBLIC_GENERAL.email}</a></p>
          </div>
          <div className="footer-section"><h4>{t('Platform')}</h4><ul><li><Link to="/solutions/company-office">{t('Company Office')}</Link></li><li><Link to="/solutions/packaging-mes">{t('Packaging MES')}</Link></li><li><Link to="/solutions/industrial-intelligence">{t('Industrial Intelligence')}</Link></li><li><Link to="/solutions/qr-traceability">{t('QR Traceability')}</Link></li></ul></div>
          <div className="footer-section"><h4>{t('Company')}</h4><ul><li><Link to="/#about">{t('About')}</Link></li><li><Link to="/manufacturing-os">{t('Manufacturing OS')}</Link></li><li><Link to="/#industries">{t('Industries')}</Link></li><li><Link to="/#features">{t('Capabilities')}</Link></li></ul></div>
          <div className="footer-section"><h4>{t('Support and Legal')}</h4><ul><li><Link to="/#contact">{t('Contact')}</Link></li><li><a href={mailto(COMPANY_COMMUNICATIONS.SALES)}>{t('Sales')}</a></li><li><a href={mailto(COMPANY_COMMUNICATIONS.SECURITY)}>{t('Security')}</a></li><li><Link to="/privacy">{t('Privacy')}</Link></li><li><Link to="/terms">{t('Terms')}</Link></li><li><Link to="/data-deletion">{t('Data Deletion')}</Link></li></ul></div>
        </div>
        <div className="footer-divider" />
        <div className="footer-bottom"><p>© {new Date().getFullYear()} RudrayamX Private Limited. {t('All rights reserved.')}</p><div className="footer-links"><Link to="/privacy">{t('Privacy')}</Link><Link to="/terms">{t('Terms')}</Link><a href="https://rudrayam.com" target="_blank" rel="noreferrer">{t('Visit Website')}</a></div></div>
      </div>
    </footer>
  )
}

export default Footer
