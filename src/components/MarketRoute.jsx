import React, { useMemo, useState } from 'react'
import { COUNTRIES, PRICING_VERSION, VERTICALS, WAVE1_COUNTRIES, WAVE1_VERTICALS, publicEstimateRequest } from '../lib/marketRegistry'
import { getEnterpriseRoute } from '../lib/enterpriseContent'
import { industryBySlug } from '../lib/industryContent'

const capabilities = ['Production execution', 'Work, batch and job workflows', 'WIP', 'Inventory and material', 'Traceability', 'Quality', 'Equipment', 'Maintenance', 'Analytics and KPIs', 'Configured integrations', 'Tenant-scoped security', 'Resilience', 'AI-assisted workflows', 'Implementation support']
const personas = ['Plant Head', 'Operations Head', 'Production Manager', 'Quality Head', 'Maintenance Head', 'Supply Chain Head', 'CIO/CTO', 'Digital Transformation', 'Finance and Procurement']

export default function MarketRoute({ route }) {
  const enterpriseRoute = route.kind === 'STATIC' ? getEnterpriseRoute(route.pathname) : null
  const initialCountry = route.country?.slug || WAVE1_COUNTRIES[0].slug
  const initialVertical = route.vertical?.slug || VERTICALS[0].slug
  const [countrySlug, setCountrySlug] = useState(initialCountry)
  const [verticalSlug, setVerticalSlug] = useState(initialVertical)
  const [plantCount, setPlantCount] = useState(1)
  const estimate = useMemo(() => publicEstimateRequest({ countrySlug, verticalSlug, plantCount }), [countrySlug, verticalSlug, plantCount])
  if (route.kind === 'NOT_FOUND' || (route.kind === 'STATIC' && !enterpriseRoute)) return <section className="market-route"><div className="container"><h1>Page not found</h1><p>This page is unavailable.</p><a href="/">Return to RUDRAYAMX</a></div></section>
  const industry = route.kind === 'VERTICAL' ? industryBySlug(route.vertical.slug) : null
  if (industry) return <section className="market-route"><div className="container"><p className="section-label">Industry discovery</p><h1>{industry.name} Manufacturing Operations</h1><p>{industry.shortDescription}</p>{industry.solution && <><h2>Operational challenge</h2><p>{industry.solution.pain}</p><h2>Plant-to-office workflow</h2><p>{industry.solution.coordination}</p><h2>Production intelligence</h2><p>{industry.solution.intelligence}</p><h2>Company Office coordination</h2><p>Bring operational context, workflow ownership and reviewed actions into Company Office. Plant execution remains within role-governed manufacturing workflows.</p></>}<h2>Workflows to explore</h2><ul>{industry.workflows.map(x => <li key={x}>{x}</li>)}</ul><h2>Relevant platform modules</h2><div className="market-capabilities">{industry.modules.map(x => <span key={x}>{x}</span>)}</div><h2>Implementation path</h2><p>Discover workflows → agree scope and integrations → configure roles and records → validate with your team → complete documented UAT → review production release.</p><h2>Start with your requirements</h2><ul>{industry.discoveryQuestions.map(x => <li key={x}>{x}</li>)}</ul><p>Regulatory requirements, integrations, acceptance testing and delivery scope are agreed separately. No industry certification or customer adoption is claimed.</p><a className="btn btn-primary" href="#contact">Request Enterprise Demo</a></div></section>
  if (enterpriseRoute) return <section className="market-route enterprise-route" aria-labelledby="enterprise-route-title">
    <div className="container">
      <p className="section-label">{enterpriseRoute.eyebrow}</p>
      <h1 id="enterprise-route-title">{enterpriseRoute.title}</h1>
      <p className="enterprise-route-summary">{enterpriseRoute.summary}</p>
      <div className="enterprise-route-grid">{enterpriseRoute.sections.map((section) => <article key={section.title}><h2>{section.title}</h2><p>{section.body}</p></article>)}</div>
      <a className="btn btn-primary" href="#contact">Request Demo</a>
    </div>
  </section>
  const title = route.kind === 'MARKET_CELL' ? `${route.vertical.name} manufacturing operations for ${route.country.name}` : route.kind === 'VERTICAL' ? `${route.vertical.name} manufacturing operations` : route.kind === 'COUNTRY' ? `Manufacturing operations in ${route.country.name}` : 'Global manufacturing operations platform'
  return <section className="market-route" aria-labelledby="market-title">
    <div className="container">
      <p className="section-label">Global RudrayamX coverage</p>
      <h1 id="market-title">{title}</h1>
      <p>Configure production, quality, traceability, inventory, equipment and operational workflows within the explicitly supported product scope. Customer UAT, integrations and implementation prerequisites remain part of delivery.</p>
      <div className="market-capabilities">{capabilities.map((item) => <span key={item}>{item}</span>)}</div>
      <h2>International discovery: 14 countries, five priority industries</h2>
      <div className="market-links" aria-label="Industry routes">{WAVE1_VERTICALS.map((item) => <a key={item.slug} href={`/industries/${item.slug}`}>{item.name}</a>)}</div>
      <div className="market-links" aria-label="Country routes">{WAVE1_COUNTRIES.map((item) => <a key={item.slug} href={`/countries/${item.slug}`}>{item.name}</a>)}</div>
      <p>Wave 1 covers 70 country–industry discovery combinations. These describe product evaluation scope, not local customers, offices or proven market demand.</p>
      <h2>International implementation, agreed with your team</h2>
      <p>Start with a remote manufacturing discovery and scoped demonstration. Review plant workflows, data ownership, access roles, integration requirements, language needs and deployment constraints before agreeing an implementation plan.</p>
      <p>Configuration and data validation lead into role-based training and documented UAT. Production release requires reviewed acceptance evidence; a discovery request does not confirm a meeting or deployment.</p>
      <div className="market-links"><a href="/security">Security and governance</a><a href="/manufacturing-os">Product architecture</a><a href="?intent=demo#contact">Request Enterprise Demo</a></div>
      <h2>Commercial estimate request</h2>
      <div className="estimate-grid">
        <label>Country<select value={countrySlug} onChange={(event) => setCountrySlug(event.target.value)}>{COUNTRIES.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
        <label>Vertical<select value={verticalSlug} onChange={(event) => setVerticalSlug(event.target.value)}>{VERTICALS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
        <label>Plants<input type="number" min="1" max="1000" value={plantCount} onChange={(event) => setPlantCount(event.target.value)} /></label>
      </div>
      <p className="estimate-result">Market cell: {estimate.marketCellId}. Pricing version: {PRICING_VERSION}. A public estimate is provided only after scoped discovery; internal floor, margin and approval rules are never exposed.</p>
      <h2>Persona-aware discovery</h2>
      <div className="market-links">{personas.map((item) => <span key={item}>{item}</span>)}</div>
      <a className="btn btn-primary" href="#contact">Request a governed demo</a>
    </div>
  </section>
}
