import React from 'react'
import './Trust.css'

const Trust = () => {
  const trustPoints = [
    {
      title: 'Explicit Operating Scope',
      description: 'Client, company, office and plant boundaries are treated as authoritative',
    },
    {
      title: 'Controlled Access and Rollout',
      description: 'Authentication, capabilities, audit and feature governance fail closed',
    },
    {
      title: 'Implementation Partnership',
      description: 'Consulting, training, bounded pilots, hypercare and ongoing support',
    },
  ]

  return (
    <section id="trust" className="trust">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Security and governance</div>
          <h2>Designed for Controlled Manufacturing Operations</h2>
          <p>Access, rollout and operational evidence remain explicit throughout delivery.</p>
        </div>

        <div className="trust-content">
          {trustPoints.map((point, idx) => (
            <div key={idx} className="trust-card" style={{ '--card-delay': `${idx * 0.1}s` }}>
              <div className="trust-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <path d="M22 4L12 14.01l-3-3"/>
                </svg>
              </div>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trust
