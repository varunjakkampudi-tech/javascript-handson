// 27 — Error Handling: try/catch/finally, custom errors, async pitfalls.
// Run: node topics/27-error-handling.js

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function riskyParse(input) {
  try {
    return JSON.parse(input);
  } catch (err) {
    if (err instanceof SyntaxError) {
      console.log("Caught bad JSON, returning fallback");
      return null;
    }
    throw err; // re-throw anything we don't understand
  } finally {
    console.log("(finally always runs, success or failure)");
  }
}
console.log("parse valid:", riskyParse('{"ok":true}'));
console.log("parse invalid:", riskyParse("{not json"));

function assertFound(user) {
  if (!user) throw new ApiError("User not found", 404);
  return user;
}
try {
  assertFound(null);
} catch (e) {
  console.log(`Custom error caught: ${e.name} (${e.status}) - ${e.message}`);
}

// Async errors need `await` or `.catch` — a bare try/catch won't catch a
// promise rejection unless you await it:
async function demoAsyncError() {
  try {
    await Promise.reject(new Error("async failure"));
  } catch (e) {
    console.log("caught async rejection via await + try/catch:", e.message);
  }
}
demoAsyncError();

// Preserve the original cause when wrapping errors:
try {
  try { JSON.parse("bad"); } catch (inner) { throw new Error("Wrapped failure", { cause: inner }); }
} catch (e) {
  console.log("wrapped error cause:", e.cause.constructor.name);
}
