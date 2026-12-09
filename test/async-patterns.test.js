const assert = require("node:assert/strict");
const { getEventListeners } = require("node:events");
const test = require("node:test");
const { cancellableWait } = require("../topics/34-advanced-async-patterns.js");

test("an already-aborted signal rejects without retaining a listener", async () => {
  const controller = new AbortController();
  const reason = new Error("synthetic cancellation");
  controller.abort(reason);
  await assert.rejects(cancellableWait(5, controller.signal), {
    name: "AbortError"
  });
  assert.equal(getEventListeners(controller.signal, "abort").length, 0);
});

test("aborting a pending wait rejects once and releases its listener", async () => {
  const controller = new AbortController();
  const reason = new Error("synthetic cancellation after start");
  const result = assert.rejects(cancellableWait(1000, controller.signal), {
    name: "AbortError"
  });
  controller.abort(reason);
  await result;
  assert.equal(controller.signal.reason, reason);
  assert.equal(getEventListeners(controller.signal, "abort").length, 0);
});

test("repeated successful waits do not retain abort listeners or require a signal", async () => {
  const { signal } = new AbortController();
  for (let i = 0; i < 3; i++) {
    assert.equal(await cancellableWait(1, signal), undefined);
    assert.equal(getEventListeners(signal, "abort").length, 0);
  }
  assert.equal(await cancellableWait(1), undefined);
});
