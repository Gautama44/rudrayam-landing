# RudrayamX Chatbot Owner Verification Checklist

## Approval rule

Every inventory item starts as `needs-owner-verification`.

**No chatbot answer may use a claim until it is marked approved.**

For each item in [KNOWLEDGE_INVENTORY.json](./KNOWLEDGE_INVENTORY.json), select one decision:

- [ ] Approved as written
- [ ] Needs correction
- [ ] Discovery-only
- [ ] Do not let chatbot mention it
- [ ] Needs legal/security review

## Feature and claim review

| Area | Inventory IDs / questions | Approved as written | Needs correction | Discovery-only | Do not mention | Legal/security review | Owner notes |
|---|---|---:|---:|---:|---:|---:|---|
| Company positioning | `company.positioning`, `company.hero-value`, `company.about` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Packaging flagship | `company.flagship`, `industry.packaging` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Company Office | `platform.company-office` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Packaging MES | `platform.packaging-mes` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Industrial Intelligence | `platform.industrial-intelligence` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Implementation and support | `platform.implementation-support`, `delivery.reviewed-path` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| QR traceability | `platform.qr-traceability` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Mobile operations | `platform.mobile-operations` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| ERP and cloud | `platform.erp-cloud` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Manufacturing capabilities | `capabilities.core-manufacturing` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| All 15 industries | `industry.coverage` and the 15 route pages | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Delivery stages | `delivery.*` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Governance and access | `security.access-governance`, `security.scope` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Privacy and deletion | `legal.privacy-and-deletion`, `legal.retention`, `legal.deletion` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Terms and no commitment | `legal.terms` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Contact behavior | `contact.form-pending`, `contact.required`, `contact.optional` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Sales and information routes | `contact.sales`, `contact.information` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Security route | `contact.security` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Billing | No public billing route found | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Careers | No public careers route found | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Partnerships | No public partner route found | [ ] | [ ] | [ ] | [ ] | [ ] | |
| FAQs | `faq.*` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| CTA behavior | `cta.*` | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Languages | `localization.coverage` | [ ] | [ ] | [ ] | [ ] | [ ] | |

## Dedicated owner decisions

### Live vs planned capabilities

| Decision | Owner answer |
|---|---|
| Which modules are live and demonstrable today? | |
| Which modules are planned, configurable, or discovery-only? | |
| Are QR, mobile, analytics, ERP, and cloud capabilities currently deployed anywhere? | |
| Which statements require a specific implementation assessment? | |

### Allowed ERP and integration statements

| Decision | Owner answer |
|---|---|
| Which ERP products may be named publicly? | |
| Are any connectors, APIs, import/export paths, or middleware supported? | |
| What may the chatbot say about cloud hosting and infrastructure? | |
| What must always be escalated to a technical human? | |

### Industry-specific claims

| Decision | Owner answer |
|---|---|
| Which industries have approved case studies or references? | |
| Are any certifications or regulated-workflow claims approved? | |
| Which industry wording is context-only and discovery-only? | |
| Are outcomes, volumes, yields, savings, or performance figures approved? | |

### Pricing statements

| Decision | Owner answer |
|---|---|
| Is any public pricing approved? | |
| Can the chatbot discuss packages, billing, invoices, or payment terms? | |
| Who owns commercial escalation? | |

### Security, compliance, and certification statements

| Decision | Owner answer |
|---|---|
| Which security controls are implemented and documented? | |
| Which certifications or compliance frameworks may be named? | |
| Who handles security questionnaires and incident reports? | |
| What information must never be collected in chatbot chat? | |

### AI and automation claims

| Decision | Owner answer |
|---|---|
| Is the future assistant allowed to describe itself as AI? | |
| Which research, advisory, or automation capabilities are approved? | |
| Must every recommendation be human-reviewed? | |
| Are lead creation, CRM writes, email, WhatsApp, or ticket actions approved? | |

### Lead forwarding and owner routing

| Decision | Owner answer |
|---|---|
| Is there an approved backend for Contact submissions? | |
| Which destination receives an approved lead? | |
| What consent wording is required before forwarding? | |
| What is the human response SLA, if any? | |

### Languages ready for chatbot replies

| Locale | Publicly enabled | Chatbot reply approved | Native reviewer assigned | Notes |
|---|---:|---:|---:|---|
| English (`en`) | [ ] | [ ] | [ ] | |
| Hindi (`hi`) | [ ] | [ ] | [ ] | |
| Arabic (`ar`) | [ ] | [ ] | [ ] | |
| Simplified Chinese (`zh-CN`) | [ ] | [ ] | [ ] | |
| Japanese (`ja`) | [ ] | [ ] | [ ] | |
| Korean (`ko`) | [ ] | [ ] | [ ] | |
| German (`de`) | [ ] | [ ] | [ ] | |
| French (`fr`) | [ ] | [ ] | [ ] | |
| Spanish (`es`) | [ ] | [ ] | [ ] | |
| Brazilian Portuguese (`pt-BR`) | [ ] | [ ] | [ ] | |

## Final approval gate

Before any chatbot is enabled:

- [ ] Every item intended for chatbot use is marked approved.
- [ ] Discovery-only items are labeled and cannot be used as promises.
- [ ] Legal and security items have completed the required review.
- [ ] Contact routing and consent behavior are implemented and tested by the owner.
- [ ] No chatbot answer may use a claim until it is marked approved.

