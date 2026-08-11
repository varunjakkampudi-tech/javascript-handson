// 21 — Map / Set / WeakMap / WeakSet.
// Run: node topics/21-collections.js

const m = new Map();
m.set("a", 1).set("b", 2).set(42, "numeric key too");
console.log("Map get:", m.get("a"), "| size:", m.size);
console.log("Map keys support ANY type, unlike plain objects (string/symbol only)");

const s = new Set([1, 1, 2, 2, 3]);
console.log("Set dedupes:", [...s]);
console.log("Dedupe an array idiom:", [...new Set([5, 5, 6, 7, 7])]);

// WeakMap — keys must be objects, entries are garbage-collected automatically
// when there are no other references to the key, preventing memory leaks.
const wm = new WeakMap();
let obj = { id: 1 };
wm.set(obj, "metadata for obj");
console.log("WeakMap read:", wm.get(obj));
obj = null; // now the entry becomes eligible for garbage collection

// Practical use: private-ish data tied to object lifetime
const privateData = new WeakMap();
class Account {
  constructor(balance) { privateData.set(this, { balance }); }
  getBalance() { return privateData.get(this).balance; }
}
const acc = new Account(100);
console.log("Account balance via WeakMap-backed private state:", acc.getBalance());
