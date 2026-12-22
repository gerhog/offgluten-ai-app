# Offgluten project memory

Last updated: 2026-12-22 (Package A+B draft PR #2 opened against main; runbook corrected; Preview safety confirmed; Production not deployed)
Status: canonical current-state index

This file is the persistent engineering memory for Offgluten. Read it before every project task and update it whenever verified implementation status, priorities, risks, or accepted architectural decisions change.

## Product

Offgluten is a Russian-first AI assistant for people dealing with celiac disease, gluten intolerance, gluten-free nutrition, diagnostics, hidden gluten, product safety, and practical daily decisions.

The current product direction is a unified custom Next.js website and authenticated application. Tilda is no longer part of the target architecture.

## Canonical architecture

- Frontend/backend: Next.js 15 App Router, React 19, TypeScript, Vercel.
- Application backend: Supabase for Auth, profiles, entitlements, durable memory, and private attachments.
- Retrieval backend: separate Supabase/Postgres project with pgvector.
- AI orchestration: n8n.
- Application code source of truth: GitHub repository `gerhog/offgluten-ai-app`, branch `main`.
- Flowise is not part of the architecture.
- Tilda is not part of the target architecture.

Responsibility boundary:

- App: identity, access control, trial usage, billing state, durable memory write-back, attachment ownership/lifecycle, chat UI.
- n8n: routing, retrieval, retrieval-quality checks, model selection, prompt assembly, extraction, answer formatting.
- Retrieval Supabase: knowledge records, embeddings, metadata filters, similarity RPC.

Target web structure:

- Public marketing, educational, knowledge-base, product, and future directory pages live in the same Next.js codebase.
- Authenticated assistant routes remain protected (`/chat`, `/app`, account and billing surfaces).
- Reuse the existing chat UI, Supabase Auth, API routes, durable memory, and attachment pipeline directly; do not embed the app through an iframe.
- Domain routing may use one primary domain with protected routes or a dedicated app subdomain, but both must share the same application contracts and source repository.

See `docs/adr/` for accepted architectural decisions.

## Verified repository state

Verified: 2026-10-13

- Local path: `offgluten-ai-app/`
- Branch: `main`
- HEAD: `1c350dfe77b03e01d3735a9a9e30ba33ef14968e`
- Local state at import: clean and aligned with `origin/main`.
- Latest commit: Safari/Enter handling for attachment-only messages.

## Verified live systems

Verified read-only on 2026-10-13. Live state must be rechecked before production changes.

### GitHub

- Repository: `gerhog/offgluten-ai-app`.
- Default branch: `main`.
- Repository visibility: public.
- Authenticated account has read and push access.

### Vercel

- Project: `offgluten-ai-app`.
- Project ID: `prj_ifgF7e8S0FVJCdU3piAbPt4MZJwP`.
- Plan: Hobby.
- Production deployment: READY / PROMOTED.
- Production commit: `1c350dfe77b03e01d3735a9a9e30ba33ef14968e`.
- Runtime baseline: Node.js 24.x.
- Expected environment-variable names are present; values are not documented here.

### Application Supabase

- Project ref: `gejsjbigwfzdpoephuix`.
- Verified tables: `profiles`, `user_memory`, `attachments`.
- Private Storage exists.
- RLS is enabled on the verified application tables and Storage.
- Production rows and uploaded files were not inspected during migration.

### Retrieval Supabase

- Project ref: `cezbjtpybmqlgksynwrs`.
- Project name: `Retrieval-test`.
- Region: `eu-west-1`.
- PostgreSQL: 17.
- Status at verification: ACTIVE_HEALTHY.
- Public tables include `documents`, `knowledge_chunks`, `knowledge_documents`.
- `documents` row count: 171.
- pgvector is enabled.
- RPC `match_documents_v2` exists.
- Accepted embedding baseline: `text-embedding-3-small`, 1536 dimensions.

### n8n

- Base URL: `https://n8n.offgluten.ru`.
- Main workflow: `h724YslVLnv7QFNfQtVCT`, name `Main workflow`, active, 38 nodes.
- Durable-memory workflow: `GfCl6woJZWTwjFr8`, live name `Offgluten Memory Update (draft)`, active, 9 nodes.
- The main workflow includes attachment routing, medical extraction, classification, retrieval-quality assessment, model-tier selection, and legacy access-policy nodes.
- Live workflow state supersedes the sanitized April snapshots in the migration archive.

## Confirmed implemented

- Authentication and protected application routes.
- Entitlement states: `trial`, `paid`, `beta`, `blocked`.
- Three-message registered-user trial and server-side access gate.
- Chat UI with responsive layout and Markdown rendering.
- Durable memory table, read/write helpers, bookkeeping, internal update endpoint, and active n8n update workflow.
- Separate pgvector RAG project with 171 accepted baseline records.
- Private attachment Storage, attachment records, RLS, pending/confirmed lifecycle, cleanup path, upload validation, ownership checks, signed URLs, and image attachment UI.
- Attachment-aware n8n processing and GPT-4o image extraction path.

## Known unfinished work

Priority order:

1. Finish attachment QA on 3-5 representative medical documents.
2. Test unreadable and blurred images; ensure honest low-confidence failure.
3. Remove obsolete attachment backward-compatibility branches only after QA.
4. Complete `trial -> exhausted -> upgrade -> paid/beta`.
5. Finish `/upgrade` as the real upgrade/paywall contour.
6. Add paid soft limits and token/cost budget protection.
7. Select and integrate billing.
8. Decide and implement the PDF/document path.
9. Add conversation history.
10. Build product scanning as a separate flow.
11. Design and implement the public Offgluten website in the existing Next.js codebase, replacing the former Tilda plan.

## Package A+B — security remediation release candidate (verified on Preview, NOT deployed to Production) — 2026-12-22

**Status: this branch (`release/package-a-b-production`, built from `main`) carries exactly the Package A+B security fix — nothing else.** It was assembled by checking out only six core files plus test infrastructure from the already-independently-reviewed `feat/package-b-n8n-webhook-auth` branch onto a fresh branch off `main`, specifically to avoid shipping ~8700 lines of unrelated public-site work (`feat/site-hero-preview` and everything built on top of it) in the same release as a security fix. Confirmed via `git diff origin/main..feat/package-b-n8n-webhook-auth --name-status`: of 69 changed files, only 6 touch application behavior (`src/app/api/chat/route.ts`, `src/app/api/internal/memory-update/route.ts`, and four new `src/lib/chat/*.ts` files); the other 63 are new, additive `/preview/*` site routes/components/assets that don't modify `middleware.ts`, `src/lib/chat/access.ts`, `src/lib/chat/attachments.ts`, or any pricing/auth code.

**What this closes:** `/api/internal/memory-update` currently in Production (verified live, see below) has **no authentication at all** — any caller can write arbitrary facts into any user's durable memory and trigger a billed n8n/OpenAI call, by `user_id` alone. This is the original, still-live vulnerability the whole Package A–G effort exists to fix.

**Verified independently before this release candidate existed:**
- Package A: implemented, 41 automated tests, verified on Vercel Preview including one real end-to-end exchange (`/api/chat` → internal endpoint → n8n → memory write) via a dedicated synthetic test account, safely rolled back.
- Package B: implemented, 17 automated tests, verified via a throwaway diagnostic workflow (proved n8n's built-in Header Auth rejects before any node runs) and real end-to-end exchanges through two protected *copies* of the live n8n workflows (never the live ones) — twice, in two separate sessions, both rolled back.
- Neither package has ever touched Production, `main`, or the live n8n workflows before now — this release candidate is the first time their combined code has been assembled for that purpose, and it has not been deployed.

**Live Production state, verified 2026-12-22 (not assumed):**
- Serving deployment `dpl_C77otnM2JdcjvoBEpTqsQL6Cdwch`, SHA `036991f` (the tip of `main` before any A/B work started), domain `offgluten-ai-app.vercel.app`.
- A plain unauthenticated `curl` to `offgluten-ai-app.vercel.app/api/internal/memory-update` with an empty body returned `{"ok":false,"error":"missing_required_fields"}` (HTTP 400) — **not** the `401 unauthorized` Package A's guard would return. This confirms the live endpoint has no secret check at all; it is the original code, not a Package A build silently missing its secret.
- The production domain itself is **not** gated by Vercel's own Deployment Protection — a plain unauthenticated request reached the app directly (redirected to `/login` by the app's own middleware, not a Vercel SSO page). This was verified empirically, not inferred from `ssoProtection.deploymentType: "all_except_custom_domains"` alone — the project's domains list shows only the one auto-assigned `*.vercel.app` domain, and Vercel's exemption evidently treats it as exempt in practice. This matters because Package A's code never sends the Vercel automation-bypass header outside `VERCEL_ENV==="preview"` — if Production *were* gated, the app's own internal call would be silently blocked at Vercel's edge regardless of `INTERNAL_MEMORY_UPDATE_SECRET` being correct, and nobody would notice until memory updates mysteriously stopped working.

See `docs/ops/package-a-b-production-cutover.md` for the full inventory, settings matrix, and cutover/rollback runbook. **Production has not been changed.**

### Draft PR opened — A+B verified on Preview; production release prepared, NOT deployed

**Status: draft PR #2 (`release/package-a-b-production` → `main`) open, not merged. Production, `main`, and the live n8n workflows remain unchanged.** PR: https://github.com/gerhog/offgluten-ai-app/pull/2. Candidate SHA `134b3d1` (code `962b072` + runbook `0a2abbc`/`134b3d1`).

**Runbook corrected per independent review before opening the PR** (see the runbook's own changelog note for detail): the two old production-target deployments were re-checked with full headers/body, not just HTTP status — they are **Vercel-SSO-gated**, not publicly reachable, correcting an earlier "live and reachable" claim that only looked at the `302` status code. The post-cutover memory end-state was corrected from "stays disabled" to "returns to normal enabled" (the kill switch is an emergency tool, not a default-off flag). The in-test "no other `user_memory` row changed" check was replaced with an attribution check, since real production traffic legitimately changes other rows once memory is re-enabled. Rollback language now distinguishes a pre-cutover "candidate" deployment from a post-cutover "confirmed protected release." Merge/deploy sequencing was added and confirmed via the Vercel project API: `productionBranch: main`, no deployment gate — merging this PR **will** auto-trigger a Production deploy, and n8n itself only changes via a separate manual step, never automatically. The owner confirmed Tilda/OpenClaw are decommissioned and don't block this release (no compatibility exception is made for them regardless, once Header Auth is live).

**PR composition, verified immediately before opening:** diffed against freshly-fetched `origin/main` (still `036991f`, unchanged) — 16 files, +1646/−60 (15 runtime/test files + the runbook). Scanned the full diff for secret-like strings (token prefixes, PEM headers) — none found.

**Preview safety for this exact branch, confirmed before push and re-confirmed after the env-var window closed:** pushing `release/package-a-b-production` necessarily auto-triggers one GitHub-webhook Preview deployment *before* branch-scoped env vars can be created (Vercel requires the branch to exist first — same structural limitation hit in Package A). That one deployment briefly ran with the project's shared (live-pointing) `N8N_WEBHOOK_URL`/`N8N_MEMORY_UPDATE_WEBHOOK_URL`, reachable only to this org's own Vercel-authenticated users (Preview is SSO-gated) during that window; no request was sent to it. Six Preview+branch-scoped vars were then added (`INTERNAL_MEMORY_UPDATE_SECRET`, `INTERNAL_APP_ORIGIN` = this branch's own confirmed alias, `MEMORY_UPDATE_DISABLED=true`, `N8N_SHARED_SECRET` = the existing Package B test secret reused, `N8N_WEBHOOK_URL`/`N8N_MEMORY_UPDATE_WEBHOOK_URL` overridden to the two deactivated protected test-copy paths), followed by one redeploy and a manual alias re-point (CLI deploys don't auto-receive the stable alias — confirmed again, same recurring gotcha). Final state, confirmed via `vercel env ls`: all six scoped to `Preview (release/package-a-b-production)` only — no Production secret was copied in, no test n8n workflow was activated.

**Remaining before merge (unchanged from the runbook's own blocker list):** Production `N8N_SHARED_SECRET`/`INTERNAL_MEMORY_UPDATE_SECRET`/`INTERNAL_APP_ORIGIN` still don't exist; the n8n-side cutover window is still unscheduled; the two old deployments and the Package A Preview are still not decommissioned (lower urgency now that they're confirmed SSO-gated, but still recommended). The PR body states explicitly: do not merge until Production config is prepared and the n8n cutover window is agreed.

## Known bugs and risks

- Short valid prompts such as `Льготы в России` and `Сопутствующие болезни` may be rejected by strict query classification.
- Email confirmation may still show a stale/invalid-link message after successful confirmation.
- `/forgot-password` may still be placeholder-level and needs live verification.
- Long-running chat requests have historically produced temporary errors; latency/reliability needs monitoring.
- PDF handling is placeholder-only.
- Main n8n workflow still contains legacy access-policy nodes and is a hybrid contour.
- Retrieval domain/region filtering is not confirmed end-to-end.
- Visible citation/Markdown cleanup may still need refinement.
- Uploaded medical documents must never be silently promoted into durable user memory.

## Medical safety invariants

- Do not diagnose.
- Prefer retrieval-grounded medical answers.
- Do not invent claims, laboratory values, or document content.
- State uncertainty and unreadability explicitly.
- Use a higher-trust model path for sensitive medical interpretation.
- If safe handling is unavailable, return a cautious limitation instead of silently falling back to a weaker path.

## Durable memory contract

- Durable memory is for `paid` and `beta` users.
- Default injected shape: compact `summary` plus structured `facts`.
- Do not use full chat history as the primary prompt-memory strategy.
- Allowed fact keys: `diagnosed_with`, `avoids`, `includes`, `prefers`, `diet_type`.
- Allowed categories: `medical`, `dietary`, `preference`.
- `includes` means a consistent dietary habit, not proof of medical tolerance or safety.

## Secrets and access

Temporary migration credentials are stored outside the repository under the workspace `.secrets/` directory, excluded by the workspace `.gitignore`, with file mode `600`.

Never copy secret values into this file, Git, logs, prompts, ADRs, or migration archives. Rotate all migration credentials before production handoff.

## Historical material

The OpenClaw migration archive is stored outside the repository at:

`../project-archive/openclaw-migration-2026-10-13/`

It contains memory notes, historical workflow snapshots, RAG source material, migrations, and handoff documents. Use it for provenance and history, not as proof of current live state.

## Memory update protocol

After any meaningful task, update this file when one or more of these changed:

- implementation moved between planned, in progress, and complete;
- a production fact was verified;
- architecture or product priority changed;
- a bug, risk, dependency, or deferred item was discovered or resolved;
- a new external system, project identifier, or contract became canonical.

For an architectural decision, also add or supersede an ADR under `docs/adr/`.

Every update must distinguish:

- verified in repository;
- verified live;
- planned;
- historical or unverified.
