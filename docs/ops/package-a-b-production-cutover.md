# Package A+B production cutover runbook

Status: **prepared, not executed**. Production has not been changed by this document or by preparing it. Every claim below is tagged `[confirmed via code]`, `[confirmed via API/settings]`, or `[not yet verified]` — do not treat an unmarked claim as verified.

Last verified: 2026-12-22.

## 1. Production inventory

### Current production release

- Domain: `offgluten-ai-app.vercel.app` — the project's own auto-assigned `*.vercel.app` domain, **not** a separately registered custom domain (the project's `domains` list contains exactly this one entry, `apexName: vercel.app`). `[confirmed via API]`
- Serving deployment: `dpl_C77otnM2JdcjvoBEpTqsQL6Cdwch`, SHA `036991f3ff6357f4c6cb32fd71dfc97235b04bc3` (`main` tip, predates any Package A/B work), confirmed both via the deployments API and by the `?dpl=` query param on the served page's own script tags. `[confirmed via API + live response]`
- **Deployment Protection does not gate this domain.** A plain unauthenticated `curl` to `/` returned a `307` redirect to `/login` with standard Vercel/Next.js headers (`server: Vercel`, `x-matched-path: /`) — the app's own middleware, not a Vercel SSO interstitial. This was checked empirically rather than inferred from `ssoProtection.deploymentType: "all_except_custom_domains"` alone, because it was not obvious in advance whether the project's own default domain counts as a "custom domain" for this exemption. `[confirmed via live response]` This matters directly: Package A's code never sends the Vercel automation-bypass header outside `VERCEL_ENV==="preview"` — if this domain *were* protected, the app's own internal call would be silently blocked at Vercel's edge regardless of any other config being correct.
- **The live `/api/internal/memory-update` has no authentication at all right now.** A plain unauthenticated POST with an empty body returned `{"ok":false,"error":"missing_required_fields"}` (HTTP 400) — the original, pre-Package-A body-validation error, not Package A's `401 unauthorized`. This is the live, currently-exploitable state of the vulnerability A+B exist to close. `[confirmed via live response; no data was written — an empty body never reaches Supabase in either the old or new code]`

### Webhook addresses actually in use

- `N8N_WEBHOOK_URL` (Production) = `https://n8n.offgluten.ru/webhook/openclaw-edit-chat` `[confirmed via vercel env pull --environment=production, Config type, not a secret]`
- `N8N_MEMORY_UPDATE_WEBHOOK_URL` (Production) = `https://n8n.offgluten.ru/webhook/offgluten-memory-update-draft-76962ec7` `[confirmed via vercel env pull --environment=production]`
- Both are also the Preview/Development-scoped values for every branch that doesn't override them (only `feat/package-b-n8n-webhook-auth`'s Preview overrides them, to point at the two protected test copies instead). `[confirmed via vercel env ls]`

### Active n8n workflows

| Workflow | ID | Path | Active | Credentials used |
|---|---|---|---|---|
| Main workflow | `h724YslVLnv7QFNfQtVCT` | `openclaw-edit-chat` | `true` | OpenAI (`d3DJCG04YoZoCJ20`), Supabase "Retrieval-v2" (`9DpKiFrDPZmjvASa`) |
| Offgluten Memory Update (draft) | `GfCl6woJZWTwjFr8` | `offgluten-memory-update-draft-76962ec7` | `true` | OpenAI (`d3DJCG04YoZoCJ20`) |

Neither has a Header Auth credential configured. `[confirmed via API, both workflows re-fetched fresh this session]`

### Known and possible consumers of the two live webhooks

**Confirmed consumer:**
- This Next.js app's own `/api/chat` and `/api/internal/memory-update` routes, on whichever deployment is currently aliased to Production or reachable at its own deployment URL.

**Possible consumers — reachable today, not confirmed to have actually called these URLs, but structurally able to:**
- **Two historical production-target Vercel deployments**, still live at their own unique URLs (not aliased to the domain, but not deleted): `dpl_6Gsp3rFNVxrjt1bZMA6aAV86Qefk` (`offgluten-ai-5gva9jxnk-offgluten.vercel.app`, SHA `1c350dfe`) and `dpl_rMnQEreRZtHSRFeeaSuARQHSmBPQ` (`offgluten-ai-64z2h7uhu-offgluten.vercel.app`, SHA `b29f9083`) — both returned `302` (live, not `404`) when checked. `[confirmed via API + live response]` Both predate Package A entirely — their own `/api/internal/memory-update` has no auth guard.
- **`fix/package-a-memory-update-auth`'s Preview deployment**, if still reachable: has Package A's code (so its *own* internal endpoint is guarded), but no branch-scoped override for `N8N_WEBHOOK_URL`/`N8N_MEMORY_UPDATE_WEBHOOK_URL` — it shares the live, unauthenticated paths. `[confirmed via vercel env ls — no override exists for that branch]`
- **Any local `next dev` run** — `N8N_WEBHOOK_URL` is scoped to Development too. `[confirmed via vercel env ls]`
- **`feat/package-b-n8n-webhook-auth`'s own Preview is NOT in this list** — it overrides both URLs to point at the (currently deactivated) test copies, never the live paths. `[confirmed via vercel env ls]`

**Unknown — explicit observability boundary, not asserted either way:**
- n8n's execution-list API exposes no caller IP or user-agent per execution (`mode: "webhook"` is the only source field) — there is no way to distinguish "the app called this" from "something else called this" from n8n's own telemetry. `[confirmed via API — checked one execution's full metadata]`
- Auditing the ~690 historical executions' actual payload content to look for non-app callers was **not done** — that would mean reading real users' message content, which this task explicitly excludes.
- The main chat webhook's path (`openclaw-edit-chat`) is named after the project's historical "OpenClaw" / Tilda-era system (see `PROJECT_MEMORY.md`'s historical-material pointer and ADR 0004, which only records the *decision* to drop Tilda, not confirmation that any old Tilda-side webhook configuration was actually decommissioned). **This cannot be checked from inside this repository or this Vercel/n8n/Supabase access — it would require checking the Tilda account directly.** Flagged as an open risk, not ruled out.

**What breaks when Header Auth is enabled on the live webhooks**, for each consumer above:
- This app, once redeployed with Package A+B code and `N8N_SHARED_SECRET` set: unaffected (sends the header).
- The two old production-target deployments and any Preview deployment without the new code/secret: their outgoing n8n calls start failing with `403` from n8n, which their own error handling turns into a generic `n8n_error`/`n8n_unavailable`/`service_unavailable` response — not a crash, but a real functional failure for anyone still hitting those specific URLs. This is **not** a security regression (if anything it closes their write path too, see §5), but it is a real behavior change worth being aware of before cutover.
- Any genuinely external/unknown caller: would start receiving `403` from n8n directly. Cannot be further characterized without the observability named above.

## 2. Release composition

- Current production SHA: `036991f` (`main` tip).
- Candidate branch `feat/package-b-n8n-webhook-auth` @ `0ab9f24` is **69 files changed, +8777/−61 lines** relative to `origin/main` — the overwhelming majority (63 files) is unrelated public-site work (`/preview/*` routes, `src/components/site/*`, brand images, private-preview ops tooling) inherited from `feat/site-hero-preview`, which this branch was built on top of. `[confirmed via git diff --stat / --name-status]`
- Verified the non-A+B files are purely **additive** (62 of 69 changed files are new; the only *modified* pre-existing files are `.env.local.example`, `.gitignore`, `AGENTS.md`, `PROJECT_MEMORY.md`, `package.json`, and the two Package A+B route files) — nothing touches `src/middleware.ts`, `src/lib/chat/access.ts`, `src/lib/chat/attachments.ts`, pricing/upgrade code, or the login/auth actions. `[confirmed via git diff --name-status]` So shipping the full branch would not silently change auth/pricing/attachment behavior — but it would still ship ~8700 lines of unreviewed-for-this-purpose site content in a security release, which is the kind of scope creep this step exists to catch.

**Decision: a separate, minimal release branch was prepared.** `release/package-a-b-production`, branched from `origin/main`, carries only:
`src/app/api/chat/route.ts`, `src/app/api/internal/memory-update/route.ts`, `src/lib/chat/{internalAuth,memoryUpdateTrigger,n8nAuth,n8nChatCaller}.ts`, `tests/{package-a,package-b}.test.ts`, `tests/register.cjs`, `tests/fakes/supabase-service.cjs`, `tsconfig.test.json`, plus the minimal necessary edits to `.env.local.example`, `.gitignore`, `package.json`, and a focused `PROJECT_MEMORY.md` addition (not a transplant of the accumulated site-work history). **15 files, +1505/−60 lines**, one commit (`962b072`), **not pushed**.

Verification run **on this exact clean branch** (not assumed from the prior branch's results, since the base differs):
- `npm run test:package-a` → 41/41 passed.
- `npm run test:package-b` → 17/17 passed.
- `npx tsc --noEmit` → clean (after clearing a stale `.next/types` directory left over from a different branch, which otherwise produces misleading "missing module" errors for routes that correctly don't exist here).
- `npm run build` → clean; routes list correctly excludes all `/preview/*` paths (they're not part of this branch) and includes exactly the app's real routes (`/`, `/chat`, `/login`, `/app`, `/upgrade`, `/forgot-password`, `/auth/callback`, `/api/chat`, `/api/internal/memory-update`, `/api/attachments/upload`, `/debug`).

**This is the recommended release candidate.** `feat/package-b-n8n-webhook-auth` itself should not be merged directly to `main` for this purpose — either merge `release/package-a-b-production` to `main` instead, or cherry-pick the same file set through whatever process this team normally uses for `main`.

## 3. Settings matrix (Production)

Read-only checks only; no secret values below, no credentials created or changed.

| Variable | Purpose | Needed environment | Current state |
|---|---|---|---|
| `INTERNAL_MEMORY_UPDATE_SECRET` | App-internal shared secret, `/api/internal/memory-update`'s own auth guard | Production | **Absent** — not set for Production (only exists scoped to the two Preview branches) `[confirmed via vercel env ls]` |
| `INTERNAL_APP_ORIGIN` | Trusted, non-request-derived destination for `/api/chat`'s internal call | Production — must be the real production origin (`https://offgluten-ai-app.vercel.app`), never a Preview alias | **Absent** for Production `[confirmed via vercel env ls]` |
| `MEMORY_UPDATE_DISABLED` | Sender-side kill switch | Production — must exist and be `true` at first deploy | **Absent** for Production (absent behaves as "not disabled" per `isMemoryUpdateDisabled()`, i.e. the opposite of the safe starting state this runbook requires — must be explicitly set) `[confirmed via vercel env ls]` |
| `N8N_SHARED_SECRET` | Header Auth value sent to both n8n webhooks | Production — **must be a fresh value**, distinct from the Package B *test* secret and from `INTERNAL_MEMORY_UPDATE_SECRET` | **Absent** for Production `[confirmed via vercel env ls]`. Not created this iteration. |
| `N8N_WEBHOOK_URL` | Main chat webhook destination | Production — must point at the real production path, never a test-copy path | **Present**, correct live path confirmed `[confirmed via vercel env pull, Config type]` |
| `N8N_MEMORY_UPDATE_WEBHOOK_URL` | Memory-update webhook destination | Production — same requirement | **Present**, correct live path confirmed `[confirmed via vercel env pull]` |
| Vercel Protection Bypass for Automation | Only relevant if Production ever becomes SSO-gated | Production | **Not applicable right now** — Production is not SSO-gated (§1); Package A's code correctly never sends this header outside Preview. If Production's protection posture ever changes, this assumption must be re-verified, not assumed. |

**How to create `N8N_SHARED_SECRET` safely when the time comes (not done now):** generate with `openssl rand -hex 32`, piped directly into `vercel env add N8N_SHARED_SECRET production --sensitive` via stdin (never as a literal shell argument, never echoed), and set the **identical** value as a *new* n8n Header Auth credential (header name `X-Offgluten-Internal-Key`) dedicated to Production — do not reuse the Package B test credential, and do not reuse `INTERNAL_MEMORY_UPDATE_SECRET`'s value. Record only the credential's *id and name* in `PROJECT_MEMORY.md`, never the value.

## 4. Step-by-step cutover runbook

Each step lists its own verification before proceeding. None of these have been executed.

1. **Freeze and record the pre-cutover state.** Note the current production deployment id (`dpl_C77otnM2JdcjvoBEpTqsQL6Cdwch`) and SHA (`036991f`) somewhere durable (already done, above) — this is the "nothing was touched" baseline, not a rollback target (see §5 on why it can't be used as one once Header Auth is live).
2. **Set all Production env vars before any build that's meant to enforce them**: `INTERNAL_MEMORY_UPDATE_SECRET` (fresh), `INTERNAL_APP_ORIGIN` = `https://offgluten-ai-app.vercel.app`, `MEMORY_UPDATE_DISABLED=true`, `N8N_SHARED_SECRET` (fresh, per §3). *Check:* `vercel env ls` shows all four scoped to Production, values Hidden/Config as appropriate — no values printed.
3. **Deploy the `release/package-a-b-production` code to Production.** *Check:* the new deployment's SHA matches the release branch's commit; `vercel env ls`/the deployment's own behavior confirms env vars were baked in (a deployment built *before* step 2 would not have them — same lesson as the Vercel automation-bypass secret in Package A).
4. **Confirm both senders are wired correctly — without any paid call:**
   - *Chat sender, live, free:* through a real authenticated session, send one message that Classify Query's own off-topic keyword list routes to `non_domain` (e.g. a joke/weather request) — this passes the app's own validation and `Resolve Access Policy`, reaches n8n, and gets answered by `Non-Domain Response` *before* `Supabase Vector Store`/`AI Agent` ever run. Confirm `200` and, via the n8n execution's run-data, that only the non-domain path ran. Repeat this exact probe again after step 6 (Header Auth enabled) — if it still succeeds unchanged, that's concrete proof the chat sender's header survived the cutover, with zero model/embedding cost either time.
   - *Memory-update sender, config-only (no live call yet):* confirm `INTERNAL_MEMORY_UPDATE_SECRET`/`N8N_SHARED_SECRET` are present in this exact deployment's environment, and rely on the already-passing local test suite (17 Package B tests) for the sender's *logic* correctness. **Be explicit that this is not yet live proof of behavior** — because the app's own body validation (`user_id`/`latest_turn.user_message`/`latest_turn.assistant_answer` all required) happens *before* the n8n-secret check, there is no equivalent "safe incomplete body" probe reachable through the app itself for this sender; a request complete enough to reach the n8n-call step is, by construction, complete enough to trigger a real paid call once it reaches n8n. Live proof of this sender specifically is deferred to step 7's single paid test — do not claim it's verified before then.
5. **Only after step 4's chat-sender check passes**, add the Header Auth credential (header `X-Offgluten-Internal-Key`, the Production `N8N_SHARED_SECRET` value) to both live workflow webhook trigger nodes. *Expect and accept a brief window of uncertainty around this exact moment* — n8n may re-register the webhook's internal route when the node's credentials are saved, and the task's own instruction is explicit: do not promise zero downtime here. *Check immediately after:* re-run the same non-domain chat probe from step 4 — if it still returns `200` with the same non-domain-only execution shape, the cutover window closed cleanly. If it fails, stop (see §5) before doing anything else.
6. **Verify the now-live Header Auth rejects bad/missing secrets**, using safe-incomplete-body probes sent *directly* to the two live webhook URLs (bypassing the app, exactly as done against the protected copies in prior Package B iterations) — no secret / wrong secret → `403`, zero new n8n executions; correct secret + incomplete body → `200`, one execution, validation-path nodes only, confirmed via run-data (not HTTP status alone).
7. **The one real, paid, end-to-end test** — separate and explicit, not implied by step 4 or 6: using the dedicated synthetic test account (already reserved from Packages A/B, not a real user), with its memory counter prepared and `MEMORY_UPDATE_DISABLED` temporarily set to `false` for this one exchange, send exactly one real message through the real, authenticated `/api/chat` on the live Production deployment. Expect exactly one main-model generation, one memory-update call, and the embeddings call the main workflow always makes for an on-topic message. Budget guidance **$0.50** for this single exchange (not a technical limiter — Package C's job). No retries: if it times out or errors, check the n8n executions and the test account's `user_memory` row for what actually happened before ever sending it again.
8. **Immediately after the one real test:** set `MEMORY_UPDATE_DISABLED` back to `true` for Production, redeploy, confirm the new build is the one actually serving traffic (alias check), reset the test account's `user_memory` to a clean baseline (summary null, facts empty, counter 0), and confirm no other `user_memory` row changed.

## 5. Rollback and stop conditions

**Stop before step 5 (Header Auth not yet enabled) if:** the chat-sender probe in step 4 doesn't show the header reaching n8n, or `vercel env ls` doesn't show all four new Production vars correctly scoped. **Consequence of stopping here: none** — the live webhooks are exactly as open as they are today; nothing has regressed. Fix forward (env vars or the deployment) and retry step 3/4; no special rollback procedure is needed because n8n hasn't changed yet.

**Stop after step 5 (Header Auth enabled) if:** the post-enable probe in step 5 fails, or real traffic starts erroring. **The pre-A+B production SHA (`036991f`) is explicitly NOT an acceptable rollback target once Header Auth is live** — that code never sends `N8N_SHARED_SECRET` at all, so reverting to it after n8n requires the header would not "undo" anything, it would cause a **complete chat/memory-update outage** (every call would get `403`'d by n8n), which is strictly worse than the current (open) state. Do not revert app code below the Package A+B baseline while n8n's Header Auth is live.

**The correct rollback target for this specific cutover is the deployment pinned in step 3/4** — i.e., the exact deployment ID that was already confirmed (chat-sender probe passing, env vars correct) *before* step 5 was executed. Record that deployment ID at that moment; "rollback" means re-aliasing Production to it, not redeploying from scratch. Because this is the *first* cutover, there is no separate, older "known-good A+B" deployment to fall back to — this freshly-verified one *is* the rollback target going forward, which is exactly why pinning it explicitly in step 3/4 (not just "the latest deploy") matters.

**If no verified target exists yet** (e.g. the very first deploy in step 3 itself fails before anything was confirmed): the fallback is an explicit, communicated temporary-unavailability window — the app's existing `temporary_error`/`service_unavailable` responses are the expected, acceptable degraded state while the deploy is fixed and retried. This is not a security rollback question at that point, just an ordinary failed-deploy recovery.

**Removing/disabling the n8n Header Auth credential is never a routine rollback step**, before or after cutover — it is the one thing this whole effort exists to avoid reopening. Only an explicit, in-the-moment decision by the project owner could justify it, and only as an absolute last resort.

**Old, pre-Package-A deployments (§1) require a separate decision, not covered by "n8n is now protected":** once Header Auth is live, those two old deployments' own outgoing calls to n8n will fail (`403`), which degrades their write path (their `validateN8nResponse` step can't succeed against a 403 response, so the Supabase write never happens) — but their own `/api/internal/memory-update` endpoint, and the historical `fix/package-a-memory-update-auth` Preview deployment's *outgoing* calls, remain reachable and unauthenticated in their own right. **Recommendation (not executed this iteration): explicitly decommission the two old production-target deployments** (`vercel rm`) once the new release is confirmed stable, and redeploy or decommission the `fix/package-a-memory-update-auth` Preview similarly. Do not rely on n8n's protection alone as a substitute for removing these addresses from service.

## Open blockers before this release can actually ship

1. **`N8N_SHARED_SECRET` for Production does not exist yet** — must be generated and set (§3) before step 2 can run; explicitly not done this iteration.
2. **The Tilda/OpenClaw legacy-caller question (§1) cannot be resolved from inside this repository's access** — needs someone with Tilda account access to confirm no old webhook configuration still points at `openclaw-edit-chat`.
3. **No one has yet decided whether `release/package-a-b-production` or a cherry-pick through another process is how this actually reaches `main`** — this runbook assumes one of those two paths but doesn't choose between them.
4. **The two old production-target deployments and the `fix/package-a-memory-update-auth` Preview have not been decommissioned** — they remain reachable throughout the cutover sequence above; §5's recommendation is not yet acted on.

None of these are "nice to have" — items 1 and 3 block step 2/3 outright; items 2 and 4 are real residual-risk gaps, not just polish.
