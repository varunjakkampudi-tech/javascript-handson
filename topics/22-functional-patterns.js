// 22 — Functional Patterns: currying, composition, memoization.
// Run: node topics/22-functional-patterns.js

// Currying: f(a,b,c) -> f(a)(b)(c)
const addCurried = a => b => c => a + b + c;
console.log("curried add:", addCurried(1)(2)(3));

// Partial application via bind
function multiply(a, b) { return a * b; }
const double = multiply.bind(null, 2);
console.log("partial application (double):", double(5));

// Composition: combine small functions into a pipeline
const compose = (...fns) => x => fns.reduceRight((v, f) => f(v), x);
const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);
const trim = s => s.trim();
const toLower = s => s.toLowerCase();
const exclaim = s => s + "!";
console.log("pipe (left-to-right):", pipe(trim, toLower, exclaim)("  HELLO  "));
console.log("compose (right-to-left):", compose(exclaim, toLower, trim)("  HELLO  "));

// Memoization
function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) {
      console.log(`  (computing for ${key})`);
      cache.set(key, fn(...args));
    }
    return cache.get(key);
  };
}
const slowDouble = memoize(n => n * 2);
console.log("memoized:", slowDouble(4)); // computes
console.log("memoized:", slowDouble(4)); // cached, no recompute log

// Pure function example (no side effects, same input -> same output always)
const pureAdd = (a, b) => a + b;
console.log("pure function, deterministic:", pureAdd(2, 3) === pureAdd(2, 3));
