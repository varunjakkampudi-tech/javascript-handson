// 15 — Async / Await: sugar over promises, sequential vs parallel.
// Run: node topics/15-async-await.js

function delay(ms, value) { return new Promise((res) => setTimeout(() => res(value), ms)); }

async function loadOne() {
  const value = await delay(20, "one result");
  return value;
}

async function demoSequentialVsParallel() {
  console.log("--- sequential (slow: adds up) ---");
  const t0 = Date.now();
  const a = await delay(50, "A");
  const b = await delay(50, "B");
  console.log(`sequential: ${a}, ${b} — took ~${Date.now() - t0}ms`);

  console.log("--- parallel (fast: runs together) ---");
  const t1 = Date.now();
  const [c, d] = await Promise.all([delay(50, "C"), delay(50, "D")]);
  console.log(`parallel: ${c}, ${d} — took ~${Date.now() - t1}ms`);
}

async function demoErrorHandling() {
  async function mightFail(shouldFail) {
    if (shouldFail) throw new Error("simulated failure");
    return "ok";
  }
  try {
    console.log(await mightFail(false));
    console.log(await mightFail(true));
  } catch (e) {
    console.log("caught in async/await:", e.message);
  }
}

(async () => {
  console.log(await loadOne());
  await demoSequentialVsParallel();
  await demoErrorHandling();
})();
