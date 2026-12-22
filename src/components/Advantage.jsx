import React from 'react'
import './Advantage.css'

const Advantage = () => {
  const advantages = [
    {
      number: '01',
      title: 'Discovery and Plant Assessment',
      description: 'Document current processes, constraints, roles and readiness',
    },
    {
      number: '02',
      title: 'Solution and Company Office Setup',
      description: 'Define governed scope, organization, access and delivery controls',
    },
    {
      number: '03',
      title: 'Plant and Master-data Setup',
      description: 'Configure reviewed lines, machines, shifts, products and materials',
    },
    {
      number: '04',
      title: 'Training, UAT and Bounded Pilot',
      description: 'Validate roles and workflows before controlled production use',
    },
    {
      number: '05',
      title: 'Go-live, Hypercare and Support',
      description: 'Monitor adoption, resolve issues and govern future expansion',
    },
  ]

  return (
    <section className="advantage">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Client delivery</div>
          <h2>A Reviewed Path from Discovery to Go-live</h2>
          <p>RudrayamX provides implementation, training and managed support alongside the platform.</p>
        </div>

        <div className="advantage-list">
          {advantages.map((item, idx) => (
            <div key={idx} className="advantage-item" style={{ '--item-delay': `${idx * 0.1}s` }}>
              <div className="advantage-number">{item.number}</div>
              <div className="advantage-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantage
