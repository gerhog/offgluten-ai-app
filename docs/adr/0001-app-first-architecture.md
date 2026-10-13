# ADR 0001: Dedicated app-first product architecture

- Status: accepted
- Date: 2026-10-13

## Context

Offgluten began as a Tilda-embedded prototype. Authentication, entitlements, durable memory, attachments, and future billing require a coherent application backend.

## Decision

The AI product lives in a dedicated Next.js application deployed on Vercel. Tilda remains a marketing/content surface.

## Consequences

- The application owns user identity and product access.
- Product logic must not be rebuilt inside Tilda or n8n.
- Existing Tilda-first notes are historical unless explicitly reaccepted.
