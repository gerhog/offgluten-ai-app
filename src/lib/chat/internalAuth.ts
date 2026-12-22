import { timingSafeEqual } from "node:crypto";

// Shared secret header between this app and its own internal server-to-server
// endpoints (currently just /api/internal/memory-update). Centralized here so
// the sender (chat route) and receiver (memory-update route) can't drift into
// mismatched header names.
export const INTERNAL_MEMORY_UPDATE_SECRET_HEADER = "x-offgluten-internal-key";

// True only when INTERNAL_MEMORY_UPDATE_SECRET is configured (non-empty) AND
// the supplied header value matches it, compared in constant time.
//
// Returns false whenever the configured secret itself is missing or empty,
// regardless of what header value (if any) the caller sent — a misconfigured
// deployment must fail closed, never fail open. This is checked as its own
// condition, independent of the header comparison, so an accidentally-empty
// env var can never line up with an empty/absent header and pass.
export function isAuthorizedInternalCall(headerValue: string | null): boolean {
  const configuredSecret = process.env.INTERNAL_MEMORY_UPDATE_SECRET;
  if (!configuredSecret) return false;
  if (!headerValue) return false;

  const expected = Buffer.from(configuredSecret);
  const provided = Buffer.from(headerValue);
  // timingSafeEqual throws on mismatched lengths — checking first is the
  // standard pattern (length is not treated as a meaningful side channel
  // here; it only short-circuits before the constant-time byte comparison).
  if (expected.length !== provided.length) return false;
  return timingSafeEqual(expected, provided);
}

// Independent kill-switch for *triggering* memory updates (sender side only,
// used by /api/chat). Does NOT affect isAuthorizedInternalCall — disabling
// this must never disable the endpoint's own secret check.
//
// Exact string "true" disables triggering. Any other value, or the variable
// being unset, preserves normal (enabled) behavior.
export function isMemoryUpdateDisabled(): boolean {
  return process.env.MEMORY_UPDATE_DISABLED === "true";
}

// Server-only, explicitly configured base origin for this app's OWN internal
// server-to-server calls (e.g. /api/chat calling
// /api/internal/memory-update). Deliberately NOT derived from the incoming
// request (req.nextUrl.origin, Host header, X-Forwarded-Host, etc.) — a
// request's apparent origin reflects whatever the caller claims, and this
// value is used to build the destination of an OUTGOING request that
// carries the internal secret. Trusting a request-derived value here would
// let a spoofed Host header redirect that secret to an attacker-controlled
// address. Must be set explicitly per environment (local dev, preview,
// production) — see .env.local.example.
const INTERNAL_ORIGIN_ENV_VAR = "INTERNAL_APP_ORIGIN";

// True only when `value` is a syntactically valid URL that is EXACTLY a
// bare origin (no path/query/hash/trailing slash beyond the origin itself),
// has a non-empty hostname, and uses an allowed protocol:
//   - "https:" is always allowed.
//   - "http:" is allowed only when not running on Vercel at all
//     (VERCEL_ENV unset) — i.e. local development only. Vercel's own
//     preview and production deployments must use https.
export function isAllowedInternalOrigin(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }

  if (url.origin !== value) return false; // reject anything beyond a bare origin
  if (!url.hostname) return false;

  if (url.protocol === "https:") return true;
  if (url.protocol === "http:") return !process.env.VERCEL_ENV;
  return false;
}

// Reads and validates INTERNAL_APP_ORIGIN. Returns null when unset or
// invalid — callers (triggerMemoryUpdate) must treat null as "skip, don't
// guess," never as "fall back to something derived from the request."
export function resolveInternalOrigin(): string | null {
  const configured = process.env[INTERNAL_ORIGIN_ENV_VAR];
  if (!configured) return null;
  return isAllowedInternalOrigin(configured) ? configured : null;
}

// Header Vercel's own edge checks for "Protection Bypass for Automation"
// (https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation).
// This is about getting THROUGH Vercel's own SSO wall on protected
// deployments — unrelated to, and layered on top of, this app's own
// isAuthorizedInternalCall secret.
export const VERCEL_PROTECTION_BYPASS_HEADER = "x-vercel-protection-bypass";

// Result of deciding whether this environment needs the Vercel protection
// bypass header for the internal call, and whether it's actually available.
//   - required: false  -> not Vercel Preview; never attach the header.
//   - required: true, secret: string  -> Preview, secret available; attach it.
//   - required: true, secret: null    -> Preview, but the secret is NOT
//     available to this deployment right now (see note below) — caller must
//     skip the whole call, since Vercel's edge will block it regardless.
export type VercelProtectionBypassResolution =
  | { required: false }
  | { required: true; secret: string | null };

// Only Vercel Preview is gated by Vercel's own SSO for this project
// (ssoProtection.deploymentType = "all_except_custom_domains" — Production
// runs on the custom domain, which is exempt; local dev has no Vercel edge
// at all). VERCEL_ENV is Vercel's own system variable for this, already
// used by isAllowedInternalOrigin above.
function isVercelPreview(): boolean {
  return process.env.VERCEL_ENV === "preview";
}

// VERCEL_AUTOMATION_BYPASS_SECRET is a Vercel *system* environment variable:
// Vercel sets it automatically into a deployment at BUILD time, but only if
// a "Protection Bypass for Automation" secret already existed for the
// project when that deployment was built. A secret present in project
// settings right now does NOT mean every already-built deployment has it —
// regenerating/creating the secret requires a redeploy before it appears
// here. Never assume presence; always resolve and check at call time.
export function resolveVercelProtectionBypass(): VercelProtectionBypassResolution {
  if (!isVercelPreview()) return { required: false };
  const secret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  return { required: true, secret: secret || null };
}
