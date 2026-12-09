const assert = require("node:assert/strict");
const test = require("node:test");
const { debounce, throttle } = require("../topics/23-debounce-throttle.js");

test("debounce invokes only the latest call, with its receiver and arguments", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const calls = [];
  const submit = debounce(function (...args) { calls.push([this.id, ...args]); }, 100);
  submit.call({ id: "old" }, "a", 1);
  t.mock.timers.tick(60);
  submit.call({ id: "new" }, "ab", 2);
  t.mock.timers.tick(99);
  assert.deepEqual(calls, []);
  t.mock.timers.tick(1);
  assert.deepEqual(calls, [["new", "ab", 2]]);
});

test("leading throttle preserves the receiver and suppresses even reentrant calls", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const calls = [];
  const invoke = throttle(function (value) {
    calls.push([this.id, value]);
    if (value === "first") invoke.call({ id: "nested" }, "ignored");
  }, 100);
  invoke.call({ id: "leading" }, "first");
  invoke.call({ id: "blocked" }, "second");
  t.mock.timers.tick(99);
  assert.deepEqual(calls, [["leading", "first"]]);
  t.mock.timers.tick(1);
  invoke.call({ id: "later" }, "third");
  assert.deepEqual(calls, [["leading", "first"], ["later", "third"]]);
});

test("a synchronous callback failure still consumes the accepted throttle window", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let attempts = 0;
  const invoke = throttle(() => {
    if (++attempts === 1) throw new Error("callback failed");
  }, 100);
  assert.throws(invoke, { message: "callback failed" });
  invoke();
  assert.equal(attempts, 1);
  t.mock.timers.tick(100);
  invoke();
  assert.equal(attempts, 2);
});
