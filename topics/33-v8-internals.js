// 33 — V8 Internals: hidden classes, inline caching, stack vs heap.
// Run: node topics/33-v8-internals.js

// Hidden classes: objects created the SAME way share an internal "shape",
// making property access fast (monomorphic inline caches).
function Point(x, y) { this.x = x; this.y = y; }
const points = Array.from({ length: 100000 }, (_, i) => new Point(i, i));

console.time("consistent shape (fast path)");
let sum1 = 0;
for (const p of points) sum1 += p.x + p.y;
console.timeEnd("consistent shape (fast path)");

// BAD: building objects with properties in different orders/types creates
// different hidden classes -> de-optimized "megamorphic" property access.
const messyPoints = [];
for (let i = 0; i < 100000; i++) {
  const p = {};
  if (i % 2 === 0) { p.x = i; p.y = i; } else { p.y = i; p.x = i; } // different insertion order!
  messyPoints.push(p);
}
console.time("inconsistent shapes (slower path)");
let sum2 = 0;
for (const p of messyPoints) sum2 += p.x + p.y;
console.timeEnd("inconsistent shapes (slower path)");

console.log("Both sums equal (correctness unaffected, only speed):", sum1 === sum2);

// Stack vs heap: primitives/references live on the stack per call frame;
// objects/closures live on the heap and are cleaned up by the GC (see 29-garbage-collection-memory.js).
console.log("Stack: fixed-size, fast, LIFO. Heap: dynamic, larger, GC-managed.");
