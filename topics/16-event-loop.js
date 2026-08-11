// 16 — The Event Loop: microtasks (Promises) vs macrotasks (setTimeout).
// Run: node topics/16-event-loop.js

console.log("--- classic ordering puzzle ---");
console.log("1 (sync)");
setTimeout(() => console.log("2 (macrotask - setTimeout)"), 0);
Promise.resolve().then(() => console.log("3 (microtask - promise)"));
console.log("4 (sync)");
// Expected output order: 1, 4, 3, 2
// Sync code always runs first; then ALL microtasks drain; then one macrotask.

setTimeout(() => {
  console.log("\n--- Node: process.nextTick runs before other microtasks ---");
  setTimeout(() => console.log("setTimeout (macrotask)"), 0);
  Promise.resolve().then(() => console.log("Promise.then (microtask)"));
  if (typeof process !== "undefined") {
    process.nextTick(() => console.log("process.nextTick (Node priority microtask)"));
  }
}, 10);

// Microtasks queued INSIDE a microtask still run before the next macrotask.
Promise.resolve()
  .then(() => {
    console.log("microtask A");
    Promise.resolve().then(() => console.log("  nested microtask (still before any macrotask)"));
  });
