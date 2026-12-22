// In-memory fake for @/lib/supabase/service, substituted in at require-time
// by tests/register.cjs. Used only by the Package A test suite — never
// touches a real Supabase project. Always "succeeds" (no row found on
// select, no error on write) since this suite tests the auth guard, not
// Supabase error handling; it records every call so tests can assert
// whether the route reached Supabase at all.
function makeQueryBuilder(calls, table) {
  const tableCalls = (calls[table] ??= []);
  return {
    select(_cols) {
      return {
        eq(_col, _val) {
          return {
            async maybeSingle() {
              tableCalls.push({ op: "select.maybeSingle" });
              return { data: null, error: null };
            },
          };
        },
      };
    },
    upsert(row, _opts) {
      tableCalls.push({ op: "upsert", row });
      return Promise.resolve({ error: null });
    },
    update(patch) {
      return {
        async eq(_col, _val) {
          tableCalls.push({ op: "update", patch });
          return { error: null };
        },
      };
    },
  };
}

let lastClient = null;

module.exports = {
  createServiceClient() {
    const calls = {};
    lastClient = {
      calls,
      from(table) {
        return makeQueryBuilder(calls, table);
      },
    };
    return lastClient;
  },
  // Test-only helper — not part of the real module's API.
  __getLastFakeClient() {
    return lastClient;
  },
};
