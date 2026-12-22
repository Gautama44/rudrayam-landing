import React from 'react'
import './Products.css'

const Products = () => {
  const products = [
    {
      id: 1,
      icon: '🏢',
      name: 'Company Office',
      description: 'Digital management for companies, offices, people and governed workflows',
      color: 'primary',
      features: [
        'Company and office management',
        'Departments and employee access',
        'Roles and capabilities',
        'Notifications and workflows',
        'Reports and audit',
        'SOP and Knowledge management',
      ],
    },
    {
      id: 2,
      icon: '📦',
      name: 'Packaging Manufacturing MES',
      description: 'Packaging-focused planning, execution, quality and material control',
      color: 'secondary',
      features: [
        'Planning and scheduling',
        'Products, materials and specifications',
        'Lines, machines and shifts',
        'Production execution and quality',
        'Inventory and warehouse',
        'Dispatch preparation and traceability',
      ],
    },
    {
      id: 3,
      icon: '🧠',
      name: 'Industrial Intelligence',
      description: 'Source-governed research, Knowledge Graph and advisory intelligence foundations',
      color: 'accent',
      features: [
        'Approved-source governance',
        'Company research profiles',
        'Opportunity and fit signals',
        'Evidence lineage and citations',
        'Human review before Lead creation',
        'AI advisory disabled until approved',
      ],
    },
    {
      id: 4,
      icon: '🧭',
      name: 'Implementation and Managed Support',
      description: 'A reviewed delivery path from discovery to sustained adoption',
      color: 'primary',
      features: [
        'Plant and process assessment',
        'Solution and master-data design',
        'Company and plant setup',
        'User training and UAT',
        'Bounded production pilot',
        'Go-live, hypercare and support',
      ],
    },
  ]

  return (
    <section id="products" className="products">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Platform</div>
          <h2>Solutions for Manufacturing Growth</h2>
          <p>Company management, Packaging MES, governed intelligence and implementation support delivered through one platform.</p>
        </div>

        <div className="products-grid">
          {products.map((product, idx) => (
            <div key={product.id} className="product-card" style={{ '--card-delay': `${idx * 0.1}s` }}>
              <div className="product-header">
                <div className={`product-icon color-${product.color}`}>{product.icon}</div>
                <div className="product-badge">Enterprise</div>
              </div>
              
              <h3>{product.name}</h3>
              <p className="product-description">{product.description}</p>
              
              <div className="product-features">
                <div className="features-label">Capabilities</div>
                <ul>
                  {product.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="product-cta">
                <a href="#contact" className="learn-more">Learn more →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
