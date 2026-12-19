import React from 'react'
import { useTranslation } from 'react-i18next'
import { deliverySteps } from '../data/siteData'
const Advantage = () => { const { t } = useTranslation(); return <section className="advantages delivery-section"><div className="container"><div className="section-header"><div className="section-label">{t('Client Delivery')}</div><h2>{t('A Reviewed Path from Discovery to Go-live')}</h2><p>{t('Implementation is staged so scope, data, training, acceptance and support remain visible.')}</p></div><div className="advantages-grid">{deliverySteps.map((step, index) => <article className="advantage-card" key={step}><span className="step-number">0{index + 1}</span><h3>{t(step)}</h3><p>{t('Review the operating context, agree the next boundary, and document the decision before moving forward.')}</p></article>)}</div></div></section> }
export default Advantage
