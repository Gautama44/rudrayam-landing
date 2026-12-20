# Phase 3: Real AI backend readiness

## Current state

Phase 2 remains a deterministic, client-side discovery assistant. It uses the approved knowledge inventory and policy module, asks guided questions, creates an in-browser discovery summary, and can prefill the existing Contact form without submitting it. There is no AI API, external network request, CRM connection, email, notification, ticket, or lead creation.

## Required backend architecture

Phase 3 should add a server-side endpoint behind the website. The browser must never receive an API key or call a model provider directly. The endpoint should authenticate and rate-limit requests, validate the request shape, and return short answers grounded in an approved RudrayamX retrieval index.

The knowledge index should contain only owner-approved public material and should return page/section citations with every answer. Retrieval should be separated from generation, with a conservative answer policy that refuses unsupported claims and routes uncertain, commercial, legal, privacy, security, compliance, and performance questions to human review.

## Safety and operations requirements

- Keep provider credentials and system prompts on the server.
- Defend against prompt injection in user text and uploaded documents.
- Redact or minimize personal information before model processing.
- Apply request, token, and abuse rate limits.
- Stream responses only after the server has validated the request and selected approved sources.
- Log operational errors without storing unnecessary conversation content.
- Add explicit consent before any CRM or owner-routing action.
- Define retention, deletion, export, and privacy-request handling before launch.
- Keep an auditable human-review queue for escalated discovery requests.
- Never allow model output to submit forms or trigger external actions automatically.

## CRM and owner routing contract

Before enabling forwarding, the owner must approve the field mapping, destination system, routing rules for Sales, Demo, Manufacturing Discovery, Support, Security, Billing, Privacy, Careers, and Partnerships, duplicate handling, failure handling, consent wording, and the visitor-facing confirmation. A failed forwarding request must never be presented as successful.

## Release gate

Phase 3 is not ready until the backend endpoint, approved retrieval corpus, citations, consent flow, retention/deletion rules, rate limits, security review, monitoring, and error-handling tests are documented and approved. The current assistant should remain in guided discovery mode until that gate is complete.
