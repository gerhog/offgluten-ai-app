import { INTERNAL_MEMORY_UPDATE_SECRET_HEADER, isMemoryUpdateDisabled } from "./internalAuth";

export type MemoryUpdateTriggerPayload = {
  user_id: string;
  last_user_message: string;
  last_assistant_answer: string;
  recent_turns: Array<{ role: string; text: string }>;
};

// Dependency-injection seam for tests only — production callers rely on the
// defaults (global fetch, isMemoryUpdateDisabled(), process.env).
export type MemoryUpdateTriggerDeps = {
  fetchFn?: typeof fetch;
  internalSecret?: string;
  disabled?: boolean;
};

// Fires the internal memory-update call, applying the kill-switch and the
// misconfigured-secret guard. Never throws — a failure here must never
// affect the chat response; callers can `await` this without a try/catch.
//
// Because the "answered since last update" counter is only ever reset
// inside /api/internal/memory-update after a successful write, simply
// returning early here (disabled, or secret missing) already preserves the
// accumulated due-for-update state with no extra bookkeeping required.
export async function triggerMemoryUpdate(
  originUrl: string,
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

  const fetchFn = deps.fetchFn ?? fetch;
  // Path is a literal, origin is the caller's own trusted request origin —
  // neither is derived from request body/query input, so this can't be
  // redirected to an arbitrary address by untrusted data.
  const internalUrl = new URL("/api/internal/memory-update", originUrl).href;

  // Awaited so Vercel doesn't kill the request before it reaches
  // /api/internal/memory-update. Adds latency only on trigger messages
  // (every ~5 answered turns). Replacing this blocking wait with a
  // background mechanism is Package E's job, not this one.
  try {
    const triggerRes = await fetchFn(internalUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [INTERNAL_MEMORY_UPDATE_SECRET_HEADER]: internalSecret,
      },
      body: JSON.stringify(payload),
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
