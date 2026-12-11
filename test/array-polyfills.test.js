const test = require("node:test");
const assert = require("node:assert/strict");
const { mapArray, filterArray } = require("../topics/25-polyfills.js");

test("map preserves holes, passes the native callback arguments and distinguishes explicit undefined", () => {
  const values = [, undefined, 4];
  const context = { offset: 2 };
  const visits = [];
  const result = mapArray(values, function (value, index, array) {
    assert.equal(this, context);
    assert.equal(array, values);
    visits.push(index);
    return (value ?? 0) + this.offset;
  }, context);
  assert.deepEqual(visits, [1, 2]);
  assert.deepEqual(result, [, 2, 6]);
  assert.equal(0 in result, false);
});

test("filter skips absent indices and observes mutations only inside the initial length", () => {
  const values = [1, , 3, 4];
  const visits = [];
  const result = filterArray(values, (value, index, array) => {
    assert.equal(array, values);
    visits.push(index);
    if (index === 0) {
      array.push(5);
      delete array[2];
      array[3] = 8;
    }
    return value % 2 === 0;
  });
  assert.deepEqual(visits, [0, 3]);
  assert.deepEqual(result, [8]);
});

test("map and filter visit inherited indices and reject non-callable callbacks on empty arrays", () => {
  const values = [, 2];
  const prototype = Object.create(Array.prototype);
  prototype[0] = 3;
  Object.setPrototypeOf(values, prototype);
  assert.deepEqual(mapArray(values, Number), [3, 2]);
  assert.deepEqual(filterArray(values, n => n % 2), [3]);
  assert.throws(() => mapArray([], null), TypeError);
  assert.throws(() => filterArray([], null), TypeError);
});

test("the learner command shows a sparse map and dense filter side by side", () => {
  const { execFileSync } = require("node:child_process");
  const output = execFileSync(process.execPath, [require.resolve("../topics/25-polyfills.js")], {
    encoding: "utf8",
    timeout: 5_000,
  });
  assert.match(output, /map preserves the empty slot: \[ <1 empty item>, 4, 6 \]/);
  assert.match(output, /filter skips the empty slot and packs matches: \[ 2 \]/);
});
