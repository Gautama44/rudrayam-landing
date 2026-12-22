import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <div className="section-label">About RudrayamX</div>
          <h2>Manufacturing Digital Transformation, Delivered End to End</h2>
          <p>Enterprise software, implementation, training and managed support</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>One operating model from company office to shop floor</h3>
            <p>
              RUDRAYAMX PRIVATE LIMITED builds and implements governed enterprise
              software for manufacturing companies. Packaging manufacturing is
              our current primary market focus.
            </p>
            <p>
              RudrayamX combines Company Office management, plant operations,
              production execution, quality, inventory, warehouse, traceability,
              reporting and SOP knowledge with a structured client-delivery process.
            </p>

            <div className="about-highlights">
              <div className="highlight">
                <div className="highlight-icon">🏭</div>
                <h4>Multi-company, Multi-plant</h4>
                <p>Tenant, company, office and plant boundaries are explicit.</p>
              </div>
              <div className="highlight">
                <div className="highlight-icon">🔐</div>
                <h4>Governed Access</h4>
                <p>Role, capability, audit and controlled rollout are built into the operating model.</p>
              </div>
              <div className="highlight">
                <div className="highlight-icon">⚡</div>
                <h4>Operational Visibility</h4>
                <p>Source-backed dashboards, records, workflow and reports.</p>
              </div>
              <div className="highlight">
                <div className="highlight-icon">🚀</div>
                <h4>Implementation Support</h4>
                <p>Discovery, setup, training, pilot, go-live and hypercare.</p>
              </div>
            </div>
          </div>

          <div className="about-timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Company Office</h4>
                <p>People, roles, offices, workflows and knowledge</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Plant Operations</h4>
                <p>Lines, machines, shifts, materials and execution</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Quality and Traceability</h4>
                <p>Controlled checks and product history</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Reports and Audit</h4>
                <p>Operational evidence for reviewed decisions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
