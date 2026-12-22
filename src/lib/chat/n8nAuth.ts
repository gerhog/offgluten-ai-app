// Shared trust logic for THIS app's own calls to n8n (Package B). Separate
// trust boundary from internalAuth.ts (app-internal-endpoint secret) and from
// the Vercel protection-bypass secret — none of those values are ever sent
// to n8n, and this value is never sent anywhere else.
//
// Reuses the same header NAME as internalAuth.ts's app-internal contract
// (X-Offgluten-Internal-Key) by explicit design — see Package B's contract —
// but with a DIFFERENT secret value and a DIFFERENT credential on the
// receiving (n8n) side, configured independently of INTERNAL_MEMORY_UPDATE_SECRET.
export const N8N_SHARED_SECRET_HEADER = "x-offgluten-internal-key";

// Reads and validates N8N_SHARED_SECRET. Returns null when unset or empty —
// callers must skip the call, never attempt it without the header, and never
// fall back to a different secret.
export function resolveN8nSharedSecret(): string | null {
  const configured = process.env.N8N_SHARED_SECRET;
  return configured && configured.length > 0 ? configured : null;
}

// True only when `value` is a syntactically valid, absolute URL with a
// non-empty hostname and an allowed protocol — same protocol policy as
// Package A's isAllowedInternalOrigin (https always; http only when not
// running on Vercel at all, i.e. genuine local dev). Unlike that function,
// a path/query is expected here (these are full webhook URLs, not bare
// origins), so only protocol + hostname are checked.
export function isAllowedN8nWebhookUrl(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }

  if (!url.hostname) return false;

  if (url.protocol === "https:") return true;
  if (url.protocol === "http:") return !process.env.VERCEL_ENV;
  return false;
}

// Reads and validates a server-only n8n webhook URL env var by name. Returns
// null when unset or invalid — callers must skip the call, never derive a
// destination from request data.
export function resolveN8nWebhookUrl(envVarName: string): string | null {
  const configured = process.env[envVarName];
  if (!configured) return null;
  return isAllowedN8nWebhookUrl(configured) ? configured : null;
}
