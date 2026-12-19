import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const NotFound = () => { const { t, i18n } = useTranslation(); useEffect(() => { document.title = `${t('Page not found')} | RudrayamX`; return () => { document.title = 'RudrayamX | Manufacturing OS, Company Office and Industrial Intelligence' } }, [i18n.language, t]); return (
  <main className="detail-page">
    <div className="container detail-hero">
      <div className="section-label">404</div>
      <h1>{t('Page not found')}</h1>
      <p>{t('The requested RudrayamX page does not exist or may have moved.')}</p>
      <Link className="btn btn-primary" to="/">{t('Return to homepage')}</Link>
    </div>
  </main>
)}

export default NotFound
