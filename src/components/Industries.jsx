import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { industries } from '../data/siteData'

const Industries = () => { const { t } = useTranslation(); return <section id="industries" className="industries"><div className="container"><div className="industry-heading"><div><div className="section-label">{t('Industry Explorer')}</div><h2>{t('15 industries.')}<br /><em>{t('One operating context.')}</em></h2></div><div className="industry-heading-copy"><p>{t('Explore governed workflows and manufacturing context, subject to discovery and configuration.')}</p><Link className="text-link" to="/industries/packaging">{t('View flagship vertical')} <span aria-hidden="true">↗</span></Link></div></div><div className="industry-directory">{industries.map((industry, index) => <Link className="industry-row" to={`/industries/${industry.slug}`} key={industry.slug}><span className="industry-number">{String(index + 1).padStart(2, '0')}</span><strong>{t(industry.name)}</strong><span className="industry-summary">{t(industry.summary)}</span><span className="industry-arrow" aria-hidden="true">↗</span></Link>)}</div></div></section> }
export default Industries
