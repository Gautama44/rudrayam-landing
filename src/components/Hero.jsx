import React from 'react'
import './Hero.css'
import { trackAnalyticsEvent } from '../lib/analytics'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="hero-title animate-slide-in-down">
            One operating system for manufacturing and company operations
          </h1>
          <p className="hero-subtitle animate-slide-in-up">
            RUDRAYAMX PRIVATE LIMITED helps manufacturers connect Company Office,
            production, quality, inventory, warehouse, traceability, analytics
            and governed intelligence. Built for international manufacturing operations,
            with scope and implementation agreed through discovery.
          </p>
          <div className="hero-cta animate-slide-in-up">
            <a className="btn btn-primary btn-lg" href="?intent=discovery#contact" onClick={() => { trackAnalyticsEvent('cta_click', { cta: 'manufacturing_discovery', surface: 'hero' }); trackAnalyticsEvent('discovery_intent') }}>
              Book a Manufacturing Discovery
            </a>
            <a className="btn btn-outline btn-lg" href="?intent=demo#contact" onClick={() => { trackAnalyticsEvent('cta_click', { cta: 'enterprise_demo', surface: 'hero' }); trackAnalyticsEvent('demo_intent') }}>
              Request Enterprise Demo
            </a>
            <a className="btn btn-outline btn-lg" href="#industries" onClick={() => trackAnalyticsEvent('cta_click', { cta: 'industry_solutions', surface: 'hero' })}>
              Explore Industry Solutions
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-value">Company</div>
              <div className="stat-label">Office and workforce operations</div>
            </div>
            <div className="stat">
              <div className="stat-value">MES</div>
              <div className="stat-label">Production, quality and inventory</div>
            </div>
            <div className="stat">
              <div className="stat-value">Intel</div>
              <div className="stat-label">Research, graph and advisory foundations</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card animate-slide-in-right">
            <div className="hero-card-icon">📊</div>
            <div className="hero-card-content">
              <h3>Governed operations, from plant to office</h3>
              <p>Start with your workflows. Review production, materials, quality and operational intelligence together—without assuming integrations or outcomes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
