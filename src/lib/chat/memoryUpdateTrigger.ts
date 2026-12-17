import {
  INTERNAL_MEMORY_UPDATE_SECRET_HEADER,
  isMemoryUpdateDisabled,
  resolveInternalOrigin,
  resolveVercelProtectionBypass,
  VERCEL_PROTECTION_BYPASS_HEADER,
  type VercelProtectionBypassResolution,
} from "./internalAuth";

export type MemoryUpdateTriggerPayload = {
  user_id: string;
  last_user_message: string;
  last_assistant_answer: string;
  recent_turns: Array<{ role: string; text: string }>;
};

// Dependency-injection seam for tests only — production callers rely on the
// defaults (global fetch, isMemoryUpdateDisabled(), resolveInternalOrigin(),
// process.env). There is deliberately no way to pass in a request-derived
// origin — see resolveInternalOrigin for why.
export type MemoryUpdateTriggerDeps = {
  fetchFn?: typeof fetch;
  internalSecret?: string;
  disabled?: boolean;
  /** Test-only override. `undefined` = use the real resolveInternalOrigin(). */
  internalOrigin?: string | null;
  /** Test-only override. `undefined` = use the real resolveVercelProtectionBypass(). */
  vercelProtectionBypass?: VercelProtectionBypassResolution;
};

// Fires the internal memory-update call, applying the kill-switch, the
// misconfigured-secret guard, and the missing/invalid-origin guard. Never
// throws — a failure here must never affect the chat response; callers can
// `await` this without a try/catch.
//
// Because the "answered since last update" counter is only ever reset
// inside /api/internal/memory-update after a successful write, simply
// returning early here (disabled, secret missing, or origin missing/invalid)
// already preserves the accumulated due-for-update state with no extra
// bookkeeping required.
export async function triggerMemoryUpdate(
  payload: MemoryUpdateTriggerPayload,
  deps: MemoryUpdateTriggerDeps = {}
): Promise<void> {
  const disabled = deps.disabled ?? isMemoryUpdateDisabled();
  if (disabled) {
    console.error("[chat] memory-update trigger skipped: MEMORY_UPDATE_DISABLED=true");
    return;
  }

  const internalSecret = deps.internalSecret ?? process.env.INTERNAL_MEMORY_UPDATE_SECRET;
  if (!internalSecret) {
    // Don't fire a call the endpoint is guaranteed to reject — avoids a
    // pointless network round trip / timeout on every trigger.
    console.error("[chat] memory-update trigger skipped: INTERNAL_MEMORY_UPDATE_SECRET is not set");
    return;
  }

  const internalOrigin = deps.internalOrigin !== undefined ? deps.internalOrigin : resolveInternalOrigin();
  if (!internalOrigin) {
    // Never derived from the request — if the explicit server-side setting
    // is missing or fails validation, skip rather than guess.
    console.error("[chat] memory-update trigger skipped: INTERNAL_APP_ORIGIN is not set or invalid");
    return;
  }

  const vercelBypass = deps.vercelProtectionBypass ?? resolveVercelProtectionBypass();
  if (vercelBypass.required && !vercelBypass.secret) {
    // Preview is gated by Vercel's own SSO wall at the edge — without this
    // header the request would be blocked there regardless of our own
    // secret, so don't fire a call that's guaranteed to fail. See
    // resolveVercelProtectionBypass for why presence can't be assumed.
    console.error(
      "[chat] memory-update trigger skipped: running on Vercel Preview but VERCEL_AUTOMATION_BYPASS_SECRET is not available to this deployment (configure/verify Protection Bypass for Automation for this project, then redeploy)"
    );
    return;
  }

  const fetchFn = deps.fetchFn ?? fetch;
  const internalUrl = new URL("/api/internal/memory-update", internalOrigin).href;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    [INTERNAL_MEMORY_UPDATE_SECRET_HEADER]: internalSecret,
  };
  if (vercelBypass.required && vercelBypass.secret) {
    headers[VERCEL_PROTECTION_BYPASS_HEADER] = vercelBypass.secret;
  }

  // Awaited so Vercel doesn't kill the request before it reaches
  // /api/internal/memory-update. Adds latency only on trigger messages
  // (every ~5 answered turns). Replacing this blocking wait with a
  // background mechanism is Package E's job, not this one.
  try {
    const triggerRes = await fetchFn(internalUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      // Never follow a redirect on a request carrying the internal secret —
      // a 3xx response here would otherwise resend that header to whatever
      // address the Location points at, which could be a different host
      // entirely. This turns a redirect into a thrown error instead,
      // caught below like any other failure.
      redirect: "error",
      // Cap wait time so a slow memory-update pipeline doesn't block the chat
      // response. Memory counter is not reset on timeout — the trigger will
      // retry on the next turn.
      signal: AbortSignal.timeout(20000),
    });
    if (!triggerRes.ok) {
      console.error("[chat] memory-update trigger HTTP error:", triggerRes.status);
    }
  } catch (e) {
    const isTimeout = e instanceof Error && e.name === "AbortError";
    console.error("[chat] memory-update trigger failed:", isTimeout ? "timeout (20s)" : e);
  }
}
