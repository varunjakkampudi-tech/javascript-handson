const assert = require("node:assert/strict");
const test = require("node:test");
const { retry } = require("../topics/34-advanced-async-patterns");

test("retry rejects invalid attempt budgets without starting any work", async () => {
  let calls = 0;
  for (const tries of [0, -1, 1.5, Infinity, NaN, "2"]) {
    await assert.rejects(
      async () => retry(() => { calls++; }, tries),
      { name: "RangeError", message: "tries must be a positive safe integer" },
    );
  }
  assert.equal(calls, 0);
});

test("a single attempt preserves the original error", async () => {
  const failure = new Error("original failure");
  let calls = 0;
  await assert.rejects(
    () => retry(() => { calls++; throw failure; }, 1),
    error => error === failure,
  );
  assert.equal(calls, 1);
});
