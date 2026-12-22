const address = (localPart) => `${localPart}@rudrayam.com`

export const COMPANY_COMMUNICATIONS = Object.freeze({
  PUBLIC_GENERAL: Object.freeze({ email: address('info'), purpose: 'General public and company enquiries', publicVisibility: true }),
  SALES: Object.freeze({ email: address('sales'), purpose: 'Sales, discovery and demo enquiries', publicVisibility: true }),
  SUPPORT: Object.freeze({ email: address('support'), purpose: 'Support enquiries', publicVisibility: true }),
  BILLING: Object.freeze({ email: address('billing'), purpose: 'Billing enquiries', publicVisibility: true }),
  SECURITY: Object.freeze({ email: address('security'), purpose: 'Responsible security reports', publicVisibility: true }),
  PRIVACY: Object.freeze({ email: address('privacy'), purpose: 'Privacy and data-rights enquiries', publicVisibility: true }),
  LEGAL: Object.freeze({ email: address('legal'), purpose: 'Legal enquiries', publicVisibility: true }),
  CAREERS: Object.freeze({ email: address('careers'), purpose: 'Careers enquiries', publicVisibility: true }),
  PARTNERS: Object.freeze({ email: address('partners'), purpose: 'Partner enquiries', publicVisibility: true }),
  INTERNAL_ADMIN: Object.freeze({ email: address('admin'), purpose: 'Internal administration', publicVisibility: false }),
})

export const mailto = (identity, subject = '') => `mailto:${identity.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
