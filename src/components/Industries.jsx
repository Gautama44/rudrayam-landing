import React from 'react'
import './Industries.css'
import { INDUSTRIES } from '../lib/industryContent'

const Industries = () => {
  const industries = INDUSTRIES

  return (
    <section id="industries" className="industries">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Industry explorer</div>
          <h2>15 Industries. Your Operational Context.</h2>
          <p>Explore workflows for your industry. Capability scope, regulatory requirements and implementation are reviewed with your team—not assumed.</p>
        </div>

        <div className="industries-grid">
          {industries.map((industry, idx) => (
            <div key={industry.slug} className="industry-card" style={{ '--card-color': '#2563eb', '--card-delay': `${idx * 0.05}s` }}>
              <h3><a href={`/industries/${industry.slug}`}>{industry.name}</a></h3>
              <p>{industry.shortDescription}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Industries
