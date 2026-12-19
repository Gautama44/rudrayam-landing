import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { solutions, solutionProfiles } from '../data/siteData'
import NotFound from './NotFound'
import './SolutionPage.css'

const implementationSteps = [
  ['01', 'Discovery and scope', 'Clarify the operating context, stakeholders, workflows and boundaries before configuration.'],
  ['02', 'Workflow and data design', 'Translate the agreed scope into workflows, roles, records and information needs.'],
  ['03', 'Controlled rollout', 'Configure, validate and release the defined solution through bounded implementation steps.'],
  ['04', 'Training, acceptance and support', 'Prepare teams, document acceptance and support the transition through go-live and ongoing review.'],
]

const SolutionPage = () => {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const solution = solutions.find((item) => item.slug === slug)
  const profile = solution ? solutionProfiles[solution.slug] : null

  useEffect(() => {
    if (solution) document.title = `${t(solution.title)} | RudrayamX`
    return () => { document.title = i18n.language === 'hi' ? 'RudrayamX | मैन्युफैक्चरिंग OS, कंपनी कार्यालय और इंडस्ट्रियल इंटेलिजेंस' : 'RudrayamX | Manufacturing OS, Company Office and Industrial Intelligence' }
  }, [solution, i18n.language, t])

  if (!solution || !profile) return <NotFound />

  return <section className="detail-page solution-page">
    <div className="container solution-hero">
      <div className="breadcrumbs"><Link to="/">{t('Home')}</Link><span>/</span><span>{t('Solutions')}</span><span>/</span><strong>{t(solution.shortTitle)}</strong></div>
      <div className="section-label">{t('RUDRAYAMX SOLUTION')}</div>
      <h1>{t(solution.title)}</h1>
      <p>{t(solution.summary)}</p>
      <Link className="btn btn-primary" to="/#contact">{t('Discuss this solution')}</Link>
    </div>

    <section className="container solution-connects" aria-labelledby="solution-connects-title">
      <div className="solution-section-heading"><div className="section-label">{t('Operating connection')}</div><h2 id="solution-connects-title">{t('What this solution connects.')}</h2></div>
      <div className="solution-connects-layout"><p>{t(profile.context)}</p><ul>{profile.connects.map((item) => <li key={item}><span aria-hidden="true">↗</span>{t(item)}</li>)}</ul></div>
    </section>

    <section className="container solution-capabilities" aria-labelledby="solution-capabilities-title">
      <div className="solution-section-heading"><div className="section-label">{t('Core capabilities')}</div><h2 id="solution-capabilities-title">{t('A focused layer in the operating model.')}</h2></div>
      <div className="solution-capability-list">{profile.capabilities.map((item, index) => <article className="solution-capability" key={item.title}><span className="solution-capability-index">0{index + 1}</span><div><h3>{t(item.title)}</h3><p>{t(item.summary)}</p></div></article>)}</div>
    </section>

    <section className="container solution-implementation" aria-labelledby="solution-implementation-title">
      <div className="solution-section-heading"><div className="section-label">{t('Implementation clarity')}</div><h2 id="solution-implementation-title">{t('A controlled path from scope to support.')}</h2><p>{t('Final scope, configuration and acceptance criteria are defined through discovery.')}</p></div>
      <ol className="solution-implementation-list">{implementationSteps.map(([number, title, summary]) => <li key={number}><span className="solution-implementation-number">{number}</span><div><h3>{t(title)}</h3><p>{t(summary)}</p></div></li>)}</ol>
    </section>

    <div className="container solution-cta"><div><div className="section-label">{t('Start with discovery')}</div><h2>{t('Discuss this solution with RudrayamX.')}</h2><p>{t('Bring your operating context, systems and priorities to a human-reviewed conversation.')}</p></div><Link className="btn btn-primary" to="/#contact">{t('Talk to RudrayamX')}</Link></div>
  </section>
}

export default SolutionPage
