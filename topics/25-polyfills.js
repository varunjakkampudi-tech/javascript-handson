// 25 — Polyfills: re-implementing built-ins yourself (common interview task).
// Run: node topics/25-polyfills.js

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

function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = []; let done = 0;
    if (promises.length === 0) return resolve(results);
    promises.forEach((p, i) => {
      Promise.resolve(p).then((v) => {
        results[i] = v;
        if (++done === promises.length) resolve(results);
      }, reject);
    });
  });
}
myPromiseAll([Promise.resolve(1), Promise.resolve(2), 3]).then((r) => console.log("myPromiseAll:", r));

Array.prototype.myFilter = function (predicate) {
  const out = [];
  for (const item of this) if (predicate(item)) out.push(item);
  return out;
};
console.log("myFilter:", [1, 2, 3, 4].myFilter(n => n % 2 === 0));
