// Loaded via `node -r` before the compiled test file runs. tsc never
// rewrites non-relative import specifiers (the project's "@/*" path alias is
// type-check-only), so this patches CommonJS module resolution to make
// compiled `@/...` specifiers resolve into .test-build/src/..., and
// substitutes specific modules with in-memory test doubles so the suite
// never touches a real Supabase project or the network.
const Module = require("module");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const BUILD_SRC = path.join(ROOT, ".test-build", "src");

// Specifiers replaced entirely with a fake module, instead of the real
// compiled file at the same path.
const FAKES = {
  "@/lib/supabase/service": path.join(__dirname, "fakes", "supabase-service.cjs"),
};

const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (Object.prototype.hasOwnProperty.call(FAKES, request)) {
    return originalResolveFilename.call(this, FAKES[request], ...rest);
  }
  if (request.startsWith("@/")) {
    const mapped = path.join(BUILD_SRC, request.slice(2));
    return originalResolveFilename.call(this, mapped, ...rest);
  }
  return originalResolveFilename.call(this, request, ...rest);
};
