import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { industries, industryProfiles } from '../data/siteData'
import NotFound from './NotFound'
import './IndustryPage.css'

const deliveryApproach = [
  ['01', 'Discovery and scope', 'Clarify the operating context, stakeholders, workflows and boundaries before configuration.'],
  ['02', 'Workflow and data design', 'Translate the agreed scope into workflows, roles, records and information needs.'],
  ['03', 'Controlled implementation', 'Configure and validate the defined operating model through bounded implementation steps.'],
  ['04', 'Training, acceptance and support', 'Prepare teams, document acceptance and support the transition with a clear review path.'],
]

const IndustryPage = () => {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const industry = industries.find((item) => item.slug === slug)
  const profile = industry ? industryProfiles[industry.slug] : null

  useEffect(() => {
    if (industry) document.title = i18n.language === 'hi' ? `${t(industry.name)} मैन्युफैक्चरिंग ऑपरेशंस | RudrayamX` : i18n.language === 'ar' ? `${t(industry.name)} عمليات التصنيع | RudrayamX` : `${industry.name} Manufacturing Operations | RudrayamX`
    return () => { document.title = i18n.language === 'hi' ? 'RudrayamX | मैन्युफैक्चरिंग OS, कंपनी कार्यालय और इंडस्ट्रियल इंटेलिजेंस' : i18n.language === 'ar' ? 'RudrayamX | نظام تشغيل التصنيع ومكتب الشركة والذكاء الصناعي' : 'RudrayamX | Manufacturing OS, Company Office and Industrial Intelligence' }
  }, [industry, i18n.language, t])

  if (!industry || !profile) return <NotFound />

  return <section className="detail-page industry-page">
    <div className="container industry-hero">
      <div className="breadcrumbs"><Link to="/">{t('Home')}</Link><span>/</span><span>{t('Industries')}</span><span>/</span><strong>{t(industry.name)}</strong></div>
      <div className="section-label">{t('RUDRAYAMX FOR')} {t(industry.name).toUpperCase()}</div>
      <h1>{t(industry.name)} {t('manufacturing operations, made clearer.')}</h1>
      <p>{t(industry.summary)} {t('Start with the operating context, then define the right scope through discovery.')}</p>
      <Link className="btn btn-primary" to="/#contact">{t('Discuss your {{industry}} operating model', { industry: t(industry.name) })}</Link>
    </div>

    <section className="container industry-context" aria-labelledby="industry-context-title">
      <div className="industry-section-heading"><div className="section-label">{t('Operating context')}</div><h2 id="industry-context-title">{t('A clearer view of the work behind the outcome.')}</h2></div>
      <div className="industry-context-copy"><p>{t(profile.context)}</p><p>{t('RudrayamX brings company office, plant operations, quality, inventory and traceability into a reviewed implementation conversation shaped around your environment.')}</p></div>
    </section>

    <section className="container industry-capabilities" aria-labelledby="industry-capabilities-title">
      <div className="industry-section-heading"><div className="section-label">{t('Relevant capabilities')}</div><h2 id="industry-capabilities-title">{t('The operating layers to explore first.')}</h2></div>
      <div className="industry-capability-list">{profile.capabilities.map((item, index) => <article className="industry-capability" key={item.title}><span className="industry-capability-index">0{index + 1}</span><div><h3>{t(item.title)}</h3><p>{t(item.summary)}</p></div></article>)}</div>
    </section>

    <section className="container industry-delivery" aria-labelledby="industry-delivery-title">
      <div className="industry-section-heading"><div className="section-label">{t('Delivery approach')}</div><h2 id="industry-delivery-title">{t('A controlled path from discovery to support.')}</h2><p>{t('Exact scope, workflow and implementation are defined through discovery.')}</p></div>
      <ol className="industry-delivery-list">{deliveryApproach.map(([number, title, summary]) => <li key={number}><span className="industry-delivery-number">{number}</span><div><h3>{t(title)}</h3><p>{t(summary)}</p></div></li>)}</ol>
    </section>

    <div className="container industry-cta"><div><div className="section-label">{t('Start with discovery')}</div><h2>{t('Discuss your {{industry}} operating model.', { industry: t(industry.name) })}</h2><p>{t('Bring your plant context, systems and priorities to a human-reviewed conversation.')}</p></div><Link className="btn btn-primary" to="/#contact">{t('Talk to RudrayamX')}</Link></div>
  </section>
}

export default IndustryPage
