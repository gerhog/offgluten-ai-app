// Package A test suite — no test framework, no new dependency. Run via the
// documented npm script (see package.json), which compiles this file with
// tsc and runs the result with plain `node -r ./tests/register.cjs`.
// register.cjs makes "@/..." imports resolve and substitutes
// @/lib/supabase/service with an in-memory fake — no real Supabase project
// or network call is ever reached. Any assertion failure throws, which
// surfaces as an uncaught exception and a non-zero exit code.
import assert from "node:assert/strict";
import path from "node:path";
import { NextRequest } from "next/server";
import {
  isAuthorizedInternalCall,
  isMemoryUpdateDisabled,
  isAllowedInternalOrigin,
  resolveInternalOrigin,
  resolveVercelProtectionBypass,
} from "@/lib/chat/internalAuth";
import { triggerMemoryUpdate } from "@/lib/chat/memoryUpdateTrigger";
import { POST } from "@/app/api/internal/memory-update/route";

// Required via an absolute path (not a relative one) because this file is
// compiled into .test-build/tests/, while tests/fakes/ is not compiled —
// relative-from-compiled-output would point at the wrong place.
const { __getLastFakeClient } = require(
  path.join(process.cwd(), "tests", "fakes", "supabase-service.cjs")
) as { __getLastFakeClient: () => { calls: Record<string, Array<{ op: string }>> } | null };

const SECRET_HEADER = "x-offgluten-internal-key";
const VERCEL_BYPASS_HEADER = "x-vercel-protection-bypass";

// Temporarily sets/unsets env vars for the duration of fn, then restores the
// previous values exactly (including "was unset").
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

const VALID_BODY = {
  user_id: "user-123",
  last_user_message: "Можно ли есть овёс?",
  last_assistant_answer: "Зависит от сорта и перекрёстного загрязнения...",
  recent_turns: [],
};

function makeRequest(opts: { header?: string; body?: unknown; rawBody?: string }): NextRequest {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (opts.header !== undefined) headers[SECRET_HEADER] = opts.header;
  const body = opts.rawBody !== undefined ? opts.rawBody : JSON.stringify(opts.body ?? {});
  return new NextRequest("http://localhost/api/internal/memory-update", {
    method: "POST",
    headers,
    body,
  });
}

async function main(): Promise<void> {
  console.log("=== internalAuth.isAuthorizedInternalCall ===");

  await test("rejects a missing header when the secret is configured", () =>
    withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, () => {
      assert.equal(isAuthorizedInternalCall(null), false);
    })
  );

  await test("rejects an empty-string header when the secret is configured", () =>
    withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, () => {
      assert.equal(isAuthorizedInternalCall(""), false);
    })
  );

  await test("rejects a wrong header value of the same length as the secret", () =>
    withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, () => {
      assert.equal(isAuthorizedInternalCall("wr0ng1"), false); // also 6 chars
    })
  );

  await test("rejects a wrong header value of a different length than the secret", () =>
    withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, () => {
      assert.equal(isAuthorizedInternalCall("short"), false);
      assert.equal(isAuthorizedInternalCall("a-much-longer-wrong-value"), false);
    })
  );

  await test("accepts the exact correct header value", () =>
    withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, () => {
      assert.equal(isAuthorizedInternalCall("s3cr3t"), true);
    })
  );

  await test("rejects everything when the secret is unset, including an empty header", () =>
    withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: undefined }, () => {
      assert.equal(isAuthorizedInternalCall(null), false);
      assert.equal(isAuthorizedInternalCall(""), false);
      assert.equal(isAuthorizedInternalCall("anything"), false);
    })
  );

  await test("rejects everything when the secret is an empty string, including an empty header", () =>
    withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "" }, () => {
      assert.equal(isAuthorizedInternalCall(null), false);
      assert.equal(isAuthorizedInternalCall(""), false);
      assert.equal(isAuthorizedInternalCall("anything"), false);
    })
  );

  console.log("=== internalAuth.isMemoryUpdateDisabled ===");

  await test('is true only for the exact string "true"', () =>
    withEnv({ MEMORY_UPDATE_DISABLED: "true" }, () => {
      assert.equal(isMemoryUpdateDisabled(), true);
    })
  );

  await test("is false when unset or set to any other value", async () => {
    await withEnv({ MEMORY_UPDATE_DISABLED: undefined }, () => {
      assert.equal(isMemoryUpdateDisabled(), false);
    });
    await withEnv({ MEMORY_UPDATE_DISABLED: "TRUE" }, () => {
      assert.equal(isMemoryUpdateDisabled(), false);
    });
    await withEnv({ MEMORY_UPDATE_DISABLED: "1" }, () => {
      assert.equal(isMemoryUpdateDisabled(), false);
    });
    await withEnv({ MEMORY_UPDATE_DISABLED: "false" }, () => {
      assert.equal(isMemoryUpdateDisabled(), false);
    });
  });

  console.log("=== internalAuth.isAllowedInternalOrigin / resolveInternalOrigin ===");

  await test("accepts a bare https origin unconditionally", () => {
    assert.equal(isAllowedInternalOrigin("https://offgluten-ai-app.vercel.app"), true);
  });

  await test("accepts a bare http origin only when not running on Vercel (VERCEL_ENV unset)", async () => {
    await withEnv({ VERCEL_ENV: undefined }, () => {
      assert.equal(isAllowedInternalOrigin("http://localhost:3000"), true);
    });
    await withEnv({ VERCEL_ENV: "preview" }, () => {
      assert.equal(isAllowedInternalOrigin("http://localhost:3000"), false);
    });
    await withEnv({ VERCEL_ENV: "production" }, () => {
      assert.equal(isAllowedInternalOrigin("http://some-internal-host"), false);
    });
  });

  await test("rejects a disallowed protocol", () => {
    assert.equal(isAllowedInternalOrigin("ftp://example.com"), false);
    assert.equal(isAllowedInternalOrigin("javascript:alert(1)"), false);
  });

  await test("rejects a malformed/unparseable value", () => {
    assert.equal(isAllowedInternalOrigin("not a url at all"), false);
    assert.equal(isAllowedInternalOrigin(""), false);
  });

  await test("rejects anything beyond a bare origin (path, trailing slash, query)", () => {
    assert.equal(isAllowedInternalOrigin("https://example.com/"), false);
    assert.equal(isAllowedInternalOrigin("https://example.com/some/path"), false);
    assert.equal(isAllowedInternalOrigin("https://example.com?x=1"), false);
  });

  await test("resolveInternalOrigin returns null when INTERNAL_APP_ORIGIN is unset or invalid", async () => {
    await withEnv({ INTERNAL_APP_ORIGIN: undefined }, () => {
      assert.equal(resolveInternalOrigin(), null);
    });
    await withEnv({ INTERNAL_APP_ORIGIN: "" }, () => {
      assert.equal(resolveInternalOrigin(), null);
    });
    await withEnv({ INTERNAL_APP_ORIGIN: "not-a-url", VERCEL_ENV: undefined }, () => {
      assert.equal(resolveInternalOrigin(), null);
    });
  });

  await test("resolveInternalOrigin returns the exact configured value when valid", async () => {
    await withEnv({ INTERNAL_APP_ORIGIN: "https://offgluten-ai-app.vercel.app", VERCEL_ENV: "production" }, () => {
      assert.equal(resolveInternalOrigin(), "https://offgluten-ai-app.vercel.app");
    });
  });

  console.log("=== internalAuth.resolveVercelProtectionBypass ===");

  await test("not required outside Vercel Preview, regardless of the secret", async () => {
    await withEnv({ VERCEL_ENV: undefined, VERCEL_AUTOMATION_BYPASS_SECRET: "abc" }, () => {
      assert.deepEqual(resolveVercelProtectionBypass(), { required: false });
    });
    await withEnv({ VERCEL_ENV: "production", VERCEL_AUTOMATION_BYPASS_SECRET: "abc" }, () => {
      assert.deepEqual(resolveVercelProtectionBypass(), { required: false });
    });
  });

  await test("required with the secret on Preview when VERCEL_AUTOMATION_BYPASS_SECRET is set", () =>
    withEnv({ VERCEL_ENV: "preview", VERCEL_AUTOMATION_BYPASS_SECRET: "preview-bypass-abc" }, () => {
      assert.deepEqual(resolveVercelProtectionBypass(), { required: true, secret: "preview-bypass-abc" });
    })
  );

  await test("required but secret null on Preview when VERCEL_AUTOMATION_BYPASS_SECRET is unset or empty", async () => {
    await withEnv({ VERCEL_ENV: "preview", VERCEL_AUTOMATION_BYPASS_SECRET: undefined }, () => {
      assert.deepEqual(resolveVercelProtectionBypass(), { required: true, secret: null });
    });
    await withEnv({ VERCEL_ENV: "preview", VERCEL_AUTOMATION_BYPASS_SECRET: "" }, () => {
      assert.deepEqual(resolveVercelProtectionBypass(), { required: true, secret: null });
    });
  });

  console.log("=== triggerMemoryUpdate (the exact function /api/chat calls) ===");

  await test("skips the call entirely when disabled", async () => {
    let called = false;
    const fakeFetch = (async () => {
      called = true;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    await triggerMemoryUpdate(VALID_BODY, {
      disabled: true,
      internalSecret: "s3cr3t",
      internalOrigin: "http://localhost:3000",
      fetchFn: fakeFetch,
    });
    assert.equal(called, false);
  });

  await test("skips the call entirely when the secret is missing", async () => {
    let called = false;
    const fakeFetch = (async () => {
      called = true;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    await triggerMemoryUpdate(VALID_BODY, {
      disabled: false,
      internalSecret: undefined,
      internalOrigin: "http://localhost:3000",
      fetchFn: fakeFetch,
    });
    assert.equal(called, false);
  });

  await test("skips the call entirely when the resolved origin is null (invalid/missing address) — untrusted address never receives the secret", async () => {
    let called = false;
    const fakeFetch = (async () => {
      called = true;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    await assert.doesNotReject(
      triggerMemoryUpdate(VALID_BODY, {
        disabled: false,
        internalSecret: "s3cr3t",
        internalOrigin: null, // explicit override simulating "unset or invalid"
        fetchFn: fakeFetch,
      })
    );
    assert.equal(called, false, "the secret must never be sent when the origin is untrusted");
  });

  await test("exercises the real origin-resolution path: skips via resolveInternalOrigin() reading an invalid INTERNAL_APP_ORIGIN from env (no deps override)", () =>
    withEnv({ INTERNAL_APP_ORIGIN: "not-a-url", VERCEL_ENV: undefined, INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, async () => {
      let called = false;
      const fakeFetch = (async () => {
        called = true;
        return new Response("{}", { status: 200 });
      }) as typeof fetch;
      // No `internalOrigin` in deps -> falls through to the real resolveInternalOrigin().
      await triggerMemoryUpdate(VALID_BODY, { fetchFn: fakeFetch });
      assert.equal(called, false);
    })
  );

  await test("exercises the real origin-resolution path: calls fetch with a valid INTERNAL_APP_ORIGIN read from env (no deps override)", () =>
    withEnv({ INTERNAL_APP_ORIGIN: "http://localhost:4000", VERCEL_ENV: undefined, INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, async () => {
      let capturedUrl: string | undefined;
      const fakeFetch = (async (url: unknown) => {
        capturedUrl = String(url);
        return new Response("{}", { status: 200 });
      }) as typeof fetch;
      await triggerMemoryUpdate(VALID_BODY, { fetchFn: fakeFetch });
      assert.equal(capturedUrl, "http://localhost:4000/api/internal/memory-update");
    })
  );

  await test("sends the secret header, expected URL/body, and redirect:'error' when enabled and configured", async () => {
    let capturedUrl: string | undefined;
    let capturedHeaders: Record<string, string> | undefined;
    let capturedBody: string | undefined;
    let capturedRedirect: string | undefined;
    const fakeFetch = (async (url: unknown, init: RequestInit = {}) => {
      capturedUrl = String(url);
      capturedHeaders = init.headers as Record<string, string>;
      capturedBody = init.body as string;
      capturedRedirect = init.redirect;
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }) as typeof fetch;

    await triggerMemoryUpdate(VALID_BODY, {
      disabled: false,
      internalSecret: "s3cr3t",
      internalOrigin: "http://localhost:3000",
      fetchFn: fakeFetch,
    });

    assert.equal(capturedUrl, "http://localhost:3000/api/internal/memory-update");
    assert.equal(capturedHeaders?.[SECRET_HEADER], "s3cr3t");
    assert.deepEqual(JSON.parse(capturedBody ?? "{}"), VALID_BODY);
    assert.equal(capturedRedirect, "error", "must not auto-follow redirects on a request carrying the secret");
  });

  console.log("=== triggerMemoryUpdate + Vercel Protection Bypass ===");

  await test("Preview with the bypass secret configured sends BOTH the internal secret header and the Vercel bypass header", async () => {
    let capturedHeaders: Record<string, string> | undefined;
    let capturedRedirect: string | undefined;
    const fakeFetch = (async (_url: unknown, init: RequestInit = {}) => {
      capturedHeaders = init.headers as Record<string, string>;
      capturedRedirect = init.redirect;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;

    await triggerMemoryUpdate(VALID_BODY, {
      disabled: false,
      internalSecret: "s3cr3t",
      internalOrigin: "https://preview.example.vercel.app",
      vercelProtectionBypass: { required: true, secret: "preview-bypass-abc" },
      fetchFn: fakeFetch,
    });

    assert.equal(capturedHeaders?.[SECRET_HEADER], "s3cr3t");
    assert.equal(capturedHeaders?.[VERCEL_BYPASS_HEADER], "preview-bypass-abc");
    assert.equal(capturedRedirect, "error", "redirect:'error' must still be set alongside the bypass header");
  });

  await test("exercises the real resolver: Production does not send the Vercel bypass header, even if the secret happens to be set", () =>
    withEnv(
      {
        VERCEL_ENV: "production",
        VERCEL_AUTOMATION_BYPASS_SECRET: "should-never-be-sent",
        INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t",
      },
      async () => {
        let capturedHeaders: Record<string, string> | undefined;
        const fakeFetch = (async (_url: unknown, init: RequestInit = {}) => {
          capturedHeaders = init.headers as Record<string, string>;
          return new Response("{}", { status: 200 });
        }) as typeof fetch;
        // No deps.vercelProtectionBypass override -> exercises the real resolveVercelProtectionBypass().
        await triggerMemoryUpdate(VALID_BODY, {
          internalOrigin: "https://offgluten-ai-app.vercel.app",
          fetchFn: fakeFetch,
        });
        assert.equal(capturedHeaders?.[SECRET_HEADER], "s3cr3t");
        assert.equal(capturedHeaders?.[VERCEL_BYPASS_HEADER], undefined);
      }
    )
  );

  await test("exercises the real resolver: local dev (VERCEL_ENV unset) does not send the Vercel bypass header", () =>
    withEnv(
      { VERCEL_ENV: undefined, VERCEL_AUTOMATION_BYPASS_SECRET: undefined, INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" },
      async () => {
        let capturedHeaders: Record<string, string> | undefined;
        const fakeFetch = (async (_url: unknown, init: RequestInit = {}) => {
          capturedHeaders = init.headers as Record<string, string>;
          return new Response("{}", { status: 200 });
        }) as typeof fetch;
        await triggerMemoryUpdate(VALID_BODY, {
          internalOrigin: "http://localhost:3000",
          fetchFn: fakeFetch,
        });
        assert.equal(capturedHeaders?.[SECRET_HEADER], "s3cr3t");
        assert.equal(capturedHeaders?.[VERCEL_BYPASS_HEADER], undefined);
      }
    )
  );

  await test("Preview without the bypass secret available skips the call entirely — predictable, no throw, chat response unaffected", async () => {
    let called = false;
    const fakeFetch = (async () => {
      called = true;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    await assert.doesNotReject(
      triggerMemoryUpdate(VALID_BODY, {
        disabled: false,
        internalSecret: "s3cr3t",
        internalOrigin: "https://preview.example.vercel.app",
        vercelProtectionBypass: { required: true, secret: null }, // Preview, but secret not available to this deployment
        fetchFn: fakeFetch,
      })
    );
    assert.equal(called, false, "must not attempt a call Vercel's own edge is guaranteed to block");
  });

  await test("kill-switch still prevents any network call even when the Vercel bypass secret is available", async () => {
    let called = false;
    const fakeFetch = (async () => {
      called = true;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    await triggerMemoryUpdate(VALID_BODY, {
      disabled: true,
      internalSecret: "s3cr3t",
      internalOrigin: "https://preview.example.vercel.app",
      vercelProtectionBypass: { required: true, secret: "preview-bypass-abc" },
      fetchFn: fakeFetch,
    });
    assert.equal(called, false);
  });

  await test("an invalid/missing internal origin still prevents any network call even when the Vercel bypass secret is available", async () => {
    let called = false;
    const fakeFetch = (async () => {
      called = true;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    await triggerMemoryUpdate(VALID_BODY, {
      disabled: false,
      internalSecret: "s3cr3t",
      internalOrigin: null,
      vercelProtectionBypass: { required: true, secret: "preview-bypass-abc" },
      fetchFn: fakeFetch,
    });
    assert.equal(called, false, "the secret must never be sent when the origin is untrusted, bypass header or not");
  });

  await test("never throws when the injected fetch rejects (simulated network failure, incl. a redirect:'error' rejection)", async () => {
    const fakeFetch = (async () => {
      throw new TypeError("Failed to fetch (simulated redirect rejection)");
    }) as typeof fetch;
    await assert.doesNotReject(
      triggerMemoryUpdate(VALID_BODY, {
        disabled: false,
        internalSecret: "s3cr3t",
        internalOrigin: "http://localhost:3000",
        fetchFn: fakeFetch,
      })
    );
  });

  await test("never throws when the injected fetch resolves with a non-ok status", async () => {
    const fakeFetch = (async () => new Response("{}", { status: 500 })) as typeof fetch;
    await assert.doesNotReject(
      triggerMemoryUpdate(VALID_BODY, {
        disabled: false,
        internalSecret: "s3cr3t",
        internalOrigin: "http://localhost:3000",
        fetchFn: fakeFetch,
      })
    );
  });

  console.log("=== POST /api/internal/memory-update (real route handler; Supabase + n8n fetch faked) ===");

  const realFetch = globalThis.fetch;
  let n8nFetchCalls: Array<{ url: string }> = [];
  (globalThis as unknown as { fetch: typeof fetch }).fetch = (async (url: unknown) => {
    n8nFetchCalls.push({ url: String(url) });
    return new Response(JSON.stringify({ summary: null, facts: [] }), { status: 200 });
  }) as typeof fetch;

  try {
    await test("missing header + configured secret -> 401, zero Supabase calls, zero n8n calls", () =>
      withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, async () => {
        n8nFetchCalls = [];
        const res = await POST(makeRequest({ body: VALID_BODY }));
        assert.equal(res.status, 401);
        assert.equal(__getLastFakeClient(), null);
        assert.equal(n8nFetchCalls.length, 0);
      })
    );

    await test("empty header + configured secret -> 401", () =>
      withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, async () => {
        const res = await POST(makeRequest({ header: "", body: VALID_BODY }));
        assert.equal(res.status, 401);
      })
    );

    await test("wrong header + configured secret -> 401", () =>
      withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, async () => {
        const res = await POST(makeRequest({ header: "nope", body: VALID_BODY }));
        assert.equal(res.status, 401);
      })
    );

    await test("secret unset -> 401 even with a header present, and with an empty header", () =>
      withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: undefined }, async () => {
        assert.equal((await POST(makeRequest({ header: "anything", body: VALID_BODY }))).status, 401);
        assert.equal((await POST(makeRequest({ header: "", body: VALID_BODY }))).status, 401);
      })
    );

    await test("secret set to an empty string -> 401 even with an empty header", () =>
      withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "" }, async () => {
        const res = await POST(makeRequest({ header: "", body: VALID_BODY }));
        assert.equal(res.status, 401);
      })
    );

    await test("unauthorized request with an unparseable body still returns 401 (auth runs before body parsing)", () =>
      withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t" }, async () => {
        const res = await POST(makeRequest({ header: "wrong", rawBody: "{not valid json" }));
        assert.equal(res.status, 401);
      })
    );

    await test("correct header + valid body -> 200, Supabase and n8n both reached, counter reset", () =>
      withEnv(
        {
          INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t",
          N8N_MEMORY_UPDATE_WEBHOOK_URL: "http://n8n.test/webhook",
          // Package B: the route now also requires N8N_SHARED_SECRET before calling n8n.
          N8N_SHARED_SECRET: "n8n-test-secret",
        },
        async () => {
          n8nFetchCalls = [];
          const res = await POST(makeRequest({ header: "s3cr3t", body: VALID_BODY }));
          assert.equal(res.status, 200);

          const client = __getLastFakeClient();
          assert.ok(client, "expected Supabase to have been reached for an authorized request");
          const calls = client!.calls.user_memory ?? [];
          assert.ok(calls.some((c) => c.op === "select.maybeSingle"));
          assert.ok(calls.some((c) => c.op === "upsert"));
          assert.ok(calls.some((c) => c.op === "update"));

          assert.equal(n8nFetchCalls.length, 1);
          assert.equal(n8nFetchCalls[0].url, "http://n8n.test/webhook");
        }
      )
    );

    await test("MEMORY_UPDATE_DISABLED=true does not weaken the endpoint's own guard", () =>
      withEnv({ INTERNAL_MEMORY_UPDATE_SECRET: "s3cr3t", MEMORY_UPDATE_DISABLED: "true" }, async () => {
        const res = await POST(makeRequest({ header: "wrong", body: VALID_BODY }));
        assert.equal(res.status, 401);
      })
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
