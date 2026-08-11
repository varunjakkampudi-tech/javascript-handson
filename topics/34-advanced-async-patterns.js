// 34 — Advanced Async Patterns: retry with backoff, concurrency limiter, cancellation.
// Run: node topics/34-advanced-async-patterns.js

async function retry(fn, tries = 3, delay = 100) {
  for (let i = 0; i < tries; i++) {
    try { return await fn(); }
    catch (e) {
      if (i === tries - 1) throw e;
      console.log(`  attempt ${i + 1} failed, retrying in ${delay * 2 ** i}ms...`);
      await new Promise(r => setTimeout(r, delay * 2 ** i));
    }
  }
}

let attempts = 0;
async function flaky() {
  attempts++;
  if (attempts < 3) throw new Error("simulated flaky failure");
  return "success on attempt " + attempts;
}
retry(flaky).then(r => console.log("retry result:", r));

// Concurrency-limited map: run `limit` workers at a time instead of all-at-once.
async function mapLimit(items, limit, worker) {
  const results = []; let i = 0;
  async function run() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx]);
    }
  }
  await Promise.all(Array.from({ length: limit }, run));
  return results;
}
async function slowDouble(n) { await new Promise(r => setTimeout(r, 20)); return n * 2; }
mapLimit([1, 2, 3, 4, 5, 6], 2, slowDouble).then(r => console.log("mapLimit (2 at a time):", r));

// Cancellation with AbortController for a long-running task
const ctrl = new AbortController();
function cancellableWait(ms, signal) {
  return new Promise((resolve, reject) => {
    const id = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => { clearTimeout(id); reject(new Error("cancelled")); });
  });
}
cancellableWait(200, ctrl.signal).catch(e => console.log("cancellation demo:", e.message));
setTimeout(() => ctrl.abort(), 20);
