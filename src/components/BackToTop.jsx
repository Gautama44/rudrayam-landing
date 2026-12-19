import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './BackToTop.css'

const BackToTop = () => {
  const { t } = useTranslation()
  const { pathname, hash } = useLocation()
  const [visible, setVisible] = useState(false)
  const frame = useRef(null)

  useEffect(() => {
    const updateVisibility = () => {
      frame.current = null
      setVisible(window.scrollY >= 600)
    }
    const scheduleUpdate = () => {
      if (frame.current === null) frame.current = window.requestAnimationFrame(updateVisibility)
    }

    updateVisibility()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
    }
  }, [pathname, hash])

  const goToTop = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return <button className={`back-to-top${visible ? ' is-visible' : ''}`} type="button" aria-label={t('Back to top')} tabIndex={visible ? 0 : -1} onClick={goToTop}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 15 6-6 6 6" /></svg></button>
}

export default BackToTop
