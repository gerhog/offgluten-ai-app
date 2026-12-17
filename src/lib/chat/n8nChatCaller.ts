import { N8N_SHARED_SECRET_HEADER, resolveN8nSharedSecret, resolveN8nWebhookUrl } from "./n8nAuth";

export type N8nChatCallResult =
  | { ok: true; data: unknown }
  | { ok: false; reason: "misconfigured" | "unavailable" };

export type N8nChatCallDeps = {
  fetchFn?: typeof fetch;
  /** Test-only override. `undefined` = use the real resolveN8nWebhookUrl("N8N_WEBHOOK_URL"). */
  webhookUrl?: string | null;
  /** Test-only override. `undefined` = use the real resolveN8nSharedSecret(). */
  sharedSecret?: string | null;
};

// Isolated, directly-testable wrapper around the main chat webhook call —
// extracted out of /api/chat so the header/secret/redirect behavior can be
// unit-tested with an injected fetch, without standing up a full fake
// Supabase session for the rest of that route. Mirrors the dependency-
// injection pattern already used by triggerMemoryUpdate (Package A).
//
// Never throws. "misconfigured" means the call was never attempted (missing
// URL or secret); "unavailable" covers every failure after an attempt was
// made (network error, non-ok response, unparseable body, or a redirect —
// redirect:"error" turns a 3xx into a thrown error, caught here like any
// other failure, so the secret header is never resent to a different host).
export async function callN8nChatWebhook(
  payload: Record<string, unknown>,
  deps: N8nChatCallDeps = {}
): Promise<N8nChatCallResult> {
  const webhookUrl = deps.webhookUrl !== undefined ? deps.webhookUrl : resolveN8nWebhookUrl("N8N_WEBHOOK_URL");
  const sharedSecret = deps.sharedSecret !== undefined ? deps.sharedSecret : resolveN8nSharedSecret();

  if (!webhookUrl || !sharedSecret) {
    return { ok: false, reason: "misconfigured" };
  }

  const fetchFn = deps.fetchFn ?? fetch;

  try {
    const res = await fetchFn(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [N8N_SHARED_SECRET_HEADER]: sharedSecret,
      },
      body: JSON.stringify(payload),
      redirect: "error",
      signal: AbortSignal.timeout(35000),
    });

    if (!res.ok) {
      return { ok: false, reason: "unavailable" };
    }

    const data = await res.json();
    return { ok: true, data };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}
