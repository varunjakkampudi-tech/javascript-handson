const assert = require("node:assert/strict");
const { getEventListeners } = require("node:events");
const test = require("node:test");
const { cancellableWait, mapLimit } = require("../topics/34-advanced-async-patterns.js");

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

test("invalid concurrency cannot silently skip work or launch workers", async () => {
  let starts = 0;
  for (const limit of [0, -1, 1.5, NaN, Infinity, "2", Number.MAX_SAFE_INTEGER + 1]) {
    await assert.rejects(mapLimit([1], limit, () => { starts++; }), {
      name: "RangeError",
      message: "limit must be a positive safe integer"
    });
  }
  assert.equal(starts, 0);
});

test("worker slots are bounded and completion order does not affect result order", async () => {
  const jobs = [Promise.withResolvers(), Promise.withResolvers(), Promise.withResolvers()];
  const thirdStarted = Promise.withResolvers();
  const starts = [];
  const results = mapLimit([0, 1, 2], 2, index => {
    starts.push(index);
    if (index === 2) thirdStarted.resolve();
    return jobs[index].promise;
  });
  assert.deepEqual(starts, [0, 1]);
  jobs[1].resolve("second");
  await thirdStarted.promise;
  assert.deepEqual(starts, [0, 1, 2]);
  jobs[2].resolve("third");
  jobs[0].resolve("first");
  assert.deepEqual(await results, ["first", "second", "third"]);
});

test("a valid limit above input size does not allocate spare slots", async () => {
  const starts = [];
  const worker = value => {
    starts.push(value);
    return value * 2;
  };
  assert.deepEqual(await mapLimit([], Number.MAX_SAFE_INTEGER, worker), []);
  assert.deepEqual(await mapLimit([3], Number.MAX_SAFE_INTEGER, worker), [6]);
  assert.deepEqual(starts, [3]);
});
