import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import i18n from '../i18n/config'
import { resolveTarget, scrollToSection } from '../utils/scrollToSection'

const MenuIcon = ({ open }) => <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
const BrandMark = () => <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 23V10l6 3V7l6 3V4h8v19" /><path d="M4 23h20M8 18h2M13 18h2M18 18h2" /></svg></span>
const THEME_STORAGE_KEY = 'rudrayamx-theme'
const ThemeIcon = ({ theme }) => <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{theme === 'dark' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" /></> : <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z" />}</svg>
const ThemeToggle = ({ theme, onToggle, mobile = false }) => { const { t } = useTranslation(); return <button type="button" className={mobile ? 'theme-toggle mobile-theme-toggle' : 'theme-toggle'} aria-label={t(theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')} aria-pressed={theme === 'dark'} onClick={onToggle}><ThemeIcon theme={theme} /></button> }
const GlobeIcon = () => <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" /></svg>
const ChevronIcon = () => <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m7 10 5 5 5-5" /></svg>
const CheckIcon = () => <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg>
const localeOptions = [['en', 'English'], ['hi', 'हिन्दी'], ['ar', 'العربية'], ['zh-CN', '简体中文'], ['ja', '日本語'], ['ko', '한국어'], ['de', 'Deutsch'], ['fr', 'Français'], ['es', 'Español'], ['pt-BR', 'Português — Brasil']]
const LanguagePopover = ({ mobile = false }) => {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(false)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const activeLocale = ['hi', 'ar', 'zh-CN', 'ja', 'ko', 'de', 'fr', 'es', 'pt-BR'].includes(i18n.language) ? i18n.language : 'en'
  const activeName = localeOptions.find(([code]) => code === activeLocale)?.[1] || 'English'

  useEffect(() => {
    if (!expanded) return undefined
    const firstOption = panelRef.current?.querySelector('[role="menuitemradio"]')
    window.requestAnimationFrame(() => firstOption?.focus())
    const closeOnOutside = (event) => { if (!rootRef.current?.contains(event.target)) { setExpanded(false); triggerRef.current?.focus() } }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setExpanded(false); triggerRef.current?.focus(); return }
      const options = [...(panelRef.current?.querySelectorAll('[role="menuitemradio"]') || [])]
      const index = options.indexOf(document.activeElement)
      if (options.length && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
        event.preventDefault()
        options[(index + (event.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length]?.focus()
      }
    }
    document.addEventListener('mousedown', closeOnOutside)
    document.addEventListener('keydown', handleKeyDown, true)
    return () => { document.removeEventListener('mousedown', closeOnOutside); document.removeEventListener('keydown', handleKeyDown, true) }
  }, [expanded])

  const choose = (locale) => { i18n.changeLanguage(locale); setExpanded(false); window.requestAnimationFrame(() => triggerRef.current?.focus()) }
  return <div ref={rootRef} className={`language-popover${mobile ? ' language-popover--mobile' : ''}`}>
    <button ref={triggerRef} type="button" className={`language-trigger${mobile ? ' language-trigger--mobile' : ''}`} aria-label={t('Choose language')} aria-haspopup="menu" aria-expanded={expanded} aria-controls={mobile ? 'mobile-language-menu' : 'desktop-language-menu'} onClick={() => setExpanded((value) => !value)}>
      <GlobeIcon />{mobile && <><span>{activeName}</span><ChevronIcon /></>}
    </button>
    {expanded && <div ref={panelRef} id={mobile ? 'mobile-language-menu' : 'desktop-language-menu'} className="language-panel" role="menu" aria-label={t('Choose language')}>
      <div className="language-panel-heading">{t('Choose language')}</div>
      {localeOptions.map(([code, name]) => <button key={code} type="button" role="menuitemradio" aria-checked={activeLocale === code} className={`language-option${activeLocale === code ? ' is-active' : ''}`} onClick={() => choose(code)}><span>{name}</span>{activeLocale === code && <CheckIcon />}</button>)}
    </div>}
  </div>
}

const navItems = [
  ['about', 'About'],
  ['products', 'Solutions'],
  ['industries', 'Industries'],
  ['features', 'Platform'],
  ['trust', 'Company Office'],
  ['contact', 'Contact'],
]

const Navbar = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const initialSection = location.pathname === '/' && location.hash ? resolveTarget(location.hash.slice(1)) : 'about'
  const [activeSection, setActiveSection] = useState(location.pathname === '/' ? initialSection : null)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)
  const bodyOverflow = useRef('')
  const activeTimer = useRef(null)
  const activeSectionRef = useRef(activeSection)
  const scrollFrame = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { window.localStorage.setItem(THEME_STORAGE_KEY, theme) } catch (error) { /* Storage may be unavailable in restricted browser contexts. */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1424' : '#1e40af')
  }, [theme])

  useEffect(() => {
    const updateScrollState = () => {
      scrollFrame.current = null
      setIsScrolled(window.scrollY > 12)
    }
    const scheduleScrollState = () => {
      if (scrollFrame.current === null) scrollFrame.current = window.requestAnimationFrame(updateScrollState)
    }

    updateScrollState()
    window.addEventListener('scroll', scheduleScrollState, { passive: true })
    return () => {
      window.removeEventListener('scroll', scheduleScrollState)
      if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current)
    }
  }, [])
  const closeMenu = () => {
    setOpen(false)
    document.body.style.overflow = bodyOverflow.current
    window.requestAnimationFrame(() => toggleRef.current?.focus())
  }
  const go = (target) => {
    closeMenu()
    const sectionId = resolveTarget(target)
    if (location.pathname === '/') setActiveSection(sectionId)
    if (location.pathname !== '/') navigate('/')
    window.requestAnimationFrame(() => scrollToSection(sectionId))
  }

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection(null)
      return undefined
    }

    const sectionIds = navItems.map(([target]) => resolveTarget(target))
    const visibleSections = new Map()
    const headerHeight = document.querySelector('.navbar')?.getBoundingClientRect().height ?? 72
    const scheduleActiveSection = (sectionId) => {
      if (!sectionId || sectionId === activeSectionRef.current) return
      window.clearTimeout(activeTimer.current)
      activeTimer.current = window.setTimeout(() => {
        activeSectionRef.current = sectionId
        setActiveSection(sectionId)
      }, 100)
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.set(entry.target.id, entry)
        else visibleSections.delete(entry.target.id)
      })

      if (window.scrollY <= headerHeight + 8) {
        scheduleActiveSection('about')
        return
      }

      const current = [...visibleSections.values()].sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (current) scheduleActiveSection(current.target.id)
    }, { rootMargin: `-${headerHeight}px 0px -55% 0px`, threshold: [0, 0.15, 0.4, 0.7] })

    sectionIds.forEach((sectionId) => {
      const section = document.getElementById(sectionId)
      if (section) observer.observe(section)
    })

    return () => {
      observer.disconnect()
      window.clearTimeout(activeTimer.current)
    }
  }, [location.pathname])

  useEffect(() => {
    activeSectionRef.current = activeSection
  }, [activeSection])

  useEffect(() => {
    if (location.pathname === '/') {
      setActiveSection(location.hash ? resolveTarget(location.hash.slice(1)) : 'about')
    }
  }, [location.pathname, location.hash])

  const active = (target) => location.pathname === '/' && activeSection === resolveTarget(target)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    bodyOverflow.current = previousOverflow
    if (!open) {
      document.body.style.overflow = previousOverflow
      return undefined
    }
    document.body.style.overflow = 'hidden'
    menuRef.current?.querySelector('button')?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }
      if (event.key === 'Tab') {
        const focusable = [...(menuRef.current?.querySelectorAll('button') || [])]
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const renderDesktopLinks = () => navItems.map(([target, label]) => <li key={target}><button aria-current={active(target) ? 'location' : undefined} onClick={() => go(target)}>{t(label)}</button></li>)
  const renderMobileLinks = () => navItems.map(([target, label]) => <li key={target}><button aria-current={active(target) ? 'location' : undefined} onClick={() => go(target)}><span>{t(label)}</span></button></li>)

  return <nav className={`navbar${isScrolled ? ' navbar--scrolled' : ''}${open ? ' is-menu-open' : ''}`} aria-label={t('Primary navigation')}><div className="container navbar-content"><Link className="navbar-brand" to="/" onClick={() => setOpen(false)}><BrandMark /><span className="brand-copy"><span className="logo">RudrayamX</span><span className="logo-tagline">{t('Manufacturing OS')}</span></span></Link><div className="desktop-navigation"><ul className="desktop-nav-links">{renderDesktopLinks()}</ul><LanguagePopover /><div className="desktop-theme-toggle"><ThemeToggle theme={theme} onToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} /></div><div className="desktop-navbar-cta"><button className="btn btn-primary" onClick={() => go('contact')}>{t('Request Demo')} <span aria-hidden="true">↗</span></button></div></div><button ref={toggleRef} className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-label={t(open ? 'Close menu' : 'Open menu')} aria-expanded={open} aria-controls="primary-navigation"><MenuIcon open={open} /></button><div ref={menuRef} id="primary-navigation" className={`mobile-navigation ${open ? 'open' : ''}`}><div className="mobile-nav-heading">{t('NAVIGATE')}</div><div className="mobile-theme-toggle"><ThemeToggle theme={theme} mobile onToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} /></div><LanguagePopover mobile /><ul className="mobile-nav-links">{renderMobileLinks()}<li className="mobile-nav-cta"><button className="btn btn-primary" onClick={() => go('contact')}>{t('Book a Manufacturing Discovery')}</button></li></ul></div></div></nav>
}

export default Navbar
