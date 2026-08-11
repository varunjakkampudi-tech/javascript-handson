// 02 — How JavaScript runs: parsing, compilation (JIT), execution.
// Run: node topics/02-how-js-runs.js

// You can't observe parsing/compilation directly, but you CAN observe their effects:

// 1) Syntax errors are caught before ANY code runs (parse time), not at the
//    line where the bad syntax is — try uncommenting the next line:
// const x = ;

// 2) Function declarations are fully known before execution starts (see hoisting).
console.log(add(2, 3)); // works even though called before the declaration below
function add(a, b) { return a + b; }

// 3) JIT warms up: the first few calls to a function are interpreted, then
// the engine (V8) notices a "hot" function and compiles it to optimized
// machine code. You can't see this without --trace-opt, but you can time it:
function sum(n) {
  let total = 0;
  for (let i = 0; i < n; i++) total += i;
  return total;
}
const t0 = performance.now();
sum(1_000_000);
const t1 = performance.now();
sum(1_000_000); // usually faster the 2nd time — JIT has kicked in
const t2 = performance.now();
console.log(`First call: ${(t1 - t0).toFixed(3)}ms, second call: ${(t2 - t1).toFixed(3)}ms`);
