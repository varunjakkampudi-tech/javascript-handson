// 25 — Polyfills: re-implementing built-ins yourself (common interview task).
// Run: node topics/25-polyfills.js

// Educational subset: ordinary Promise with native static methods only (no subclass support).
function myPromiseAll(values) {
  return new Promise((resolve, reject) => {
    const results = [];
    let index = 0;
    let remaining = 1; // Keep the result pending until iteration finishes.

    for (const value of values) {
      const position = index++;
      remaining++;
      let alreadyCalled = false;
      Promise.resolve(value).then(result => {
        if (alreadyCalled) return;
        alreadyCalled = true;
        results[position] = result;
        if (--remaining === 0) resolve(results);
      }, reject);
    }

    if (--remaining === 0) resolve(results);
  });
}

// Educational subset for ordinary arrays: no array-like receivers or species.
function mapArray(values, callback, thisArg) {
  if (!Array.isArray(values) || typeof callback !== "function") {
    throw new TypeError("Expected an array and a callback");
  }
  const length = values.length;
  const out = new Array(length);
  for (let index = 0; index < length; index++) {
    if (index in values) out[index] = Reflect.apply(callback, thisArg, [values[index], index, values]);
  }
  return out;
}

function filterArray(values, callback, thisArg) {
  if (!Array.isArray(values) || typeof callback !== "function") {
    throw new TypeError("Expected an array and a callback");
  }
  const length = values.length;
  const out = [];
  for (let index = 0; index < length; index++) {
    if (!(index in values)) continue;
    const value = values[index];
    if (Reflect.apply(callback, thisArg, [value, index, values])) out.push(value);
  }
  return out;
}

if (require.main === module) {
  const sparse = [, 2, 3];
  console.log("map preserves the empty slot:", mapArray(sparse, n => n * 2));

  // Partial application only; native bind also supports constructor calls.
  function bindCall(fn, receiver, ...preArgs) {
    return (...args) => Reflect.apply(fn, receiver, [...preArgs, ...args]);
  }
  function greet(greeting) { return `${greeting}, ${this.name}`; }
  const bound = bindCall(greet, { name: "Aria" });
  console.log("bindCall:", bound("Hi"));

  myPromiseAll([Promise.resolve(1), Promise.resolve(2), 3]).then((r) => console.log("myPromiseAll:", r));

  console.log("filter skips the empty slot and packs matches:", filterArray(sparse, n => n % 2 === 0));
}

module.exports = { myPromiseAll, mapArray, filterArray };
