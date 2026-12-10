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

if (require.main === module) {
  Array.prototype.myMap = function (cb) {
    const out = [];
    for (let i = 0; i < this.length; i++) out.push(cb(this[i], i, this));
    return out;
  };
  console.log("myMap:", [1, 2, 3].myMap(n => n * 2));

  Function.prototype.myBind = function (ctx, ...preArgs) {
    const fn = this;
    return (...args) => fn.apply(ctx, [...preArgs, ...args]);
  };
  function greet(greeting) { return `${greeting}, ${this.name}`; }
  const bound = greet.myBind({ name: "Aria" });
  console.log("myBind:", bound("Hi"));

  myPromiseAll([Promise.resolve(1), Promise.resolve(2), 3]).then((r) => console.log("myPromiseAll:", r));

  Array.prototype.myFilter = function (predicate) {
    const out = [];
    for (const item of this) if (predicate(item)) out.push(item);
    return out;
  };
  console.log("myFilter:", [1, 2, 3, 4].myFilter(n => n % 2 === 0));
}

module.exports = { myPromiseAll };
