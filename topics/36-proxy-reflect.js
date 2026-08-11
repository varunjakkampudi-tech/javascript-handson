// 36 — Proxy & Reflect: intercepting fundamental object operations.
// Run: node topics/36-proxy-reflect.js

const userTarget = { name: "Aria" };
const user = new Proxy(userTarget, {
  get(target, key) {
    const value = Reflect.get(target, key);
    return value ?? `<no ${String(key)}>`; // default value for missing keys
  },
  set(target, key, value) {
    if (key === "age" && typeof value !== "number") {
      throw new TypeError("age must be a number"); // validation trap
    }
    console.log(`  (setting ${String(key)} = ${value})`);
    return Reflect.set(target, key, value);
  }
});
console.log("proxy get (exists):", user.name);
console.log("proxy get (missing):", user.email);
user.age = 25;
try { user.age = "old"; } catch (e) { console.log("validation blocked bad set:", e.message); }

// Negative array indices via Proxy (a common "why would I use this" example)
function negativeIndexArray(arr) {
  return new Proxy(arr, {
    get(target, prop) {
      if (typeof prop === "string" && /^-\d+$/.test(prop)) {
        return target[target.length + Number(prop)];
      }
      return Reflect.get(target, prop);
    }
  });
}
const niceArray = negativeIndexArray([10, 20, 30]);
console.log("array[-1] via Proxy:", niceArray[-1]); // 30

// Logging every property access (observability use case)
const logged = new Proxy({ x: 1, y: 2 }, {
  get(target, key) { console.log(`  accessed property: ${String(key)}`); return target[key]; }
});
console.log("sum via logged proxy:", logged.x + logged.y);
