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
