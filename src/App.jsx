import React, { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Industries from './components/Industries'
import Features from './components/Features'
import Trust from './components/Trust'
import Advantage from './components/Advantage'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import SectionReveal from './components/SectionReveal'
import ChatbotLauncher from './components/chatbot/ChatbotLauncher'
import MarketRoute from './components/MarketRoute'
import GlobalEngagement from './components/GlobalEngagement'
import { resolveMarketRoute } from './lib/marketRegistry'
const LegalPage = lazy(() => import('./pages/LegalPage'))
const SolutionPage = lazy(() => import('./pages/SolutionPage'))
const IndustryPage = lazy(() => import('./pages/IndustryPage'))
const ManufacturingOS = lazy(() => import('./pages/ManufacturingOS'))
const NotFound = lazy(() => import('./pages/NotFound'))
import { scrollToSection } from './utils/scrollToSection'
import './App.css'
import './components/Hero.css'
import './overrides.css'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    let cancelled = false
    const settle = () => {
      if (cancelled) return
      if (hash) scrollToSection(hash.slice(1), { updateHash: false, immediate: true })
      else window.scrollTo({ top: 0, behavior: 'auto' })
    }
    const frame = window.requestAnimationFrame(() => window.requestAnimationFrame(settle))
    let corrections = 0
    const correctionTimer = window.setInterval(() => {
      if (cancelled || !hash || corrections >= 20) return
      const target = document.getElementById(hash.slice(1)); const headerHeight = document.querySelector('.navbar')?.getBoundingClientRect().height ?? 72
      if (target) window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 16), behavior: 'auto' })
      corrections += 1
      if (corrections >= 20) window.clearInterval(correctionTimer)
    }, 100)
    return () => { cancelled = true; window.cancelAnimationFrame(frame); window.clearInterval(correctionTimer) }
  }, [pathname, hash])
  useEffect(() => {
    const handleHashChange = () => { if (window.location.hash) scrollToSection(window.location.hash.slice(1), { updateHash: false }) }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])
  return null
}
function Layout({ children }) { const [scrolled, setScrolled] = useState(false); useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 50); window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll) }, []); return <div className="app"><Navbar scrolled={scrolled} />{children}<Footer /></div> }
function RouteLoading() { const { t } = useTranslation(); return <div className="route-loading" role="status" aria-live="polite">{t('Loading page')}</div> }
function HomePage() { const { t } = useTranslation(); const questions = ['Does an industry page mean a certified solution?', 'Can we discuss existing ERP or plant systems?', 'Does submitting an inquiry create an account or subscription?', 'How are security requirements addressed?']; return <main><Hero /><About /><Products /><Industries /><Features /><Advantage /><Trust /><GlobalEngagement /><section className="faq-section" aria-labelledby="faq-title"><div className="container"><div className="section-header"><div className="section-label">{t('Engagement')}</div><h2 id="faq-title">{t('International scope. Deliberate delivery.')}</h2><p>{t('Start with discovery, agree the operating scope, and move through implementation with clear acceptance criteria.')}</p></div><div className="faq-grid">{questions.map((question) => <details key={question}><summary>{t(question)}</summary><p>{t('Every engagement is reviewed with the manufacturing context, systems, operating scope and implementation requirements in view.')}</p></details>)}</div></div></section><Contact /></main> }
function MarketPage() { const { pathname } = useLocation(); const route = resolveMarketRoute(pathname); return <main><MarketRoute route={route} /><Contact /></main> }
function App() { return <><ScrollProgress /><BackToTop /><ChatbotLauncher /><SectionReveal /><ScrollManager /><Layout><Suspense fallback={<RouteLoading />}><Routes><Route path="/" element={<HomePage />} /><Route path="/manufacturing-os" element={<main><ManufacturingOS /><Contact /></main>} /><Route path="/privacy" element={<main><LegalPage type="privacy" /></main>} /><Route path="/terms" element={<main><LegalPage type="terms" /></main>} /><Route path="/data-deletion" element={<main><LegalPage type="deletion" /></main>} /><Route path="/solutions/:slug" element={<MarketPage />} /><Route path="/solutions/:country/:vertical" element={<MarketPage />} /><Route path="/countries/:slug" element={<MarketPage />} /><Route path="/industries/:slug" element={<MarketPage />} /><Route path="/about" element={<MarketPage />} /><Route path="/security" element={<MarketPage />} /><Route path="/contact" element={<MarketPage />} /><Route path="*" element={<MarketPage />} /></Routes></Suspense></Layout></> }
export default App
