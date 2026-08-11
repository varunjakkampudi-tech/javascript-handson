// 06 — Closures: a function that remembers its lexical scope after the outer
// function has returned.
// Run: node topics/06-closures.js

function makeGreeter(name) {
  return function () { return `Hi, ${name}`; };
}
const greetAria = makeGreeter("Aria"); // makeGreeter already returned...
console.log(greetAria()); // ...but `name` is still alive via closure

// Private state via closure (the module pattern):
function createCounter() {
  let count = 0; // private — unreachable from outside
  return { inc: () => ++count, get: () => count };
}
const counter = createCounter();
counter.inc(); counter.inc(); counter.inc();
console.log("Counter value:", counter.get());

// The classic var-loop bug and 3 fixes (see also 04-hoisting-tdz.js):
console.log("Fix 1 — use let:");
for (let i = 0; i < 3; i++) setTimeout(() => console.log(" ", i), 0); // 0 1 2

console.log("Fix 2 — IIFE captures the current value:");
for (var j = 0; j < 3; j++) {
  (function (captured) { setTimeout(() => console.log(" ", captured), 0); })(j);
}

// Real use: memoize an expensive function using a closure over a cache.
function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  };
}
const slowSquare = (n) => { for (let k = 0; k < 1e6; k++); return n * n; };
const fastSquare = memoize(slowSquare);
console.log("memoized square(5):", fastSquare(5), fastSquare(5));
