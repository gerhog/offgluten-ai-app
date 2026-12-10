# Offgluten project memory

Last updated: 2026-12-10
Status: canonical current-state index

This file is the persistent engineering memory for Offgluten. Read it before every project task and update it whenever verified implementation status, priorities, risks, or accepted architectural decisions change.

## Hero-c wired to the real miniapp (temporary bridge) — 2026-12-10

- **This is a temporary link from the static preview to the separately-deployed live miniapp, not a merge.** The preview's own backend, n8n, auth, and trial limits were not touched, and no API was added to the static export — see "confirmed repository state" note below. A full cross-check of AI answers through this path, latency measurements, and any decision about moving n8n are explicitly **out of scope** and remain a separate next task.
- Confirmed the real production address first, per explicit instruction not to guess it from the project name — see the new bullet under "### Vercel" above. New file `src/components/site/miniappLinks.ts` is the single source (`MINIAPP_URL`, `MINIAPP_CHAT_URL`, `MINIAPP_LOGIN_URL`) — no component hardcodes the domain.
- Six real navigation actions now point at `https://offgluten-ai-app.vercel.app` instead of the hero-c page's own local stub routes: `SiteHeader.tsx`'s "Ассистент" nav item and "Войти" button; `SiteFooter.tsx`'s "Ассистент" nav item; `HeroSection.tsx`'s "Спросить ассистента" (both the A/B and C action pairs); `FinalCtaSection.tsx`'s "Спросить ассистента"; `HelpCardsSection.tsx`'s (second-screen) assistant tile action. All are plain same-tab links (no `target="_blank"`, no query string, no token or personal data in the URL).
- Left unchanged, deliberately: the scanner/catalog/knowledge-base actions everywhere (still `/preview/scanner-soon`, `/preview/products-soon`, `/preview/knowledge-soon` — per explicit instruction, these keep their existing local preview stubs since neither the real scanner nor a real catalog/knowledge-base page exists yet in the live app either); the interactive demo buttons inside the third/fourth screens (`PersonalScanSection`, `EverydayQuestionsSection`) that reveal local inline demo text rather than navigating anywhere.
- **Follow-up (same day):** the judgment call below was overridden by explicit user instruction — `PhoneScanner.tsx`'s "Обсудить с ассистентом" button (inside the hero's scan-result mockup) is now also wired to `MINIAPP_CHAT_URL`, confirmed via live click-through (lands on the real app's `/chat`, same tab, no demo-block exception applies to it after all). Commit `6702ca6e5f5ef9bba837bd4f650608c69269f691`. The reasoning below is kept for history — this was the one spot initially left out of the pass, and now **all real assistant links on hero-c point at the live miniapp**, with no remaining exceptions.
- Original judgment call (now resolved above): `PhoneScanner.tsx` (the hero's scan-result mockup, inside the "Проверить продукт" demo) has its own real `<Link href="/chat">`-style button labeled "Обсудить с ассистентом" — a genuine navigation link, not a JS-only demo toggle. It was initially judged to be part of the hero's product-check *demonstration block* (explicitly out of scope: "Интерактивные примеры диалога и проверки продукта в демонстрационных блоках пока сохраняют своё локальное поведение") and left pointing at the local `/chat` stub — the user then confirmed the broader intent applied here too.
- Verified live (both in a local production build and against the deployed static preview): all six rewired links resolve to `https://offgluten-ai-app.vercel.app` (confirmed via DOM `href` inspection); clicked through "Войти" and two of the three "Спросить ассистента" instances in the same browser tab — both land on the real app's actual login page (screenshot captured: "Добро пожаловать", email/password fields, registration tab) since the real `/chat` route itself redirects an unauthenticated visitor to `/login` (this is the real app's own auth gate working correctly, not a broken link). No request was sent to the AI backend, per the task's own scope. Scanner/products/knowledge-base links confirmed unchanged (still local). No new horizontal overflow at 390px (the header's pre-existing, unrelated overflow at narrow widths is the only overflow present, matching prior sessions' findings).
- Completed and deployed by Claude: code SHA `6702ca6e5f5ef9bba837bd4f650608c69269f691` (includes the PhoneScanner follow-up above; the initial pass was `c91e0b0290acbddf301b25ba17b3494751364b5e`), active relative link `releases/20261210-6702ca6`; previous `20261210-c91e0b0` and older releases retained.

## Footer added — 2026-12-10

- Added the page footer below the eighth (final CTA) screen on the same hero C page: brand column (existing `public/brand/LOGO.png` + tagline), a "Сервис" nav, an "Offgluten" column, and a bottom copyright/legal row, plus the medical-disclaimer note. Built from a visual reference read directly from a separate local workspace (`.codex/visualizations/...offgluten-footer.html`), not embedded, no visualization-tooling scripts carried over. The reference's own mockup also showed a second copy of the final CTA above the footer for context only — **not ported**, since that CTA already exists as `FinalCtaSection`; only the `<footer>` itself was built. New component: `SiteFooter.tsx`, plain server component, no client JS.
- Width: no inner `max-width:1080px` wrapper — the footer's `.site-footer-main` and `.site-footer-bottom` sit directly in the outer `max-width:1360` / `64px`-padding shell, so its edges match the already-widened final-CTA surface rather than the narrower mid-page (screens 3–7) inner stage. Verified **exact** match at both breakpoints: `left:104/width:1232/right:104` at 1440px, `left:64/width:1152/right:64` at 1280px — both the CTA surface and the footer's main/bottom rows measured identically.
- Links only go to routes that already exist: "Ассистент" → `/chat`, "Сканер упаковки" → `/preview/scanner-soon`, "БГ продукты" → `/preview/products-soon`, "База знаний" → `/preview/knowledge-soon` — all four click-tested live, each lands on the correct existing page. **"О проекте", "Написать нам", "Политика конфиденциальности", and "Условия использования" have no agreed target and are deliberately NOT links** — rendered as plain muted `<span>` text (same convention `SiteHeader` already uses for its own not-yet-built nav items), not `href="#"` and not invented placeholder pages. Confirmed programmatically: zero `href="#"` anywhere in the footer.
- Verified: no horizontal overflow at 1440/1280/390/320px; all eight hero-c screens (help cards → personal scan → everyday questions → answer foundations → product catalog → FAQ → final CTA → footer) confirmed present together at 390px with zero new overflow elements. Mobile layout for this section was not rethought beyond "no overflow" per the task's own scope — full mobile adaptation for the page remains a separate, deferred pass (see `project_hero_c_mobile_deferred` in local agent memory).
- Completed and deployed by Claude: code SHA `01e7e2237bcfdcbec8471ea49f53092b33f44cba`, active relative link `releases/20261210-01e7e22`; previous `20261210-c5dab93` and older releases retained.

## Final-CTA surface widened — 2026-12-10

- The eighth screen's glowing background (`.final-cta-surface`) no longer shares the mid-page sections' `max-width:1080px` inner-stage width. Removed `max-width`/`margin-inline:auto` from `.final-cta-inner` in `FinalCtaSection.tsx`, so the surface now simply fills the outer section shell (`max-width:1360`, `64px` desktop padding) — the same width as the hero and "С чем вам помочь?" tiles. Verified `left:104/width:1232/right:104` at 1440px, `left:64/width:1152/right:64` at 1280px (both exact, per spec).
- The heading/copy/actions keep their own `max-width` constraints (660px/490px) and center via flexbox, so the compact text+button group is unaffected — only the background widened; vertical padding and height are unchanged.
- Mid-page sections (3–7: personal scan, everyday questions, answer foundations, product catalog, FAQ) still use the narrower `max-width:1080px` inner stage, unchanged — this was an intentional, final-CTA-only width change, not a page-wide convention shift.
- Completed and deployed by Claude: code SHA `c5dab93c98d787edcc1b363a9d4847ad88930d64`, active relative link `releases/20261210-c5dab93`; previous `20261210-4d984ce` and older releases retained.
- Verified: no new horizontal overflow at 390/320px; both CTA button hrefs (`/preview/scanner-soon`, `/chat`) unchanged and confirmed working; mid-page section widths unchanged (catalog/FAQ still measure 1080px). Mobile layout for this section was explicitly not reworked in this pass, per the task's own scope.

## Eighth-section addition (final CTA) — 2026-12-10

- Added an eighth (final) screen below the seventh (FAQ) screen on the same hero C page: a closing CTA, approved variant "Мягкое свечение" ("soft glow"). Built from a visual reference read directly from a separate local workspace (`.codex/visualizations/...offgluten-final-cta.html`), not embedded, no visualization-tooling scripts carried over. The reference offered three variants behind a `viz-carousel` plus a `Tweak` gradient-saturation slider and a `window.openai`-adjacent click-feedback mechanism ("В рабочей версии здесь откроется…") — **only the first, approved variant was ported**; the switcher, Tweak, and feedback paragraph were all deliberately dropped. New component: `FinalCtaSection.tsx`, plain server component, no client JS.
- Surface: `max-width:1080px`, centered, `border-radius:30px`, radial-gradient background (cream/blue/lavender) at the mockup's specified `saturate(0.9)` — verified `left:180/width:1080/right:180` at 1440px, `left:100/width:1080/right:100` at 1280px, matching the same inner-stage technique as screens 3–7.
- Primary action ("Проверить продукт") reuses `siteTheme.accentYellow` (same token/value as the hero's own primary button) and the project's existing arrow icon (`HelpCard.tsx`'s `ArrowIcon` shape, redefined locally per the project's established per-component-icon convention) — contrast-checked at 11.6:1 (yellow bg `#f6cf63` vs. dark text `#1c1a18`), well above WCAG AA. Secondary action ("Спросить ассистента") is an underlined text link, no button chrome.
- Both actions are plain `next/link` `<Link>`s to the hero's own existing routes — `/preview/scanner-soon` (stub) and `/chat` (real chat UI) — not a new mechanism; no request, signup, or trial-limit copy added anywhere.
- Heading line-break handling: the approved desktop two-line break ("Начните с того," / "что волнует сейчас.") is a `<br>` with a class that's set to `display:none` at `≤700px` (the same breakpoint where the heading drops from 40px to 32px), so narrow screens wrap the text naturally instead of forcing the same break at a smaller size — verified the rendered text differs (two `getClientRects` at 1440px, natural single/double wrap at 390px) and that a literal space survives in the source whether or not the `<br>` renders.
- Verified: button hrefs resolve to the correct existing routes (clicked through to `/preview/scanner-soon` live); no horizontal overflow at 1440/1280/390/320px; actions stack vertically at ≤700px; no regression (all seven prior sections still present) at any tested width. The local non-static dev server's `/chat` returning 500 is a pre-existing, unrelated condition (same route already linked from the header, hero, and fourth screen) tied to missing Supabase env vars in this local test run — the real deployed static preview overrides `/chat` with an explanatory stub page, so this does not occur there.

## Seventh-section addition (FAQ) — 2026-12-10

- Added a seventh screen, "Перед тем как начать", below the sixth (product catalog) screen on the same hero C page: a two-column FAQ board (white brand panel on the left, six accordion questions on the right) on a shared light-blue surface. Built from a visual reference read directly from a separate local workspace (`.codex/visualizations/...offgluten-faq.html`), not embedded, no visualization-tooling scripts carried over — the reference's `Tweak` design-tool widget and `window.openai` widget-state sync were deliberately not ported (neither is part of this site). New component: `FaqSection.tsx`, **plain server component, no client JS**.
- Exclusive-accordion behavior ("first open by default, at most one open at a time, re-clicking the open one closes it") comes entirely from the native HTML `<details name="offgluten-faq">` grouping (all six share the same `name`), not from JS — this also gives full native keyboard accessibility (focusable `<summary>`, Enter/Space toggles) for free. Confirmed via live DOM testing: clicking a closed item auto-closes the previously open one; clicking the currently-open item's own summary closes it; keyboard Enter on a focused summary opens it; all six answers render with zero text clipping when opened one at a time (`scrollHeight === visible height` for every item).
- The small asterisk next to "Offgluten · FAQ" is **not** a generic icon — pixel-diffed the reference's embedded crop source against this repo's own `public/brand/LOGO.png` and confirmed they are byte-for-byte identical (`ImageChops.difference` bbox is `None`). Reused the exact same crop geometry (14×14.56px window, image scaled to 110.88×23.52px, offset -3.08/-3.92px) pointed at our own asset instead of an inlined copy.
- Same `max-width:1080px; margin-inline:auto` inner-stage technique as screens 3–6 — verified `left:180/width:1080/right:180` at 1440px, `left:100/width:1080/right:100` at 1280px. Board background reuses the existing `tileBlue`/`tileBlueBorder` tokens (confirmed identical to the reference's own `--og-blue`/border values, no new token needed).
- Mobile: found a real (if narrow, ~5px) bounding-box overlap between the decorative "?"/"!" illustration and the aside's text copy at 320px that wasn't visible at 390px (the reference's own mobile CSS was tuned to ~390px-class phones, not 320px). Added a `max-width:360px` breakpoint tightening the illustration size/position and copy max-width; re-verified zero overlap and zero horizontal overflow at 320px afterward.
- Verified: no regression (zero new overflow elements) in sections 2–6 at 390px and 320px.
- **FAQ copy is preliminary, not final:** all six questions/answers were copied verbatim from the approved reference with no independent rewording. Per the task's explicit instruction, nothing was added about privacy guarantees, medical verification of the knowledge base, or specific trial-access limits beyond what the reference already states (the trial answer, "Планируем пробный доступ... Условия и лимиты опубликуем перед запуском.", is deliberately non-committal). **This text needs a content review pass before any public launch**, same status as the fourth screen's example answers.
- Completed and deployed by Claude: code SHA `dce159ce00a3f9af8e19f77d6c9f41ad15315a26`, active relative link `releases/20261210-dce159c`; previous `20261210-83e9e04` and older releases retained.

## Sixth-section marking fix — 2026-12-10

- Replaced the hand-drawn `WheatOffIcon` SVG in `ProductCatalogSection.tsx` with the official crossed-wheat mark bitmap, sourced directly from the rights holder's own site перечеркнутыйколос.рф (`xn--e1aaaqebhnlbbncvjp7d4d.xn--p1ai`) — specifically their own `apple-touch-icon`/favicon asset (270×270 PNG, transparent background), saved to `public/brand/marks/wheat-off-mark.png`. Rendered at 22px (up from the old hand-drawn icon's 15px) — confirmed legible via a cropped/zoomed screenshot at that exact rendered size.
- Removed the hardcoded, identical-for-all-eight "Лицензия не проверена" status. `CatalogProduct` in `productCatalogData.ts` now carries a `marking: ProductMarking` field, a discriminated union (`{verified:true, directoryUrl, directoryLabel}` or `{verified:false, reason}`) — the component renders the green "Маркировка подтверждена" chip vs. the neutral chip purely from this data, no component-level hardcoding.
- **Verification performed 2026-12-10, independent of the shortlist's historical AOECS data:** fetched all three brand pages in the current licensing directory — `.../garnec`, `.../dr-korner`, `.../ameria` — via both an AI-summarized fetch and raw HTML inspection. Each page confirms the brand is listed under "Российские производители безглютеновых продуктов" with a brand-level code (`RU-001-000` / `RU-003-000` / `RU-008-000`); the `/ameria` page's own breadcrumb/title explicitly reads "FEDERICI", confirming that URL slug is the correct entry for this brand, not a mismatched importer page. **No per-SKU code, validity date, or active/expired marker exists on any of these three pages** — the deeper per-product catalog loads dynamically (Tilda-based site) and wasn't reachable by static fetch. Combined with the already-confirmed mark-on-package check (prior session, all 8 photos), all 8 products resolve to `marking.verified: true` — i.e., "mark present + producer listed in the directory", **not** "this SKU's license is currently valid". No card anywhere claims "Лицензия подтверждена"; that distinction is deliberate per explicit task instruction and is the main thing to preserve in any future edit here.
- The `verified: false` branch (neutral chip + a stated reason) exists in the code but is unused by all 8 current products — kept so a future product that fails either check (mark not visible on its own photo, or brand not found in the directory) degrades safely instead of inheriting "confirmed" copy by default.
- Allergen/traces copy ("В собранных данных не указаны. Отсутствие сведений не означает отсутствие аллергенов в продукте.") and the rest of the card layout/behavior (grid, disclosure, `align-items:start`, min-heights, disabled buy button) are unchanged. No "безопасно"/universal-safety wording was added anywhere.
- Completed and deployed by Claude: code SHA `83e9e047d7de4f7dbaa2054265e54cf48689f3c0`, active relative link `releases/20261210-83e9e04`; previous `20261208-2706492` and older releases retained.
- Verified: all 8 cards show the green chip with the correct brand-specific directory link (checked programmatically per card); icon renders at 22×22px at 1440/390/320px; no new horizontal overflow with all 8 disclosures open at 390/320px; screenshots taken of one opened card per brand (Garnec, Dr.Körner, Federici).

## Sixth-section addition — 2026-12-08

- Added a sixth screen, "Безглютеновые продукты", below the fifth (answer-foundations) screen on the same hero C page: an eight-product catalog grid (3 Garnec flours, 2 Dr.Körner crispbreads, 3 Federici pastas), each card with a native `<details>`/`<summary>` "Состав и сведения" disclosure — no client JS, pure HTML/CSS. New files: `ProductCatalogSection.tsx` (plain server component) and `productCatalogData.ts` (typed per-product data + manual card-tone assignment). Photos copied into `public/brand/products/*.jpg` (renamed by product id) from a separate research checkout's `product-photos/0.jpg`–`7.jpg`; verbatim data copied from that checkout's `docs/research/product-shortlist-2026-12-08.json`.
- Completed and deployed by Claude: code SHA `2706492acdb94cdb768ed0efdf7293d2c58343b2`, active relative link `releases/20261208-2706492`; previous `20261208-c5e4f24` and older releases retained.
- **Researched candidates vs. confirmed active licenses — kept explicitly distinct, do not collapse this distinction in future work:** the shortlist's `certification_review` notes that the only hard evidence is a historical AOECS register dated January 2021 plus a general Russian gluten-free brand directory listing all three brands; neither establishes a valid-until date for any present-day package or recipe. Every card therefore shows the same neutral "Лицензия не проверена" status — none are presented as currently licensed/certified. The crossed-wheat mark's presence on packaging was independently verified by visually inspecting all eight source photos before writing any copy (confirmed present on all 8, including visible `RU-001-0xx` codes on the three Garnec packages matching the shortlist's `historical_license_evidence` field) — the copy states the mark is present but explicitly does not assert current license validity, per the task's instruction not to claim certification from the mark's presence alone. `allergens_and_traces` is `null` for all eight products in the source data; the UI states this as "not specified in collected data" plus an explicit "absence of data does not mean absence of allergens" disclaimer, not a blank or a false "safe" claim. Ingredients, weights, and source links are copied per-product (no copying the crispbread data onto other categories, no fabricated dates/codes).
- Grid layout: `.catalog-board` uses `grid-template-columns: repeat(4, minmax(0,1fr))` with explicit `align-items: start` (overriding grid's default `stretch`) — verified via live DOM measurement that opening one card's disclosure grows only that card (499px → 873px) while its three row-siblings stay at 499px and the next row simply shifts down; zero horizontal overflow before/after. Same `max-width:1080px; margin-inline:auto` inner-stage technique as screens 3–5 — verified `left:180/width:1080/right:180` at 1440px, `left:100/width:1080/right:100` at 1280px. Columns step 4 → 2 at ≤900px → 1 at ≤560px (new breakpoints specific to this grid, independent of the page's existing 700/420 padding breakpoints). No horizontal scroll or font-size reduction at any tested width (1440/1280/900/800/560/390/320).
- Verified: all eight photos load (`naturalWidth/Height` and `complete` confirmed via Playwright for each), rendered brand/weight/ingredients/source-link text matches the source JSON exactly for all eight cards, every "Где купить" button has the `disabled` attribute, no regression (zero new overflow elements) in sections 2–5 at 390px. Live-server verification (internal SSH check, external 401, `/api/chat` 404, n8n health) pending in this same task's deploy step below.

## Fourth-section completion — 2026-12-08

- User authorized Codex to continue Claude’s unfinished shared-background refinement in this checkout. Reviewed and retained Claude’s uncommitted changes to `EverydayQuestionsSection.tsx`: one lavender stage, stretching desktop columns, equal question rows, flex-positioned action, mobile stacking. No medical copy or live-data integration changed.
- Completed and deployed by Codex: code SHA `92eb6007711890e3d7cdaa5ffa3cde161fafadd2`, active relative link `releases/20261208-92eb600`; previous `20261208-6420eb2` and older releases retained.
- Immutable static build passed. Browser QA covered all four answers and feedback at 1440/1280/700/620/390/320px; desktop column bottoms match exactly with and without feedback, the section has no horizontal overflow. Third-section package/profile checks passed.
- Rechecked deployed artifact through a read-only SSH tunnel: all topic switches, shared lavender background, equal desktop column bottoms, feedback action and 390px section width confirmed. External HTTPS remains401 without credentials, container serves200, `/api/chat` remains404, n8n readinessok. Real mobile Safari/touch and the full application build were not tested; known page-wide header/hero mobile overflow remains. No main merge, public-site change or backend configuration change.

## Fifth-section addition — 2026-12-08

- Added a fifth screen, "Ответ, в котором можно разобраться.", below the fourth (everyday-questions) screen on the same hero C page: four static trust/transparency cards (Основание ответа/Ваша ситуация/Границы вывода/Продолжение диалога), no interactivity, no real recognition/profile/chat data — new component `AnswerFoundationsSection.tsx`.
- Completed and deployed by Claude: code SHA `843c84b14a5d2bcb2d2ab2b83651e12833f4d426`, active relative link `releases/20261208-843c84b`; previous `20261208-92eb600` and older releases retained.
- Card grid uses the same `max-width:1080px; margin-inline:auto` narrowing technique as screens 3/4 — verified `left:180/width:1080/right:180` at 1440px, `left:100/width:1080/right:100` at 1280px. Two columns/two rows, gap 16px, stacking to one column at ≤620px, no fixed height. Added a new `tileYellow`/`tileYellowBorder` (#fff5df/#f0e4c9) token pair to `theme.ts` for the fourth card; the other three cards reuse existing `tileBlue`/`tileLavender`/white+border tokens.
- Intentionally omitted the reference's decorative background ring (a `ResizeObserver`-positioned circle behind the cards) as a pure visual flourish outside the task's explicit content/layout spec.
- Verified locally and on the deployed release: unauthenticated 401, authenticated 200, `/api/chat` 404, the fifth screen's heading/kicker text present in served HTML, all prior sections (second/third/fourth screens) still present, n8n readiness ok. No horizontal overflow at 1280/390/320px; screens 2–4 show no regression at 390px. Real mobile Safari/touch was not tested; known page-wide header/hero mobile overflow remains unrelated and unchanged. No main merge, public-site change, or backend configuration change.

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
- **Public production URL (confirmed 2026-12-10, not guessed from the project name): `https://offgluten-ai-app.vercel.app`.** Found via `gh api repos/gerhog/offgluten-ai-app/deployments` → the latest Production deployment's own `environment_url` is a per-deployment hash URL (`offgluten-ai-h75cdlyvp-offgluten.vercel.app`) that is **not** publicly reachable — it redirects to Vercel's own account SSO wall (`vercel.com/login?next=...`), which is Vercel's platform-level deployment protection, unrelated to the app's own auth. The repo's `homepageUrl` (`gh repo view --json homepageUrl`), which Vercel's GitHub integration keeps pointed at the stable production alias, is the one that's actually live: `/` and an unauthenticated `/chat` both redirect cleanly (200/307) to `/login`, with no token or redirect-target leaked in the `Location` header. This is the URL now used by `src/components/site/miniappLinks.ts`.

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

### Private hosted design preview — this checkout now deploys to it directly

- Imported into this checkout on 2026-11-03: `ops/preview/` (build script, Nginx configs, static-shell templates, README) and `docs/design/` (hero-scanner handoff + reference HTML), copied from a separate local ChatGPT-agent checkout of this same repo. No secrets were in any of these files.
- `ops/preview/build-static-preview.sh` verified to run cleanly: uses `git archive` on an explicit allowlist (`src/app/preview`, `src/components/site`, `src/app/globals.css`, `public/brand`, `package.json`, `package-lock.json`, `tsconfig.json`) plus static-shell templates overriding `next.config.ts` (`output: "export"`), the root page (renders hero C), and `/chat`+`/login` as explanatory stubs — no `src/app/api`, `src/middleware.ts`, `src/lib`, or env files are ever included. Each build's output checked for only the static design routes, brand assets, `robots.txt` (`Disallow: /`), and the absence of Supabase/n8n/webhook strings before shipping.
- SSH access to `root@72.56.71.2` was granted 2026-11-03 (user-provided password used once to install this checkout's own public key into `/root/.ssh/authorized_keys`; the password itself was never stored anywhere — not in Git, not in any file, not retained after that one use). Key-based access confirmed working and independent of later password rotations.
- Deployment bug found and fixed on first self-service deploy (2026-11-03): the atomic `current` symlink must use a **relative** target (`releases/<name>`). An absolute host-path target (`/srv/offgluten-preview/releases/...`) resolves fine on the host but is unreachable inside the `offgluten-preview` container, which only sees that tree bind-mounted at `/srv/preview` — nginx returned 404 for every route until the symlink was recreated relative. `ops/preview/README.md`'s procedure should be read with this in mind.
- Current release (2026-12-10): commit `6702ca6e5f5ef9bba837bd4f650608c69269f691`, `/srv/offgluten-preview/releases/20261210-6702ca6`, `current` → that path (relative symlink). Verified live: unauthenticated 401, authenticated 200, `/api/chat` 404, n8n readiness ok, all seven real assistant/login links (including `PhoneScanner`'s "Обсудить с ассистентом") present and pointing at `https://offgluten-ai-app.vercel.app`, all prior content still present. **FAQ copy is still preliminary; footer's "О проекте", "Написать нам", and both legal pages remain unagreed/unbuilt; a full AI-answer cross-check, latency measurements, and any n8n-migration decision are a separate next task** (see "Hero-c wired to the real miniapp" entry below). Prior releases `20261103-3e0478d`, `20261103-a0bf858`, `20261103-ceee792`, `20261208-b1e8333`, `20261208-448fd2e`, `20261208-4250972`, `20261208-4f6e4f0`, `20261208-55a3f04`, `20261208-620e1df`, `20261208-6420eb2`, `20261208-92eb600`, `20261208-843c84b`, `20261208-c5e4f24`, `20261208-2706492`, `20261210-83e9e04`, `20261210-dce159c`, `20261210-4d984ce`, `20261210-c5dab93`, `20261210-01e7e22`, and `20261210-c91e0b0` retained under `releases/` for rollback.
- Server facts reported by the other workspace and not independently re-verified beyond what the checks above cover: Amsterdam server, read-only `offgluten-preview` Nginx container (pinned image digest, UID 101, 64 MiB/0.5 CPU limits, `127.0.0.1:3080` only), host Nginx terminates TLS + HTTP Basic Auth (user `offgluten`, password not recorded anywhere in Git), Let's Encrypt cert expiring 2027-02-01. Indexing blocked via `robots.txt` + metadata + `X-Robots-Tag`.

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
    - In progress (2026-10-29, branch `feat/site-hero-preview`, not merged): three desktop-only hero compositions at `/preview/hero-a`, `/preview/hero-b`, `/preview/hero-c`, isolated from production routes/components. Prototypes only — not a shipped feature, not linked from `/`, no design approved yet.
      - A/B: wheat-mark symbol concept (A alone, B with a small assistant-question card). Product owner decided (2026-10-29) this direction doesn't explain the product's value well enough and moved on — kept in the switcher for comparison, not pursuing further for now. Illustration generation for the wheat mark is paused.
      - C (current direction, rebuilt 2026-11-03): "scanner" concept per a design handoff produced in a separate local ChatGPT-agent workspace, imported into this repo on 2026-11-03 as `docs/design/hero-scanner-handoff.md` + `hero-scanner-reference.html`. Replaces the earlier package+label+dialogue composition (`ProductScenario`/`LabelFragment`/`DialogueCard`, removed) with `PhoneScanner.tsx`: a compact tilted phone showing the package photo (`public/brand/hero-products/zdorovoe-utro-rice-cakes-v1.png`) in a scan frame, a neutral 3-row marker panel (Глютен в составе/Следы пшеницы/Сертификация — color is supplemental, never a safety verdict), and one upright assistant card with the handoff's approved copy ("Рис и соль — но есть нюанс"). Still a composition draft, not merged to `main`.
      - Per the parallel ChatGPT-agent workspace's own project memory (not independently re-verified in this checkout's conversation): the user told that agent on 2026-11-03 they "в целом принимаем пока" (provisionally accept) hero C as the current working direction, after the headline/spacing/card/phone-height adjustments recorded above. This is a working-direction signal, not a merge or production decision.
      - Layout polish (2026-11-03): headline forced to two lines for C only ("Жизнь без глютена —" / "понятнее каждый день."), smaller size, tighter gap to the action buttons; removed the "Пример работы сервиса" label (kept "Демонстрационный продукт" inside the phone); phone body height trimmed ~9.4% at the same width; assistant card widened, de-rotated, shifted right. Fixed a real bug found during this pass: the scene wrapper's declared width didn't match its true visual bounding box, causing 18px of horizontal page overflow at 1280px — wrapper width is now derived from the phone/card widths and their overlap. Verified no horizontal overflow at 1280 or 1440.
      - Header nav (shared across A/B/C): Ассистент (`/chat`) / Сканер упаковки (`/preview/scanner-soon`, stub) / Безглютеновые продукты (`/preview/products-soon`, stub) / База знаний (not yet a link). Logo links to the preview home stand-in (`/preview/hero-a`) — real `/` is still the authenticated-app redirect, not a public homepage yet. (A same-day attempt to trim this nav was reverted per clarified feedback — the full menu is intentional and stays.)
      - Phone mockup: the "Демонстрационный продукт" caption under the markers was removed (2026-11-03) — this one is intentional and stays.
      - The "Превью, не прод" variant-switcher strip was removed from the hero C page only (2026-11-03) — A and B still show it for comparison.
      - Hero C's own action pair is "Проверить продукт" (→ scanner stub) / "Спросить ассистента" (→ `/chat`); A/B keep their original "Спросить ассистента" / "Изучить продукты" actions unchanged.
      - Viewfinder image (2026-11-03): a zoomed-crop attempt to hide the illegible "Рис и немного соли" line lost the recognizable pouch shape — reverted per product-owner feedback. `ProductPackage` shows the full package again; the illegible line is instead covered by a small gradient patch (colors sampled from the source PNG's own shading at that spot, not a flat rectangle) so it blends in. PNG itself remains unedited.
      - Second screen added (2026-11-03): "С чем вам помочь?" — three tiles (scanner/assistant/knowledge base) on the hero C page itself, not a new route. Built from a visual reference read directly from a separate local workspace (`.codex/visualizations/...offgluten-help-cards.html`), not embedded, not copied into this repo. New components: `HelpCardsSection.tsx`, `HelpCard.tsx` (shared equal-height card shell), `ScanCardVisual.tsx` (reuses the real package photo), `AssistCardVisual.tsx`, `LearnCardVisual.tsx`; new pale tile-background tokens in `theme.ts`; new stub `/preview/knowledge-soon` for the "Открыть базу знаний" action (scanner/assistant actions reuse existing `/preview/scanner-soon` and `/chat`).
      - Mobile-overflow correction (2026-11-03): the page-level horizontal overflow at narrow widths comes from **both** the pre-existing hero section (never made responsive) **and** the shared `SiteHeader` (fixed `padding: 28px 64px`, four nav items, no narrow-width handling) — an initial report that named only the hero was incomplete. Neither is in scope for this task. The new help-cards section itself has no horizontal overflow on its own at any width tested.
      - Padding fix (2026-11-03): the section's horizontal padding was stuck at the desktop 64px on narrow screens (inline style always wins over a CSS class rule, so the existing media queries couldn't touch it) — moved padding into the `.help-cards-root` CSS rule so breakpoints apply: 64px desktop → 24px ≤700px → 20px ≤420px.
      - Deployed to `https://preview.offgluten.ru/` (2026-11-03): commit `ceee79242e8ca02a227d6894a2a90717a9aa3c78`, release `/srv/offgluten-preview/releases/20261103-ceee792`, `current` symlinked (relative target) to it. Verified: unauthenticated 401, authenticated 200, `/api/chat` 404, `/preview/knowledge-soon` 200, hero C serves the new section and no longer contains the earlier-removed strings, n8n readiness unaffected. Not merged to `main`.
      - Third screen added (2026-12-08): a "scan + personal profile" result demo below the second screen, on the same hero C page (not a new route). Built from a visual reference read directly from a separate local workspace (`.codex/visualizations/...offgluten-personal-scan.html`), not embedded, no visualization-tooling scripts carried over. New component: `PersonalScanSection.tsx` (`"use client"`, all state local — package/label tabs reusing the real `ProductPackage` asset and a demo composition-label mockup; two findings with the established green/amber marker-dot tones; a "Мне это можно?" panel with a "Стоит уточнить" status; two demo profile states via a local `<select>` ("Целиакия указана" / "Ограничения не указаны") changing the credited-basis text and the "Дополнить/Заполнить профиль" action label; "Обсудить с ассистентом" and the profile toggle reveal inline demo text on click rather than navigating, since nothing real exists yet to route to; a `<details>` disclosure stating Offgluten's lack of confirmed certification data does not imply the product itself lacks certification). Typography matches the second screen exactly (h2 36/600/1.15/-0.02em, description 14/1.65, card heading 23/600/1.2). Still a composition draft, not approved as final, not merged to `main`.
      - Width fix (2026-12-08, same day as the third screen): the result card was initially stretching to fill its ~700px+ grid column, reading as an oversized panel. Constrained to `width:100%; max-width:430px; margin-left:auto` via the component's CSS class rule (not inline, so the existing mobile breakpoint can override it) — right-aligned on desktop, reset to full-width once the grid collapses to one column at ≤860px. Outer section padding breakpoints also realigned to match `HelpCardsSection` exactly (700px/420px, not the initial mismatched 860px). No font-size or fixed-height changes. Verified at 1280/1440: card measures exactly 430px, no overflow, package/label capture stays compact in both tab states.
      - Rebuilt (2026-12-08, same day, supersedes the two entries above) to the approved final composition from a newer reference (`.codex/visualizations/...offgluten-demo-check.html`): the previous 2-column (intro | 430px card) layout is replaced by heading+description sitting above a single light-blue "demo stage" (`#edf3f5`, captioned "Пример проверки" / "Демонстрационный продукт и профиль"), containing a white surface with the product name/note and a `300px photo column / flexible result column` body grid (gap 32px, collapsing to a flexible ratio at 900px and stacking at 620px). The whole composition (heading + blue stage) is centered to `max-width:960px` independent of the page's usual 1360px section shell — verified to yield exactly 240px side margins at a 1440px viewport. Copy updated to match this reference exactly: product note is now just "Здоровое утро" (no "· вымышленный товар"), and the assistant-feedback text changed to "Это пример: в сервисе здесь откроется диалог...", shown in a light-blue panel matching the stage's tone. No tilt, no fixed height, no font-size reduction to compensate for width.
      - Profile chip added (2026-12-08, additive on top of the demo-check composition, per `.codex/visualizations/...offgluten-profile-check.html`): a chip (round "А" avatar + "Демо-профиль: Анна"/"Указать ограничения" + a new local `ChevronDownIcon` matching the project's existing icon style) sits in the result card's header, right of the product name. Clicking it opens a popover ("Проверяем для Анны" + a restrictions line + a "Дополнить/Заполнить профиль" action + "Демонстрационные данные" caption) that shares the same `profileState` already driving the "Мне это можно?" panel — one state, no separate toggle, so chip/popover/answer/basis always agree. The popover's own action closes itself and opens the existing profile `<select>`, focusing it once rendered. Popover closes on outside click and on Escape (both added here — neither was in the reference's own script, per the task's explicit requirement) and refocuses the chip on Escape. At ≤620px the header wraps (chip drops below the product name) and the popover anchors left instead of right, avoiding overflow.
      - Widened (2026-12-08, user-approved, per `.codex/visualizations/...offgluten-wide-check.html`): removed the `.personal-scan-inner` max-width:960 wrapper entirely. The heading and blue demo stage now simply fill the outer `<section>`'s existing standard shell (max-width:1360, 64px side padding) — same left edge as the hero `<h1>` and the "С чем вам помочь?" tiles above. Verified via `getBoundingClientRect` at 1440px: stage `left:104, width:1232, right:104`, pixel-matching the approved reference screenshot. Result card's body grid changed from a fixed `300px` photo column to `minmax(300px, .85fr) minmax(0, 1.15fr)` so it scales with the wider stage. No font-size, copy, profile-state, or fixed-height changes. Verified no overflow at 1280 (stage scales to 1152px) and the section alone still measures 390==390 at a 390px viewport.
      - Narrowed again (2026-12-08, clarified feedback, per `.codex/visualizations/...offgluten-wide-check.html` superseded by this follow-up): the heading/description were reverted to their original position (unchanged — same left edge/width as the hero and second screen). Only the blue demo stage (+ white card inside it) is now deliberately narrower than the heading: `width:100%; max-width:1080px; margin-inline:auto`, centered within the same padded section independent of the heading above it. Verified via `getBoundingClientRect` at 1440px: stage `left:180, width:1080, right:180`, while the heading's own left edge stays at `104` (same as the hero `<h1>`) — an intentional, confirmed width difference, not a misalignment. At 1280px the stage stays 1080 wide, centered with 100px margins. Result card's body grid changed again, from `minmax(300px, .85fr) minmax(0, 1.15fr)` to a fixed `380px minmax(0, 1fr)`, keeping the existing 900px/620px responsive breakpoints untouched. No font-size, copy, profile-state, or fixed-height changes. Verified no new overflow at 1280/390/320px; package/label tab switching and the profile chip/popover (incl. Escape-to-close) still work at the new width.
      - Fourth screen added (2026-12-08): "Без глютена — вопросов меньше." — four example assistant questions (Дома/С ребёнком/Первые шаги/После приёма) plus one draft example answer, below the third screen, on the same hero C page (not a new route). Built from a visual reference read directly from a separate local workspace (`.codex/visualizations/...offgluten-everyday-assistant.html`), not embedded, no visualization-tooling scripts carried over. New component: `EverydayQuestionsSection.tsx` (`"use client"`, local state only). Outer section reuses the page's standard shell (max-width:1360, 64px padding, same breakpoints as screens 2/3) so the heading sits at the same 104px left edge as the hero; the "questions + answer" area uses the same narrowing technique as screen 3's demo stage (`max-width:1080px; margin-inline:auto`) — verified `left:180/width:1080/right:180` at 1440px, `left:100/width:1080/right:100` at 1280px. Two-column layout (`.9fr`/`1.1fr`, gap 32px) stacks to one column (questions, then dialog) at ≤620px. Topic icons are new local SVGs (house/gift/compass/file-text) matching the project's existing stroke style; the card's up-right arrow reuses the icon already established on screen 2's `HelpCard`, not a plain glyph. Only the default "Дома" (общая кухня) topic keeps its source link (Coeliac UK, real URL); the other three topics have no source link — no fabricated sources were added. Answers are explicit drafts pending separate content review before any public launch. No fixed height, no font-size reduction. Verified: all four topics switch correctly (selection, dialogue content, source-link visibility, reset of the feedback line); the "Обсудить свою ситуацию" feedback toggle works; no horizontal overflow at 1280/390/320px for this section; screens 2 and 3 show no regression at 390px.
      - Deployed to `https://preview.offgluten.ru/` (2026-12-08, nine releases same day): `b1e8333` (third screen, card too wide) → `448fd2e` (430px width fix) → `4250972` (rebuilt to the approved demo-check composition) → `4f6e4f0` (profile chip) → `55a3f04` (widened to the page's standard left edge) → `620e1df` (stage narrowed back to 1080px, heading unchanged) → `6420eb2` (fourth screen added) → `92eb600` (fourth screen unified lavender background, columns stretched to equal height, by Codex continuing Claude's in-progress edit in this same checkout) → current `843c84b14a5d2bcb2d2ab2b83651e12833f4d426` (fifth screen added). Verified on the final release: unauthenticated 401, authenticated 200, `/api/chat` 404, the fifth screen's heading/kicker text present in served HTML, all prior content (profile chip, demo-stage caption, second screen, fourth-screen unified background with matching column bottoms) still present, n8n readiness unaffected.
      - Fifth screen added (2026-12-08): "Ответ, в котором можно разобраться." — four static trust/transparency cards (Основание ответа/Ваша ситуация/Границы вывода/Продолжение диалога), below the fourth screen, on the same hero C page (not a new route). Built from a visual reference read directly from a separate local workspace (`.codex/visualizations/...offgluten-answer-foundations.html`), not embedded, no visualization-tooling scripts carried over. New component: `AnswerFoundationsSection.tsx` (plain server component, no client state — purely informational, no interactivity). Outer section reuses the page's standard shell so the heading sits at the same 104px left edge as the hero; the card grid uses the same `max-width:1080px; margin-inline:auto` narrowing technique as screens 3/4 — verified `left:180/width:1080/right:180` at 1440px, `left:100/width:1080/right:100` at 1280px. Two equal columns/two rows, gap 16px, stacking to one column at ≤620px, no fixed height, no text truncation. Card colors in the specified order — light blue (reused `tileBlue`), lavender (reused `tileLavender`), white (explicit border to stand out from the cream page background), and a new soft light-yellow `tileYellow`/`tileYellowBorder` (#fff5df/#f0e4c9) token pair added to `theme.ts` for the fourth card. New local SVG icons (scan-text/user-round/search/messages-square) matching the project's existing stroke style. Intentionally omitted the reference's decorative `ResizeObserver`-positioned background ring as a pure visual flourish outside the task's explicit spec. Verified: no horizontal overflow at 1280/390/320px for this section; screens 2–4 show no regression at 390px.
      - Fifth-screen follow-up (2026-12-08): cards given `min-height: 260px` on desktop (removed at ≤620px to avoid empty space on mobile), `align-items: stretch` made explicit on the grid so rows stay equal-height, extra space from the new minimum lands at the bottom of each card (flex-column default, no `justify-content` override needed). Also implemented the reference's decorative shared ring — previously and explicitly omitted above — now that the user asked for it to be positioned "по фактической геометрии сетки после изменения высоты": `AnswerFoundationsSection.tsx` became a client component (`"use client"`) using a `ResizeObserver` to compute the 2×2 grid's row/column crossing point from live card `getBoundingClientRect()` values (same algorithm as the reference's own inline script, reimplemented with refs instead of `querySelectorAll`), writing a per-card `--og-ring-left`/`--og-ring-top` CSS custom property consumed by a `::before` circle (340px, 28px border, `#dce3eb`, 65% opacity, `z-index:-1` inside an `isolation:isolate` card) so the four clipped arcs line up into one shared ring; hidden at ≤620px where the grid stacks to one column. Verified via live `getBoundingClientRect` math at 1440px that the computed offsets place the ring exactly at the grid's gap crossing point; no overflow at 390px; ring correctly disabled on mobile.
      - Sixth screen added (2026-12-08): "Безглютеновые продукты" — an eight-product catalog grid (Garnec flours ×3, Dr.Körner crispbreads ×2, Federici pastas ×3), below the fifth screen, on the same hero C page (not a new route). Built from two visual references read directly from a separate local workspace (`.codex/visualizations/...offgluten-product-selection-styled.html` for the grid/card shell, `...offgluten-product-card-information.html` for the four-part expanded disclosure), not embedded, no visualization-tooling scripts carried over. New files: `ProductCatalogSection.tsx` (plain server component — the "Состав и сведения" disclosure uses native `<details>`/`<summary>`, no client JS needed) and `productCatalogData.ts` (typed per-product data copied verbatim from a separate research checkout's `docs/research/product-shortlist-2026-12-08.json`, plus a manually assigned, non-automatic card-tone table matching the approved reference: cream/mint/lavender/blue/mint/blue/peach/lavender by card position). Photos copied into `public/brand/products/*.jpg` (renamed by product id) from that same research checkout's `product-photos/0.jpg`–`7.jpg`. Outer section reuses the page's standard shell (104px heading left edge at 1440px); the card grid uses the same `max-width:1080px; margin-inline:auto` technique as screens 3–5 — verified `left:180/width:1080/right:180` at 1440px, `left:100/width:1080/right:100` at 1280px. `repeat(4, minmax(0,1fr))` grid with explicit `align-items: start` (overriding grid's default `stretch`) so opening one card's disclosure grows only that card — verified live (499px → 873px on the opened card, siblings unchanged at 499px, next row simply shifts down, zero horizontal overflow). New breakpoints specific to this grid: 4 → 2 columns at ≤900px, 2 → 1 at ≤560px. Every "Где купить" button is `disabled`; no price, stock, or marketplace links are wired. See the "Researched candidates vs. confirmed active licenses" note above (new "Sixth-section addition" entry) for how certification/allergen/wheat-mark copy was sourced and why none of it claims a currently valid license.
      - Deployed to `https://preview.offgluten.ru/` (2026-12-08): `620e1df` (fourth screen) → `6420eb2` → `92eb600` (fourth screen unified lavender background, by Codex) → `843c84b` (fifth screen added) → `c5e4f24` (fifth-screen min-height + shared ring) → current `2706492acdb94cdb768ed0efdf7293d2c58343b2` (sixth screen added). Verified on the final release: unauthenticated 401, authenticated 200, `/api/chat` 404, the sixth screen's heading/kicker and all eight product cards present in served HTML, all prior content (fifth-screen cards with ring, fourth-screen unified background, third-screen profile chip, second screen) still present, n8n readiness unaffected.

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
