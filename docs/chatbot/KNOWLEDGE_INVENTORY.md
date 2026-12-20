# RudrayamX Chatbot Knowledge Inventory

Status: documentation-only inventory from the current English source. Every item is `needs-owner-verification`; this is not an approval to publish the claim through a chatbot.

## How to use this inventory

The English i18n source is the canonical wording baseline. Source data is rendered into homepage and detail routes. A chatbot may use an item only after the owner approves it in the checklist. Discovery language is intentionally preserved where the website says that scope, configuration, acceptance, or next steps are defined through discovery.

Every inventory item has the same review fields:

- Exact public wording
- Source file and route
- Claim type
- Owner status: `needs-owner-verification`
- Safe chatbot wording
- Prohibited promises
- Human escalation condition

The machine-readable version is [KNOWLEDGE_INVENTORY.json](./KNOWLEDGE_INVENTORY.json).

## 1. Company and positioning

| ID | Exact public wording | Source | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `company.positioning` | “One operating system” / “for manufacturing” / “and company” / “operations” | `src/components/Hero.jsx`, `/` | marketing | “RudrayamX presents a manufacturing and company-operations operating model.” | Do not call it a proven universal operating system or promise business results. | The visitor asks whether it replaces every existing system. |
| `company.hero-value` | “Connect Company Office, production, quality, inventory, warehouse, traceability, analytics and governed intelligence in one deliberate operating model.” | `src/components/Hero.jsx`, `/` | marketing | “The site describes a deliberate model connecting these operating areas.” | Do not claim live connectivity, real-time telemetry, or completed integration. | The visitor asks about a specific system or plant configuration. |
| `company.about` | “Enterprise software, implementation, training and managed support for modern manufacturing operations.” | `src/components/About.jsx`, `/` | marketing / delivery process | “RudrayamX describes software, implementation, training, and managed support for manufacturing operations.” | Do not promise that every service is currently available or included. | Any commercial, staffing, or support-SLA question. |
| `company.flagship` | “Packaging is our flagship vertical” | `src/components/About.jsx`, `src/components/Footer.jsx`, `/` | marketing | “Packaging is identified publicly as the flagship vertical.” | Do not imply exclusivity, market leadership, or customer results. | The visitor asks for customer references or market proof. |
| `company.differentiators` | “QR traceability, mobile operations, analytics and ERP integration preserved as modular capabilities.” | `src/components/About.jsx`, `/` | factual capability / marketing | “The site lists QR traceability, mobile operations, analytics, and ERP integration as modular capability areas.” | Do not claim a specific ERP, connector, certification, or deployment. | Ask a human to confirm the requested ERP or architecture. |

## 2. Platform and product modules

| ID | Exact public wording | Source | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `platform.company-office` | “Company Office connects the people, departments, approvals and knowledge that help an operating team make decisions around manufacturing work.” | `src/data/siteData.js`, `/solutions/company-office` | factual capability | “Company Office is described as a governed context for people, departments, approvals, and knowledge.” | Do not promise a specific HR, finance, or ERP feature. | The visitor requests a module list, demo, or integration detail. |
| `platform.packaging-mes` | “Packaging Manufacturing MES connects the planning and production context with quality, inventory, warehouse and dispatch workflows that need to stay visible together.” | `src/data/siteData.js`, `/solutions/packaging-mes` | factual capability | “Packaging Manufacturing MES is positioned around connected planning, production, quality, inventory, warehouse, and dispatch workflows.” | Do not claim certification, performance metrics, or a live MES deployment. | Product, UAT, implementation, or system-fit questions. |
| `platform.industrial-intelligence` | “Industrial Intelligence organizes approved evidence and research context so opportunity and fit signals can be reviewed by people before any next action is proposed.” | `src/data/siteData.js`, `/solutions/industrial-intelligence` | factual capability / governance | “Industrial Intelligence is described as evidence and research context subject to human review.” | Do not claim autonomous AI decisions, guaranteed leads, or guaranteed opportunity quality. | Any AI, data-source, lead, or automation request. |
| `platform.implementation-support` | “Implementation and Managed Support connects discovery, design, validation and support so the operating scope remains clear from the first assessment through ongoing review.” | `src/data/siteData.js`, `/solutions/implementation-support` | delivery process | “The public model covers discovery, design, validation, and support.” | Do not promise dates, staffing, SLAs, or a successful go-live. | Commercial scope, timeline, or support-level questions. |
| `platform.qr-traceability` | “QR Production and Traceability connects production identity, batch visibility and scan-ready events to the quality and dispatch evidence teams need to review.” | `src/data/siteData.js`, `/solutions/qr-traceability` | factual capability | “The QR solution is described around production identity, batch visibility, scan-ready events, and reviewed evidence.” | Do not promise a particular scanner, label standard, or traceability outcome. | Hardware, compliance, or plant-specific workflow questions. |
| `platform.mobile-operations` | “Mobile Operations extends relevant plant and warehouse workflows to the people and devices closest to the work, within a defined role and access model.” | `src/data/siteData.js`, `/solutions/mobile-operations` | factual capability | “Mobile Operations is positioned as role-scoped plant and warehouse workflow access.” | Do not claim device support, offline behavior, or mobile security certification. | Device, offline, identity, or security questions. |
| `platform.erp-cloud` | “ERP and Cloud Integration connects enterprise-system discovery with cloud infrastructure, analytics and a controlled approach to roles and security.” | `src/data/siteData.js`, `/solutions/erp-integration` | factual capability / discovery | “The site describes ERP and cloud work as a discovery-led integration discussion.” | Do not claim a named ERP connector or completed integration. | Every specific ERP, API, hosting, or security request. |

## 3. Manufacturing capabilities

| ID | Exact public wording | Source | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `capability.planning` | “Align demand, materials, capacity, lines and shifts before work starts.” | `src/data/siteData.js`, `src/components/Features.jsx`, `/` | factual capability | “Planning is described as aligning demand, materials, capacity, lines, and shifts.” | Do not promise forecast accuracy or optimization results. | The visitor asks for planning algorithms or ERP synchronization. |
| `capability.execution` | “Give teams a clear operating view from planned work through completion.” | `src/data/siteData.js`, `/` | factual capability | “Production execution is described as visibility from planned work through completion.” | Do not claim live status or guaranteed throughput. | Plant-specific execution or telemetry questions. |
| `capability.quality-traceability` | “Connect quality decisions, batch identity, QR events and evidence.” | `src/data/siteData.js`, `/` | factual capability | “Quality and traceability are described as connected decisions, identities, events, and evidence.” | Do not promise compliance, certification, or zero defects. | Regulated-quality or certification questions. |
| `capability.inventory` | “Coordinate materials, stock, warehouse movement and dispatch readiness.” | `src/data/siteData.js`, `/` | factual capability | “Inventory and warehouse workflows are described around materials, stock, movement, and dispatch readiness.” | Do not claim inventory accuracy or warehouse automation. | Warehouse, barcode, or stock-system details. |
| `capability.governance` | “Keep access, approvals, operating scope and audit evidence controlled.” | `src/data/siteData.js`, `/` | security / governance | “Governance is described as controlled access, approvals, scope, and audit evidence.” | Do not claim security certification or legal compliance. | Security review, audit, or compliance request. |
| `capability.reports-knowledge` | “Make reports, SOPs, research and operational knowledge useful to teams.” | `src/data/siteData.js`, `/` | factual capability | “Reports and knowledge are described as making operational information useful to teams.” | Do not promise a specific reporting catalog or knowledge accuracy. | Data-retention, document, or reporting requirements. |

## 4. Industry coverage

The site publishes 15 industry routes. Each summary is explicitly subject to discovery and configuration. The industry page is a capability-oriented context page, not a certification or outcome claim.

| ID | Route | Exact public wording / context | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `industry.fmcg` | `/industries/fmcg` | “High-volume, fast-moving operations depend on clear planning, consistent execution, quality evidence and reliable material movement across shifts and sites.” | factual context | “The FMCG page discusses planning, execution, quality evidence, and material movement.” | No volume, savings, or site-performance claim. | Industry fit or reference request. |
| `industry.packaging` | `/industries/packaging` | “Packaging operations bring together customer specifications, materials, production planning, batch identity and dispatch evidence across converting and finishing workflows.” | factual context | “The Packaging page discusses specifications, materials, planning, batch identity, and dispatch evidence.” | No claim that the visitor’s process is already supported. | Plant workflow or MES fit question. |
| `industry.automotive` | `/industries/automotive` | “Automotive manufacturing requires disciplined planning, repeatable execution, quality evidence and traceability across parts, processes, lines and shifts.” | factual context | “The Automotive page focuses on planning, execution, quality evidence, and traceability.” | No OEM, tier, certification, or customer claim. | Quality, traceability, or customer-specific request. |
| `industry.pharma` | `/industries/pharma` | “Pharmaceutical operations need carefully governed workflows for planning, production, quality decisions, material identity and documented operational evidence.” | factual context | “The Pharma page discusses governed workflows and documented operational evidence.” | No GxP, validation, compliance, or certification promise. | Any regulated-pharma or validation question. |
| `industry.medical` | `/industries/medical` | “Medical manufacturing combines production discipline, material and batch context, quality review and controlled evidence across the operating lifecycle.” | factual context | “The Medical page discusses production, material and batch context, quality review, and evidence.” | No medical-device compliance or certification claim. | Regulatory or quality-system questions. |
| `industry.food` | `/industries/food` | “Food manufacturing depends on dependable planning, material and batch context, quality workflows and clear movement from production to dispatch.” | factual context | “The Food page discusses planning, batch context, quality workflows, and dispatch flow.” | No food-safety certification or traceability guarantee. | Compliance, recall, or food-safety question. |
| `industry.chemical` | `/industries/chemical` | “Chemical operations require controlled planning, production records, material identity, quality decisions and access to the right evidence at the right stage.” | factual context | “The Chemical page discusses controlled planning, records, material identity, quality decisions, and evidence access.” | No hazardous-material, safety, or compliance claim. | Safety, regulatory, or process-control question. |
| `industry.steel-metal` | `/industries/steel-metal` | “Steel and metal operations coordinate raw materials, production sequences, quality evidence, inventory and dispatch across demanding plant workflows.” | factual context | “The Steel & Metal page discusses raw materials, sequencing, quality evidence, inventory, and dispatch.” | No production, yield, or safety result. | Plant or equipment integration question. |
| `industry.textile` | `/industries/textile` | “Textile manufacturing connects material preparation, planning, production, quality and finished-goods movement across multiple operating stages.” | factual context | “The Textile page discusses material preparation, planning, production, quality, and finished-goods movement.” | No quality or throughput guarantee. | Process-specific workflow question. |
| `industry.electronics` | `/industries/electronics` | “Electronics manufacturing benefits from clear work instructions, production execution, component context, quality evidence and controlled handoffs.” | factual context | “The Electronics page discusses instructions, execution, component context, evidence, and handoffs.” | No defect rate or compliance claim. | Component traceability or quality-system question. |
| `industry.plastic` | `/industries/plastic` | “Plastic manufacturing brings together material planning, production sequences, batch context, quality review and inventory movement across plant workflows.” | factual context | “The Plastic page discusses materials, production sequences, batch context, quality, and inventory.” | No material, sustainability, or output claim. | Material, plant, or inventory-system question. |
| `industry.paper` | `/industries/paper` | “Paper operations coordinate raw materials, production planning, quality decisions, roll or batch identity and movement through warehouse and dispatch.” | factual context | “The Paper page discusses raw materials, planning, quality, roll/batch identity, warehouse, and dispatch.” | No mill performance or product claim. | Roll tracking or plant-system question. |
| `industry.rubber` | `/industries/rubber` | “Rubber manufacturing requires a connected view of materials, batch processing, production execution, quality evidence and inventory movement.” | factual context | “The Rubber page discusses connected material, batch, execution, quality, and inventory context.” | No process or quality result. | Process-specific or compliance question. |
| `industry.semiconductor` | `/industries/semiconductor` | “Semiconductor operations depend on precise workflow context, material identity, quality review, controlled access and reliable evidence across stages.” | factual context | “The Semiconductor page discusses precise workflow context, identity, quality review, access, and evidence.” | No cleanroom, yield, or certification claim. | Specialized process or security question. |
| `industry.aerospace` | `/industries/aerospace` | “Aerospace manufacturing requires deliberate planning, controlled execution, material and part identity, quality evidence and clear approval context.” | factual context | “The Aerospace page discusses planning, controlled execution, identity, evidence, and approvals.” | No aerospace certification, customer, or safety claim. | Certification, export control, or customer-specific question. |

## 5. Delivery and implementation process

| ID | Exact public wording | Source | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `delivery.discovery` | “Discovery and Plant Assessment” | `src/data/siteData.js`, `/` | delivery process | “The first listed step is discovery and plant assessment.” | Do not promise a fixed discovery duration or deliverable. | Visitor asks to book or scope discovery. |
| `delivery.company-office` | “Solution and Company Office Setup” | `src/data/siteData.js`, `/` | delivery process | “The delivery list includes solution and Company Office setup.” | Do not promise a standard configuration. | Scope or implementation proposal. |
| `delivery.master-data` | “Plant and Master-data Setup” | `src/data/siteData.js`, `/` | delivery process | “The delivery list includes plant and master-data setup.” | Do not promise migration, completeness, or data quality. | Data migration or ownership question. |
| `delivery.uat-pilot` | “Training, UAT and Bounded Pilot” | `src/data/siteData.js`, `/` | delivery process | “Training, UAT, and a bounded pilot are listed as delivery stages.” | Do not promise UAT approval or pilot success. | Training, acceptance, or pilot scope. |
| `delivery.go-live` | “Go-live, Hypercare and Support” | `src/data/siteData.js`, `/` | delivery process | “Go-live, hypercare, and support are listed stages.” | Do not promise a go-live date, SLA, or support coverage. | Timeline, SLA, or staffing question. |
| `delivery.controlled-path` | “Implementation is staged so scope, data, training, acceptance and support remain visible.” | `src/components/Advantage.jsx`, `/` | delivery process | “The public approach is staged and keeps these areas visible.” | Do not promise a particular implementation outcome. | Any commitment request. |
| `delivery.discovery-boundary` | “Review the operating context, agree the next boundary, and document the decision before moving forward.” | `src/components/Advantage.jsx`, `/` | delivery process | “The site describes reviewing context and documenting decisions before moving forward.” | Do not state that a project is approved or contracted. | Commercial or contractual question. |

## 6. Security, governance, privacy, and legal statements

| ID | Exact public wording | Source | Route | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|---|
| `security.scope` | “Operating scope, access and rollout are deliberately reviewed with implementation partners.” | `src/components/Trust.jsx`, `/` | security / governance | “The site says scope, access, and rollout are reviewed.” | No security review completion or partner identity. | Security questionnaire or audit request. |
| `security.explicit-scope` | “Define what is in scope, which workflows are governed, and which decisions remain with the operating team.” | `src/components/Trust.jsx`, `/` | security / governance | “Scope and decision ownership are intended to be explicit.” | No claim of legal governance or compliance. | Legal, audit, or compliance question. |
| `security.controlled-access` | “Use role-based access, staged validation and bounded pilots before production release.” | `src/components/Trust.jsx`, `/` | security / governance | “The site describes role-based access, staged validation, and bounded pilots.” | No certification, penetration-test, or production-security claim. | Security review or technical architecture request. |
| `security.partnership` | “Pair platform capability with plant assessment, training, UAT, hypercare and support.” | `src/components/Trust.jsx`, `/` | security / delivery | “The public approach pairs platform work with assessment, training, UAT, support, and hypercare.” | No staffing or support guarantee. | Support terms or service-level request. |
| `legal.privacy` | “We collect information submitted through inquiry forms and information required to respond to a business request.” | `src/pages/LegalPage.jsx`, `/privacy` | legal | “The privacy page says inquiry information may be collected to respond to a business request.” | Do not give legal advice or expand the policy. | Privacy, access, deletion, or jurisdiction request. |
| `legal.retention` | “Information is used to review, respond to and support an inquiry. Retention and deletion are handled according to the approved business and legal process.” | `src/pages/LegalPage.jsx`, `/privacy` | legal | “Use, retention, and deletion follow the approved business and legal process described on the page.” | Do not promise a specific retention period. | Any deletion or data-rights request. |
| `legal.terms` | “Submitting an inquiry does not create an account, subscription, invoice, payment obligation or client relationship.” | `src/pages/LegalPage.jsx`, `/terms` | legal | “Submitting the form does not itself create an account, subscription, invoice, payment obligation, or client relationship.” | Do not interpret contract terms or make a commercial commitment. | Contract or legal interpretation. |
| `legal.responsible-use` | “Use the website and any provided materials lawfully and do not attempt to disrupt or misuse the service.” | `src/pages/LegalPage.jsx`, `/terms` | legal | “Visitors should use the website and materials lawfully.” | Do not threaten enforcement or give legal advice. | Abuse, security incident, or legal notice. |
| `legal.deletion` | “Email privacy@rudrayam.com with the subject ‘Data Deletion Request’.” | `src/pages/LegalPage.jsx`, `/data-deletion` | contact / legal | “The data-deletion page directs the requester to privacy@rudrayam.com with that subject.” | Do not confirm deletion or request sensitive data in chat. | Every deletion request. |
| `legal.verification` | “We may need to verify the request before deleting or restricting information.” | `src/pages/LegalPage.jsx`, `/data-deletion` | legal | “The site says request verification may be required.” | Do not collect identity documents through the chatbot. | Privacy owner review. |
| `legal.404` | “The requested RudrayamX page does not exist or may have moved.” | `src/pages/NotFound.jsx`, invalid route | factual site behavior | “That page was not found; I can point you to the homepage or a known route.” | Do not claim the content was deleted or moved. | If the visitor needs a missing private page. |

## 7. Contact, support, billing, careers, partners, and escalation routes

| ID | Exact public wording | Source | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `contact.sales` | `sales@rudrayam.com` | `src/components/Contact.jsx`, `src/components/Footer.jsx`, `/` | contact | “The public sales address is sales@rudrayam.com.” | Do not say a message was sent or received. | Visitor asks for sales follow-up. |
| `contact.information` | `info@rudrayam.com` | `src/components/Contact.jsx`, `/` | contact | “The public information address is info@rudrayam.com.” | Do not promise response time. | General information request needing a human. |
| `contact.security` | `security@rudrayam.com` | `src/components/Footer.jsx`, `/` | security / contact | “The public footer lists security@rudrayam.com for security contact.” | Do not triage an incident or request secrets in chat. | Security issue or vulnerability report. |
| `contact.form` | “Contact Sales / Request Demo” | `src/components/Contact.jsx`, `/#contact` | contact / CTA | “The site provides a Contact Sales / Request Demo form.” | Do not submit the form or claim backend delivery. | Visitor wants a human response or demo. |
| `contact.required` | “First name”, “Last name”, “Company name”, “Business email”, inquiry type, privacy acknowledgement, and human-response consent are required by current client validation. | `src/components/Contact.jsx`, `/#contact` | contact | “The form asks for basic identity, company, work email, inquiry type, and required consent.” | Do not say data is stored, routed, or processed by a backend. | Consent, privacy, or submission question. |
| `contact.optional` | Country, state/region, industry, role, plant count, company size, timeline, systems, request context, modules, phone, and marketing consent are optional in current form behavior. | `src/components/Contact.jsx`, `/#contact` | contact | “Additional business context is optional and helps make a discussion more relevant.” | Do not pressure the visitor or imply optional fields are required. | Privacy or data-minimization concern. |
| `contact.pending` | “Validation passed. Submission integration is pending; no message has been sent.” | `src/components/Contact.jsx`, `/#contact` | contact / factual behavior | “The current public form validates in the browser; the source says submission integration is pending.” | Never claim a lead, email, CRM record, ticket, or notification was created. | Any request to submit, schedule, or forward a lead. |
| `contact.billing` | No public billing route, price, plan, or payment flow is present in the inspected source. | `src/App.jsx`, `src/components/Footer.jsx`, routes | contact | “I could not find a public pricing or billing workflow in the current site.” | Never invent pricing, invoices, payment terms, or discounts. | Route to a human if the owner provides an approved billing contact. |
| `contact.careers` | No public careers route or careers contact is present in the inspected source. | route inventory and footer source | contact | “I could not find a public careers route in the current site.” | Do not invent openings or accept applications. | Human owner only after an approved route exists. |
| `contact.partners` | No public partner program or partner route is present in the inspected source. | route inventory and footer source | contact | “I could not find a public partner program in the current site.” | Do not promise partnership status or referral terms. | Human owner only after an approved route exists. |

## 8. Frequently asked questions and approved answers

| ID | Exact public question | Source | Type | Safe answer | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `faq.certified-solution` | “Does an industry page mean a certified solution?” | `src/App.jsx`, `/` | FAQ | “No certification is stated by the page; industry pages describe operating context and capabilities subject to discovery.” | Never claim certification or regulatory approval. | All certification questions. |
| `faq.existing-systems` | “Can we discuss existing ERP or plant systems?” | `src/App.jsx`, `/` | FAQ | “Yes, the site presents ERP and plant-system discussion as part of discovery, but the specific fit must be reviewed by a human.” | Do not claim a connector or compatibility. | Any named system or integration request. |
| `faq.submission` | “Does submitting an inquiry create an account or subscription?” | `src/App.jsx`, `/` | FAQ / legal | “The site says submitting an inquiry does not create an account, subscription, invoice, payment obligation, or client relationship.” | Do not add legal interpretation. | Contract or privacy questions. |
| `faq.security` | “How are security requirements addressed?” | `src/App.jsx`, `/` | FAQ / security | “The site describes role-based access, controlled scope, staged validation, bounded pilots, and review with implementation partners.” | Do not claim certification, penetration testing, or compliance. | Security questionnaire or incident. |
| `faq.engagement` | “Every engagement is reviewed with the manufacturing context, systems, operating scope and implementation requirements in view.” | `src/App.jsx`, `/` | FAQ / delivery process | “The public FAQ says engagements are reviewed in context before next steps.” | Do not promise that an engagement has been reviewed. | Visitor asks for a specific next step or commitment. |

## 9. CTA and lead-capture flows

| ID | Exact public wording | Source | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `cta.discovery` | “Book a Manufacturing Discovery” | `src/components/Hero.jsx`, `/#contact` | CTA | “You can use the Contact section to request a manufacturing discovery conversation.” | Do not book a meeting or confirm availability. | Scheduling or human follow-up. |
| `cta.demo` | “Request Enterprise Demo” / “Request Demo” | `src/components/Hero.jsx`, `src/components/Navbar.jsx`, `/#contact` | CTA | “The site offers a Request Demo path to the Contact section.” | Do not promise a demo, date, or product environment. | Demo request. |
| `cta.solution` | “Discuss this solution” | `src/pages/SolutionPage.jsx`, solution routes | CTA | “A solution page can lead visitors to the Contact section for discussion.” | Do not imply solution fit or proposal. | Solution-specific consultation. |
| `cta.industry` | “Discuss your {{industry}} operating model” | `src/pages/IndustryPage.jsx`, industry routes | CTA | “An industry page invites discussion of that industry’s operating model.” | Do not promise industry outcomes or readiness. | Industry-specific discovery. |
| `cta.consent` | “I consent to a human response about this inquiry. Submission does not create an account, subscription, invoice, payment or client relationship.” | `src/components/Contact.jsx`, `/#contact` | legal / contact | “The form asks for explicit consent to a human response and states that submission creates no account or payment obligation.” | Do not claim the consent was recorded or response sent. | Consent withdrawal or privacy request. |

## 10. Languages and localization coverage

The source enables these public locales in `src/i18n/locales.js`: English (`en`), Hindi (`hi`), Arabic (`ar`, RTL), Simplified Chinese (`zh-CN`), Japanese (`ja`), Korean (`ko`), German (`de`), French (`fr`), Spanish (`es`), and Brazilian Portuguese (`pt-BR`). English is the canonical source baseline for this inventory. Translation completeness and wording still require owner review before chatbot use.

| ID | Exact public wording / source fact | Source | Type | Safe chatbot wording | Do not promise | Escalate |
|---|---|---|---|---|---|---|
| `localization.coverage` | Locale metadata lists ten enabled locales; Arabic direction is `rtl`, the others are `ltr`. | `src/i18n/locales.js` | factual site behavior | “The site exposes ten language options, with Arabic using RTL layout.” | Do not claim equal translation quality, legal equivalence, or language-specific support. | Native-language quality or policy interpretation. |

## Confirmed public information vs. discovery-only vs. unverified

### Confirmed public information

The website source explicitly contains the wording and routes listed above. “Confirmed” here means present in source, not owner-approved for chatbot use. Every item remains `needs-owner-verification`.

### Discovery-required statements

The following must remain discovery language: implementation scope, configuration, acceptance criteria, integration fit, plant assessment, master-data setup, UAT, pilot boundaries, go-live timing, hypercare, support scope, security design, and any industry-specific workflow. The site repeatedly says these are defined or reviewed through discovery.

### Unverified or ambiguous claims

The following are not supported by the inspected source and must not be inferred: customers, case studies, ROI, savings, uptime, performance, production metrics, certifications, compliance, named ERP connectors, APIs, hosting details, AI autonomy, security certifications, pricing, contracts, billing, careers, partner programs, response times, SLAs, staffing, and lead-routing destinations.

### Never claim without explicit owner approval

Never claim that a submission was sent, a lead was created, a human has been notified, a meeting is booked, a demo is ready, an integration exists, a system is certified, a result is guaranteed, or a legal/security requirement is satisfied.

