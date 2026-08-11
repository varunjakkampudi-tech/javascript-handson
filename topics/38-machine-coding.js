// 38 — Machine Coding Problems: classic from-scratch implementations.
// Run: node topics/38-machine-coding.js

// 1) Flatten a nested array without Array.flat
function flatten(arr) {
  return arr.reduce((acc, v) => acc.concat(Array.isArray(v) ? flatten(v) : v), []);
}
console.log("flatten:", flatten([1, [2, [3, [4]]]]));

// 2) Deep equality check
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  const keysA = Object.keys(a), keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => deepEqual(a[key], b[key]));
}
console.log("deepEqual same shape:", deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }));
console.log("deepEqual different:", deepEqual({ a: 1 }, { a: 2 }));

// 3) Deep clone with circular reference support
function deepClone(obj, seen = new WeakMap()) {
  if (obj === null || typeof obj !== "object") return obj;
  if (seen.has(obj)) return seen.get(obj);
  const copy = Array.isArray(obj) ? [] : {};
  seen.set(obj, copy);
  for (const key in obj) copy[key] = deepClone(obj[key], seen);
  return copy;
}
const circular = { name: "node" }; circular.self = circular;
const clonedCircular = deepClone(circular);
console.log("deepClone handles circular refs:", clonedCircular.self === clonedCircular);

// 4) LRU cache (interview favorite)
class LRUCache {
  constructor(capacity) { this.capacity = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key); this.map.set(key, value); // move to "most recent"
    return value;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity) this.map.delete(this.map.keys().next().value); // evict oldest
    this.map.set(key, value);
  }
}
const lru = new LRUCache(2);
lru.put("a", 1); lru.put("b", 2); lru.get("a"); lru.put("c", 3); // evicts "b" (least recently used)
console.log("LRU after eviction — b:", lru.get("b"), "a:", lru.get("a"), "c:", lru.get("c"));

// 5) Group-by
function groupBy(arr, keyFn) {
  return arr.reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {});
}
console.log("groupBy parity:", groupBy([1, 2, 3, 4, 5], n => n % 2 === 0 ? "even" : "odd"));
