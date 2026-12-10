// Single source of truth for links from the static hero-c preview into the
// real, already-deployed Offgluten miniapp (Vercel production). Every
// component that needs a genuine "go use the real app" link imports from
// here instead of hardcoding the domain.
//
// Verified 2026-12-10, not guessed from the project name:
// - `gh api repos/gerhog/offgluten-ai-app/deployments` showed the latest
//   Production deployment (sha 036991f3..., 2026-10-13) with environment_url
//   `https://offgluten-ai-h75cdlyvp-offgluten.vercel.app` — but that
//   per-deployment hash URL redirects to Vercel's own account SSO wall
//   (vercel.com/login?next=...), i.e. it is NOT publicly reachable.
// - The repository's own `homepageUrl` (`gh repo view --json homepageUrl`),
//   which Vercel's GitHub integration keeps in sync with the stable
//   production alias, is `https://offgluten-ai-app.vercel.app`. Confirmed
//   live: `/` redirects to `/login` (200), `/chat` redirects an
//   unauthenticated visitor to `/login` (307, no token/next param in the
//   Location header) rather than erroring — this is the real app's own
//   auth gate working as intended, not a broken link.
//
// This is a temporary bridge from the static preview site to the separate
// live miniapp, not a merge of the two codebases — see PROJECT_MEMORY.md.
export const MINIAPP_URL = "https://offgluten-ai-app.vercel.app";
export const MINIAPP_CHAT_URL = `${MINIAPP_URL}/chat`;
export const MINIAPP_LOGIN_URL = `${MINIAPP_URL}/login`;
