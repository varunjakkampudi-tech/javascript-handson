// 29 — Garbage Collection & Memory Leaks: patterns that leak, and their fixes.
// Run: node topics/29-garbage-collection-memory.js

// LEAK 1: forgotten interval keeps its closure (and everything it references) alive forever.
function startLeakyTimer() {
  const bigData = new Array(1e5).fill("leaked");
  const id = setInterval(() => { /* uses bigData */ }, 1000);
  return id; // caller must clearInterval(id) or bigData is never freed
}
const leakyId = startLeakyTimer();
clearInterval(leakyId); // <- the fix: always clean up what you start
console.log("Fixed: cleared the interval, closure + bigData now collectible.");

// LEAK 2: growing global cache with no eviction policy.
const uncappedCache = {};
function cacheResultBad(key, value) { uncappedCache[key] = value; } // never shrinks
function cacheResultGood(cache, maxSize, key, value) {
  if (cache.size >= maxSize) cache.delete(cache.keys().next().value); // evict oldest
  cache.set(key, value);
}
const boundedCache = new Map();
for (let i = 0; i < 10; i++) cacheResultGood(boundedCache, 3, `k${i}`, i);
console.log("Bounded cache never exceeds its cap, size:", boundedCache.size);

// LEAK 3: listeners never removed.
class Emitter {
  #listeners = new Set();
  on(fn) { this.#listeners.add(fn); return () => this.#listeners.delete(fn); } // returns unsubscribe
  emit(payload) { this.#listeners.forEach(fn => fn(payload)); }
}
const emitter = new Emitter();
const unsubscribe = emitter.on((msg) => console.log("event:", msg));
emitter.emit("hello");
unsubscribe(); // <- the fix: always keep + call the unsubscribe function
emitter.emit("should not print — listener was removed");

// WeakMap-based caches never leak because entries vanish when the key object does (see 21-collections.js).
console.log("Use WeakMap for object-keyed caches so GC can reclaim them automatically.");
