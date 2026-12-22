import { COMPANY_COMMUNICATIONS } from './companyCommunications.js'

export const PRIORITY_INDUSTRIES = Object.freeze(['Packaging', 'FMCG', 'Food', 'Pharma', 'Automotive'])

export const COMPANY_PROFILE = Object.freeze({
  legalName: 'RUDRAYAMX PRIVATE LIMITED',
  productName: 'RUDRAYAMX Manufacturing OS',
  description25: 'RUDRAYAMX builds a governed Manufacturing Operating System connecting production, quality, inventory, maintenance, traceability, analytics and company operations for modern industrial organizations.',
  description50: 'RUDRAYAMX PRIVATE LIMITED develops a Manufacturing Operating System for manufacturers and plant operators. The platform brings production workflows, quality, inventory, maintenance, traceability, analytics, Company Office and governed GYAN intelligence into one tenant-scoped operating environment, with implementation scope validated during discovery.',
  description100: 'RUDRAYAMX PRIVATE LIMITED develops RUDRAYAMX Manufacturing OS, an enterprise manufacturing technology platform for manufacturers, plant operators and industrial organizations. It connects production and shop-floor workflows with quality, inventory, maintenance, traceability, reporting, Company Office and governed GYAN intelligence. The current commercial focus spans Packaging, FMCG, Food, Pharma and Automotive, while the product architecture supports a wider manufacturing-vertical model. Deployments, integrations, security requirements and implementation scope are established through evidence-led discovery and customer validation. RUDRAYAMX does not present planning targets, modeled outcomes or prepared provider content as proven customer or market results.',
  boilerplate: 'RUDRAYAMX PRIVATE LIMITED is a manufacturing technology company building RUDRAYAMX Manufacturing OS for evidence-led, role-governed factory and company operations.',
})

export const TRUST_CONTROLS = Object.freeze([
  'Tenant-scoped company and plant boundaries',
  'Role and capability-based access controls',
  'Audit and evidence-oriented operating records',
  'Approval-controlled external actions',
  'Implementation and integration validation before production claims',
])

export const REVIEW_WORKFLOW = Object.freeze({
  neutralRequestRequired: true,
  incentivesAllowed: false,
  automaticPublicationAllowed: false,
  eligibility: Object.freeze(['IMPLEMENTATION_COMPLETED', 'UAT_COMPLETED', 'MEANINGFUL_PRODUCT_MILESTONE', 'SUPPORT_RESOLUTION', 'CUSTOMER_SUCCESS_REVIEW']),
  states: Object.freeze(['REVIEW_ELIGIBLE', 'REVIEW_REQUEST_PREPARED', 'FOUNDER_APPROVED', 'CUSTOMER_SUBMITTED', 'PROVIDER_VERIFIED']),
})

export const ENTERPRISE_ROUTES = Object.freeze({
  '/about': Object.freeze({
    eyebrow: 'Company profile',
    title: 'Manufacturing technology with explicit evidence boundaries',
    summary: COMPANY_PROFILE.description100,
    sections: Object.freeze([
      { title: 'Who we serve', body: 'Manufacturers, plant operators and industrial organizations evaluating governed digital operations.' },
      { title: 'Priority industries', body: PRIORITY_INDUSTRIES.join(', ') },
      { title: 'Media and partners', body: `Request the factual company profile through ${COMPANY_COMMUNICATIONS.PARTNERS.email}. No customer, award, certification or partnership claim is implied.` },
    ]),
  }),
  '/manufacturing-os': Object.freeze({
    eyebrow: 'Product architecture',
    title: 'RUDRAYAMX Manufacturing OS',
    summary: 'Unify production, quality, inventory, maintenance, traceability, operations, analytics and governed intelligence in one manufacturing operating environment.',
    sections: Object.freeze([
      { title: 'Plant operations', body: 'Production and shop-floor workflows, QR-driven execution, quality, materials, machinery and operational reporting.' },
      { title: 'MES execution', body: 'Coordinate production jobs and batches, work in progress, material records, quality checkpoints and traceability within configured plant workflows.' },
      { title: 'Company Office', body: 'Role-governed company operations, commercial readiness, approvals and evidence-aware management surfaces.' },
      { title: 'GYAN intelligence', body: 'Governed research, prioritization and preparation that keeps facts, hypotheses and missing evidence distinct.' },
    ]),
  }),
  '/security': Object.freeze({
    eyebrow: 'Trust center',
    title: 'Security and operational governance',
    summary: 'Security controls are designed for enterprise manufacturing environments and remain subject to deployment-specific validation. No certification is claimed on this page.',
    sections: Object.freeze([
      { title: 'Control principles', body: TRUST_CONTROLS.join(' · ') },
      { title: 'Data ownership and deployment review', body: 'Agree data ownership, access responsibilities, retention, export needs, hosting region and integration boundaries during enterprise discovery. Contractual and deployment-specific commitments require review.' },
      { title: 'Implementation governance', body: 'Define acceptance criteria, validate role permissions and operational records, document UAT evidence and approve production release with the responsible team.' },
      { title: 'Responsible disclosure', body: `Report a suspected security issue privately to ${COMPANY_COMMUNICATIONS.SECURITY.email}. Do not include credentials or sensitive production data in an initial message.` },
      { title: 'Privacy and legal', body: `Privacy requests: ${COMPANY_COMMUNICATIONS.PRIVACY.email}. Legal enquiries: ${COMPANY_COMMUNICATIONS.LEGAL.email}.` },
    ]),
  }),
  '/contact': Object.freeze({
    eyebrow: 'Contact RUDRAYAMX',
    title: 'Start with a reviewed manufacturing discovery',
    summary: 'Use the governed form below for a demo or sales request. Submission records an inquiry for human review; it does not create a customer, contract, payment or marketing subscription.',
    sections: Object.freeze([
      { title: 'General', body: COMPANY_COMMUNICATIONS.PUBLIC_GENERAL.email },
      { title: 'Sales and demos', body: COMPANY_COMMUNICATIONS.SALES.email },
      { title: 'Support', body: COMPANY_COMMUNICATIONS.SUPPORT.email },
    ]),
  }),
})

export const getEnterpriseRoute = (pathname) => ENTERPRISE_ROUTES[String(pathname || '').replace(/\/$/, '') || '/'] || null
