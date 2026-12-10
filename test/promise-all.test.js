const test = require("node:test");
const assert = require("node:assert/strict");
const { myPromiseAll } = require("../topics/25-polyfills.js");

test("accepts an iterable and preserves iteration order when completion order differs", async () => {
  let release;
  const first = new Promise(resolve => { release = resolve; });
  const result = myPromiseAll(new Set([first, Promise.resolve(2)]));
  release(1);
  assert.deepEqual(await result, [1, 2]);
});

test("settles sparse arrays with explicit undefined instead of hanging", { timeout: 500 }, async () => {
  assert.deepEqual(await myPromiseAll([, 2]), [undefined, 2]);
});

test("handles empty inputs, thenables and rejection identity", async () => {
  assert.deepEqual(await myPromiseAll([]), []);
  assert.deepEqual(await myPromiseAll([{ then: resolve => resolve(1) }, 2]), [1, 2]);
  const reason = new Error("expected");
  await assert.rejects(myPromiseAll([Promise.reject(reason)]), error => error === reason);
  await assert.rejects(myPromiseAll({ length: 0 }), TypeError);
  const broken = { *[Symbol.iterator]() { yield 1; throw reason; } };
  await assert.rejects(myPromiseAll(broken), error => error === reason);
});

test("importing the lesson does not install prototype helpers", () => {
  assert.equal(Object.hasOwn(Array.prototype, "myMap"), false);
  assert.equal(Object.hasOwn(Array.prototype, "myFilter"), false);
  assert.equal(Object.hasOwn(Function.prototype, "myBind"), false);
});

test("matches native Promise.all when an input's own then fulfills twice", async () => {
  const input = Promise.resolve("unused");
  input.then = fulfill => {
    fulfill("first");
    fulfill("duplicate");
  };
  const inputs = [input, Promise.resolve("tail")];
  assert.deepEqual(await myPromiseAll(inputs), await Promise.all(inputs));
});
