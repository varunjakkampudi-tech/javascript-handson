// 34 — Advanced Async Patterns: retry with backoff, concurrency limiter, cancellation.
// Run: node topics/34-advanced-async-patterns.js

const { setTimeout: wait } = require("node:timers/promises");

// tries is the total attempt budget, including the initial call.
async function retry(fn, tries = 3, delay = 100) {
  if (!Number.isSafeInteger(tries) || tries < 1) {
    throw new RangeError("tries must be a positive safe integer");
  }
  for (let i = 0; i < tries; i++) {
    try { return await fn(); }
    catch (e) {
      if (i === tries - 1) throw e;
      console.log(`  attempt ${i + 1} failed, retrying in ${delay * 2 ** i}ms...`);
      await new Promise(r => setTimeout(r, delay * 2 ** i));
    }
  }
}

// At most `limit` worker calls run concurrently; results retain input order.
async function mapLimit(items, limit, worker) {
  if (!Number.isSafeInteger(limit) || limit < 1) {
    throw new RangeError("limit must be a positive safe integer");
  }
  const results = [];
  let i = 0;
  async function run() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

// The promise timer handles pre-abort, active cancellation and listener cleanup.
function cancellableWait(ms, signal) {
  return wait(ms, undefined, { signal });
}

if (require.main === module) {
  let attempts = 0;
  async function flaky() {
    attempts++;
    if (attempts < 3) throw new Error("simulated flaky failure");
    return "success on attempt " + attempts;
  }
  retry(flaky).then(r => console.log("retry result:", r));

  async function slowDouble(n) { await new Promise(r => setTimeout(r, 20)); return n * 2; }
  mapLimit([1, 2, 3, 4, 5, 6], 2, slowDouble).then(r => console.log("mapLimit (2 at a time):", r));

  const ctrl = new AbortController();
  cancellableWait(200, ctrl.signal).catch(error => {
    if (error.name !== "AbortError") throw error;
    console.log("cancellation demo:", ctrl.signal.reason.message);
  });
  setTimeout(() => ctrl.abort(new Error("cancelled")), 20);
}

module.exports = { cancellableWait, mapLimit, retry };
