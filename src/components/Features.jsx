import React from 'react'
import { useTranslation } from 'react-i18next'
import { capabilities } from '../data/siteData'
const Features = () => { const { t } = useTranslation(); return <section id="features" className="features"><div className="container"><div className="section-header"><div className="section-label">{t('Capabilities')}</div><h2>{t('Core Manufacturing Capabilities')}</h2><p>{t('One operating model for the work that matters from planning through knowledge and audit.')}</p></div><div className="features-grid">{capabilities.map((capability) => <article className="feature-card" key={capability.title}><h3>{t(capability.title)}</h3><p>{t(capability.summary)}</p></article>)}</div></div></section> }
export default Features
