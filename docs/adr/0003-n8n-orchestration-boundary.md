# ADR 0003: n8n is an AI orchestration layer

- Status: accepted
- Date: 2026-10-13

## Context

The live main workflow still contains legacy access and subscription-policy nodes from the prototype architecture.

## Decision

n8n owns AI routing, retrieval, model selection, extraction, prompt assembly, and response formatting. It does not own authentication, entitlements, billing state, trial accounting, or durable-memory persistence.

## Consequences

- Legacy policy nodes are technical debt and should be removed only after regression-safe verification.
- The app must enforce access before invoking n8n.
- n8n may return memory-update JSON, but the app owns validated write-back.
