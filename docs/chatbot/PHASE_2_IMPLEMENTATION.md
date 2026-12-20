# Phase 2: RudrayamX Discovery Assistant

## What works now

- A global, responsive `RudrayamX Discovery Assistant` launcher is available in the app shell.
- The UI follows the active website locale, including Arabic RTL direction and the other nine enabled locales.
- The panel supports light and dark themes, reduced motion, keyboard focus, Escape-to-close, focus return, and touch-sized controls.
- The assistant provides deterministic, source-grounded answers from `KNOWLEDGE_INVENTORY.json` and `src/data/chatbotPolicy.js`.
- Quick actions cover industry context, Packaging MES, production and traceability, ERP/current systems, manufacturing discovery, and specialist contact.
- Responses include an internal source link when the inventory has a relevant page or section.
- Unknown and sensitive questions receive a qualified response and human-review guidance.
- A guided discovery flow asks optional context questions one at a time: industry, country/region, role, plant count, current systems, primary challenge, interested modules, and timeline.
- The assistant creates an in-memory discovery summary with edit, clear, prefill, and specialist actions.
- Prefill dispatches only a local browser event to the existing Contact component. It fills matching fields without submitting the form.
- “Talk to a specialist” safely scrolls to `#contact` using the existing scroll helper.
- Copy, helpful, and not-helpful message actions remain local to the browser session.

## What the assistant can say

Only owner-reviewable public inventory content is available to the deterministic responder. Approved topics are:

- Company Office
- Packaging MES
- Industrial Intelligence
- Manufacturing planning, production, quality, inventory, warehouse, and traceability context
- The fifteen public industry contexts
- Discovery, setup, training, UAT, bounded pilot, go-live support, and hypercare as qualified delivery stages
- The current Contact and discovery process

Responses preserve the qualification: **Exact scope is reviewed during discovery.**

Named ERP/vendor questions receive a technical-review response. Industry questions stay contextual and do not claim certification, performance, ROI, savings, yield, or customer outcomes. Pricing, legal, privacy, security, certification, compliance, AI autonomy, client data, and live-deployment questions are routed to human review.

## What it cannot do

- It is not an unrestricted LLM and does not call an AI provider.
- It does not use an API key, CRM, webhook, email service, WhatsApp, ticket system, analytics request, or external notification.
- It does not create, submit, forward, or claim a lead, enquiry, ticket, message, or notification.
- It does not submit the Contact form. The current Contact source continues to state that submission integration is pending.
- It does not promise pricing, quotes, discounts, invoices, payment terms, contracts, ROI, savings, results, dates, SLAs, certifications, compliance, security posture, integrations, or deployment status.
- It does not collect name, business email, phone, credentials, private documents, tenant data, client data, or other contact information during the guided questions.
- It does not persist a transcript or discovery answers in `localStorage`.

## Why forwarding is disabled

The current repository has no approved chatbot backend, CRM API contract, lead destination, owner-routing mechanism, retention policy, or notification integration. Forwarding is therefore disabled so the UI cannot imply that a human or system received anything.

## Phase 3 requirements

Before any forwarding or production assistant behavior is enabled, Phase 3 needs:

1. A secure backend with authentication, authorization, secret management, request validation, error handling, and abuse controls.
2. An approved CRM/API contract, including field mapping, duplicate handling, retries, timeout behavior, and failure messaging.
3. Explicit owner routing for Sales, Demo, Manufacturing Discovery, Support, Security, Billing, Privacy, Careers, and Partnerships.
4. Approved consent wording that explains what is collected, why it is collected, where it goes, and when it is forwarded.
5. Retention, deletion, access, export, and privacy-request rules.
6. Rate limits, bot/abuse prevention, audit boundaries, and security review.
7. Owner approval for every knowledge item and every language used in chatbot replies.
8. A production test plan that proves no duplicate submissions, no secret exposure, safe failure behavior, correct RTL behavior, and correct Contact prefill.

