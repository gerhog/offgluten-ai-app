# ADR 0002: Separate Supabase project for retrieval

- Status: accepted
- Date: 2026-10-13

## Context

Application data and retrieval data have different lifecycles, access patterns, and operational risks.

## Decision

Keep application data in Supabase project `gejsjbigwfzdpoephuix` and RAG data in project `cezbjtpybmqlgksynwrs`.

## Consequences

- Application code should access retrieval through an abstraction rather than depending on pgvector internals.
- Credentials and migrations must remain project-specific.
- Production verification must check both projects independently.
