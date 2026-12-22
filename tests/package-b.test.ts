// Package B test suite — same no-framework, no-new-dependency pattern as
// package-a.test.ts. Run via `npm run test:package-b` (tsc -> .test-build,
// then `node -r ./tests/register.cjs`). Never touches a real n8n instance,
// real Supabase project, or the network — fetch and the Supabase service
// client are faked exactly as in Package A's suite.
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import {
  resolveN8nSharedSecret,
  isAllowedN8nWebhookUrl,
  resolveN8nWebhookUrl,
  N8N_SHARED_SECRET_HEADER,
} from "@/lib/chat/n8nAuth";
import { callN8nChatWebhook } from "@/lib/chat/n8nChatCaller";
import { POST } from "@/app/api/internal/memory-update/route";

const path = require("path");
const { __getLastFakeClient } = require(
  path.join(process.cwd(), "tests", "fakes", "supabase-service.cjs")
) as { __getLastFakeClient: () => { calls: Record<string, Array<{ op: string }>> } | null };

const INTERNAL_SECRET_HEADER = "x-offgluten-internal-key"; // same literal as N8N_SHARED_SECRET_HEADER, by design

async function withEnv(vars: Record<string, string | undefined>, fn: () => unknown): Promise<void> {
  const prev: Record<string, string | undefined> = {};
  for (const k of Object.keys(vars)) {
    prev[k] = process.env[k];
    if (vars[k] === undefined) delete process.env[k];
    else process.env[k] = vars[k];
  }
  try {
    await fn();
  } finally {
    for (const k of Object.keys(prev)) {
      if (prev[k] === undefined) delete process.env[k];
      else process.env[k] = prev[k];
    }
  }
}

let passed = 0;
async function test(name: string, fn: () => unknown): Promise<void> {
  await fn();
  passed++;
  console.log(`  ok - ${name}`);
}

const VALID_MEMORY_BODY = {
  user_id: "user-456",
  last_user_message: "Можно ли есть гречку?",
  last_assistant_answer: "Да, гречка не содержит глютена.",
  recent_turns: [],
};

function makeMemoryRequest(opts: { header?: string; body?: unknown }): NextRequest {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (opts.header !== undefined) headers[INTERNAL_SECRET_HEADER] = opts.header;
  return new NextRequest("http://localhost/api/internal/memory-update", {
    method: "POST",
    headers,
    body: JSON.stringify(opts.body ?? {}),
  });
}

async function main(): Promise<void> {
  console.log("=== n8nAuth.resolveN8nSharedSecret ===");

  await test("returns null when unset or empty", async () => {
    await withEnv({ N8N_SHARED_SECRET: undefined }, () => {
      assert.equal(resolveN8nSharedSecret(), null);
    });
    await withEnv({ N8N_SHARED_SECRET: "" }, () => {
      assert.equal(resolveN8nSharedSecret(), null);
    });
  });

  await test("returns the exact configured value when set", () =>
    withEnv({ N8N_SHARED_SECRET: "n8n-s3cr3t" }, () => {
      assert.equal(resolveN8nSharedSecret(), "n8n-s3cr3t");
    })
  );

  console.log("=== n8nAuth.isAllowedN8nWebhookUrl / resolveN8nWebhookUrl ===");

  await test("accepts a full https webhook URL with a path", () => {
    assert.equal(isAllowedN8nWebhookUrl("https://n8n.offgluten.ru/webhook/openclaw-edit-chat"), true);
  });

  await test("accepts http only when not running on Vercel (VERCEL_ENV unset)", async () => {
    await withEnv({ VERCEL_ENV: undefined }, () => {
      assert.equal(isAllowedN8nWebhookUrl("http://localhost:5678/webhook/test"), true);
    });
    await withEnv({ VERCEL_ENV: "preview" }, () => {
      assert.equal(isAllowedN8nWebhookUrl("http://localhost:5678/webhook/test"), false);
    });
  });

  await test("rejects a disallowed protocol or malformed value", () => {
    assert.equal(isAllowedN8nWebhookUrl("ftp://example.com/webhook"), false);
    assert.equal(isAllowedN8nWebhookUrl("not a url"), false);
    assert.equal(isAllowedN8nWebhookUrl(""), false);
  });

  await test("resolveN8nWebhookUrl returns null when unset or invalid, the value when valid", async () => {
    await withEnv({ N8N_WEBHOOK_URL: undefined }, () => {
      assert.equal(resolveN8nWebhookUrl("N8N_WEBHOOK_URL"), null);
    });
    await withEnv({ N8N_WEBHOOK_URL: "not-a-url" }, () => {
      assert.equal(resolveN8nWebhookUrl("N8N_WEBHOOK_URL"), null);
    });
    await withEnv({ N8N_WEBHOOK_URL: "https://n8n.offgluten.ru/webhook/openclaw-edit-chat" }, () => {
      assert.equal(
        resolveN8nWebhookUrl("N8N_WEBHOOK_URL"),
        "https://n8n.offgluten.ru/webhook/openclaw-edit-chat"
      );
    });
  });

  console.log("=== callN8nChatWebhook (the exact function /api/chat calls) ===");

  await test("misconfigured (no fetch attempted) when the webhook URL is missing", async () => {
    let called = false;
    const fakeFetch = (async () => {
      called = true;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    const result = await callN8nChatWebhook(
      { message: "x" },
      { webhookUrl: null, sharedSecret: "s3cr3t", fetchFn: fakeFetch }
    );
    assert.deepEqual(result, { ok: false, reason: "misconfigured" });
    assert.equal(called, false);
  });

  await test("misconfigured (no fetch attempted) when the shared secret is missing or empty", async () => {
    let called = false;
    const fakeFetch = (async () => {
      called = true;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    const result = await callN8nChatWebhook(
      { message: "x" },
      { webhookUrl: "https://n8n.offgluten.ru/webhook/openclaw-edit-chat", sharedSecret: null, fetchFn: fakeFetch }
    );
    assert.deepEqual(result, { ok: false, reason: "misconfigured" });
    assert.equal(called, false);
  });

  await test("sends the shared-secret header, URL/body, and redirect:'error' when configured", async () => {
    let capturedUrl: string | undefined;
    let capturedHeaders: Record<string, string> | undefined;
    let capturedBody: string | undefined;
    let capturedRedirect: string | undefined;
    const fakeFetch = (async (url: unknown, init: RequestInit = {}) => {
      capturedUrl = String(url);
      capturedHeaders = init.headers as Record<string, string>;
      capturedBody = init.body as string;
      capturedRedirect = init.redirect;
      return new Response(JSON.stringify({ status: "answered" }), { status: 200 });
    }) as typeof fetch;

    const result = await callN8nChatWebhook(
      { message: "Можно ли есть гречку?" },
      {
        webhookUrl: "https://n8n.offgluten.ru/webhook/openclaw-edit-chat",
        sharedSecret: "chat-n8n-s3cr3t",
        fetchFn: fakeFetch,
      }
    );

    assert.deepEqual(result, { ok: true, data: { status: "answered" } });
    assert.equal(capturedUrl, "https://n8n.offgluten.ru/webhook/openclaw-edit-chat");
    assert.equal(capturedHeaders?.[N8N_SHARED_SECRET_HEADER], "chat-n8n-s3cr3t");
    assert.deepEqual(JSON.parse(capturedBody ?? "{}"), { message: "Можно ли есть гречку?" });
    assert.equal(capturedRedirect, "error", "must not auto-follow redirects on a request carrying the shared secret");
  });

  await test("exercises the real env-resolution path (no deps override)", () =>
    withEnv(
      {
        N8N_WEBHOOK_URL: "https://n8n.offgluten.ru/webhook/openclaw-edit-chat",
        N8N_SHARED_SECRET: "real-env-secret",
      },
      async () => {
        let capturedHeaders: Record<string, string> | undefined;
        const fakeFetch = (async (_url: unknown, init: RequestInit = {}) => {
          capturedHeaders = init.headers as Record<string, string>;
          return new Response(JSON.stringify({ status: "answered" }), { status: 200 });
        }) as typeof fetch;
        const result = await callN8nChatWebhook({ message: "x" }, { fetchFn: fakeFetch });
        assert.equal(result.ok, true);
        assert.equal(capturedHeaders?.[N8N_SHARED_SECRET_HEADER], "real-env-secret");
      }
    )
  );

  await test("never throws when the injected fetch rejects (simulated redirect:'error' rejection)", async () => {
    const fakeFetch = (async () => {
      throw new TypeError("Failed to fetch (simulated redirect rejection)");
    }) as typeof fetch;
    const result = await callN8nChatWebhook(
      { message: "x" },
      { webhookUrl: "https://n8n.offgluten.ru/webhook/openclaw-edit-chat", sharedSecret: "s3cr3t", fetchFn: fakeFetch }
    );
    assert.deepEqual(result, { ok: false, reason: "unavailable" });
  });

  await test("never throws when the injected fetch resolves with a non-ok status", async () => {
    const fakeFetch = (async () => new Response("{}", { status: 500 })) as typeof fetch;
    const result = await callN8nChatWebhook(
      { message: "x" },
      { webhookUrl: "https://n8n.offgluten.ru/webhook/openclaw-edit-chat", sharedSecret: "s3cr3t", fetchFn: fakeFetch }
    );
    assert.deepEqual(result, { ok: false, reason: "unavailable" });
  });

  console.log("=== POST /api/internal/memory-update + N8N_SHARED_SECRET (real route handler; Supabase + n8n fetch faked) ===");

  const realFetch = globalThis.fetch;
  let n8nFetchCalls: Array<{ url: string; headers: Record<string, string>; redirect?: string }> = [];
  (globalThis as unknown as { fetch: typeof fetch }).fetch = (async (url: unknown, init: RequestInit = {}) => {
    n8nFetchCalls.push({
      url: String(url),
      headers: init.headers as Record<string, string>,
      redirect: init.redirect,
    });
    return new Response(JSON.stringify({ summary: null, facts: [] }), { status: 200 });
  }) as typeof fetch;

  try {
    await test("missing N8N_SHARED_SECRET -> 500 misconfigured, zero Supabase calls, zero n8n calls (even with a valid internal auth header)", () =>
      withEnv(
        {
          INTERNAL_MEMORY_UPDATE_SECRET: "app-internal-s3cr3t",
          N8N_MEMORY_UPDATE_WEBHOOK_URL: "https://n8n.offgluten.ru/webhook/memory-update",
          N8N_SHARED_SECRET: undefined,
        },
        async () => {
          n8nFetchCalls = [];
          const res = await POST(makeMemoryRequest({ header: "app-internal-s3cr3t", body: VALID_MEMORY_BODY }));
          assert.equal(res.status, 500);
          const json = await res.json();
          assert.equal(json.error, "misconfigured");
          assert.equal(__getLastFakeClient(), null, "Supabase must not be reached before the n8n secret is confirmed");
          assert.equal(n8nFetchCalls.length, 0);
        }
      )
    );

    await test("empty N8N_SHARED_SECRET behaves the same as unset -> 500 misconfigured, zero network calls", () =>
      withEnv(
        {
          INTERNAL_MEMORY_UPDATE_SECRET: "app-internal-s3cr3t",
          N8N_MEMORY_UPDATE_WEBHOOK_URL: "https://n8n.offgluten.ru/webhook/memory-update",
          N8N_SHARED_SECRET: "",
        },
        async () => {
          n8nFetchCalls = [];
          const res = await POST(makeMemoryRequest({ header: "app-internal-s3cr3t", body: VALID_MEMORY_BODY }));
          assert.equal(res.status, 500);
          assert.equal(n8nFetchCalls.length, 0);
        }
      )
    );

    await test(
      "configured N8N_SHARED_SECRET -> outgoing n8n call carries it on X-Offgluten-Internal-Key, distinct from INTERNAL_MEMORY_UPDATE_SECRET, plus redirect:'error'",
      () =>
        withEnv(
          {
            INTERNAL_MEMORY_UPDATE_SECRET: "app-internal-s3cr3t",
            N8N_MEMORY_UPDATE_WEBHOOK_URL: "https://n8n.offgluten.ru/webhook/memory-update",
            N8N_SHARED_SECRET: "n8n-only-s3cr3t",
          },
          async () => {
            n8nFetchCalls = [];
            const res = await POST(makeMemoryRequest({ header: "app-internal-s3cr3t", body: VALID_MEMORY_BODY }));
            assert.equal(res.status, 200);
            assert.equal(n8nFetchCalls.length, 1);
            // Same header NAME as the incoming app-internal check, by design — but a DIFFERENT value, and it
            // must be the n8n-only secret, never the app-internal one, despite both using
            // "x-offgluten-internal-key".
            assert.equal(n8nFetchCalls[0].headers?.[N8N_SHARED_SECRET_HEADER], "n8n-only-s3cr3t");
            assert.notEqual(n8nFetchCalls[0].headers?.[N8N_SHARED_SECRET_HEADER], "app-internal-s3cr3t");
            assert.equal(n8nFetchCalls[0].redirect, "error");
          }
        )
    );

    await test("Package A's own auth guard is unaffected by N8N_SHARED_SECRET state: wrong internal header still -> 401 even with a valid N8N_SHARED_SECRET configured", () =>
      withEnv(
        {
          INTERNAL_MEMORY_UPDATE_SECRET: "app-internal-s3cr3t",
          N8N_MEMORY_UPDATE_WEBHOOK_URL: "https://n8n.offgluten.ru/webhook/memory-update",
          N8N_SHARED_SECRET: "n8n-only-s3cr3t",
        },
        async () => {
          n8nFetchCalls = [];
          const beforeCalls = __getLastFakeClient()?.calls.user_memory?.length ?? 0;
          const res = await POST(makeMemoryRequest({ header: "wrong", body: VALID_MEMORY_BODY }));
          assert.equal(res.status, 401);
          assert.equal(n8nFetchCalls.length, 0);
          const afterCalls = __getLastFakeClient()?.calls.user_memory?.length ?? 0;
          assert.equal(afterCalls, beforeCalls, "a rejected auth check must not reach Supabase at all");
        }
      )
    );

    await test("never throws when the injected n8n fetch rejects (simulated redirect:'error' rejection) -> 503 n8n_unavailable", () =>
      withEnv(
        {
          INTERNAL_MEMORY_UPDATE_SECRET: "app-internal-s3cr3t",
          N8N_MEMORY_UPDATE_WEBHOOK_URL: "https://n8n.offgluten.ru/webhook/memory-update",
          N8N_SHARED_SECRET: "n8n-only-s3cr3t",
        },
        async () => {
          const prevFetch = (globalThis as unknown as { fetch: typeof fetch }).fetch;
          (globalThis as unknown as { fetch: typeof fetch }).fetch = (async () => {
            throw new TypeError("Failed to fetch (simulated redirect rejection)");
          }) as typeof fetch;
          try {
            const res = await POST(makeMemoryRequest({ header: "app-internal-s3cr3t", body: VALID_MEMORY_BODY }));
            assert.equal(res.status, 503);
            const json = await res.json();
            assert.equal(json.error, "n8n_unavailable");
          } finally {
            (globalThis as unknown as { fetch: typeof fetch }).fetch = prevFetch;
          }
        }
      )
    );
  } finally {
    (globalThis as unknown as { fetch: typeof fetch }).fetch = realFetch;
  }

  console.log(`\n${passed} passed, 0 failed`);
}

main().catch((err) => {
  console.error("\nFAILED:", err);
  process.exitCode = 1;
});
