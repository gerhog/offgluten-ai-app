# ADR 0004: Unified Next.js website without Tilda

- Status: accepted
- Date: 2026-10-13

## Context

Tilda was originally retained as a marketing and content surface while the authenticated assistant lived in a separate Next.js application. Maintaining two frontends would duplicate navigation, branding, analytics, SEO, deployment, and integration work.

## Decision

Remove Tilda from the target architecture. Build the public Offgluten website and the authenticated AI product in the existing Next.js codebase.

The existing assistant should be reused as native routes and components, not embedded through an iframe.

## Consequences

- Existing Supabase Auth, `/api/chat`, durable memory, attachments, and access gating remain reusable.
- Public pages and protected application routes share one design system and repository.
- The project needs a content/SEO architecture and a migration plan for any useful Tilda content.
- A final domain strategy must be selected: one primary domain with protected routes or a shared-code app subdomain.
