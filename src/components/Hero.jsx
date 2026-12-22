import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const CapabilityIcon = ({ type }) => {
  if (type === 'office') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V6.5L12 3l8 3.5V20M8 20v-5h8v5M8 9h.01M12 9h.01M16 9h.01M8 11.5h.01M12 11.5h.01M16 11.5h.01" /></svg>
  }
  if (type === 'plant') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V9l5 2V7l5 2V4h6v16M4 20h16M8 20v-4h3v4M15 14h2M15 17h2" /></svg>
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 7 3v5c0 4.2-2.8 7.9-7 9.5C7.8 18.9 5 15.2 5 11V6l7-3Z" /><path d="m8.5 11.8 2.1 2.1 4.9-5" /></svg>
}

const Hero = () => { const { t } = useTranslation(); return (
  <section id="hero" className="hero">
    <div className="hero-background" aria-hidden="true" />
    <div className="container hero-content">
      <div className="hero-text">
        <div className="section-label">{t('RUDRAYAMX PRIVATE LIMITED')}</div>
        <h1 className="hero-title">
          <span>{t('One operating system')}</span>
          <span>{t('for manufacturing')}</span>
          <span>{t('and company')}</span>
          <span>{t('operations')}</span>
        </h1>
        <p className="hero-subtitle">{t('One operating system for manufacturing and company operations, connecting production, quality, inventory, warehouse, traceability, analytics and governed intelligence.')}</p>
        <div className="hero-cta">
          <Link className="btn btn-primary btn-lg" to="/#contact">{t('Book a Manufacturing Discovery')}</Link>
          <Link className="btn btn-outline btn-lg" to="/#contact">{t('Request Enterprise Demo')}</Link>
        </div>
        <Link className="text-link hero-explore" to="/#industries">{t('Explore Industry Solutions')} <span aria-hidden="true">→</span></Link>
        <div className="hero-stats" aria-label="Platform proof points">
          <div className="stat"><div className="stat-value">{t('Company Office')}</div><div className="stat-label">{t('Governed operations')}</div></div>
          <div className="stat"><div className="stat-value">{t('MES Execution')}</div><div className="stat-label">{t('Plant-to-office visibility')}</div></div>
          <div className="stat"><div className="stat-value">{t('Traceability')}</div><div className="stat-label">{t('Evidence-led decisions')}</div></div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="operating-model" aria-labelledby="operating-model-title">
          <div className="operating-model-head">
            <div className="section-label">{t('RUDRAYAMX OPERATING MODEL')}</div>
          </div>
          <h2 id="operating-model-title">{t('Governed operations,')}<br />{t('from plant to office')}</h2>
          <p className="operating-model-copy">{t('Connect company office, plant operations, quality, inventory and traceability through a reviewed implementation approach.')}</p>
          <div className="capability-map" aria-label="Operating model capabilities">
            <div className="capability-block"><span className="capability-icon"><CapabilityIcon type="office" /></span><span><strong>{t('Company Office')}</strong><small>{t('Aligned decisions')}</small></span></div>
            <span className="capability-connector" aria-hidden="true" />
            <div className="capability-block"><span className="capability-icon"><CapabilityIcon type="plant" /></span><span><strong>{t('Plant Operations')}</strong><small>{t('Connected execution')}</small></span></div>
            <span className="capability-connector" aria-hidden="true" />
            <div className="capability-block"><span className="capability-icon"><CapabilityIcon type="quality" /></span><span><strong>{t('Quality & Traceability')}</strong><small>{t('Reviewed evidence')}</small></span></div>
          </div>
          <div className="operating-model-note"><span aria-hidden="true">↳</span> {t('Scope, workflow and implementation are defined through discovery.')}</div>
        </div>
      </div>
    </div>
  </section>
)}

export default Hero
