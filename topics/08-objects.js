// 08 — Objects: shorthand, computed keys, merging, iteration, descriptors.
// Run: node topics/08-objects.js

const name = "Aria", age = 25;
const user = { name, age }; // shorthand property names

const field = "role";
const withComputed = { [field]: "admin" }; // computed key
console.log("computed key result:", withComputed);

const defaults = { theme: "light", retries: 3 };
const overrides = { theme: "dark" };
console.log("merged (spread):", { ...defaults, ...overrides });

// Iterate own enumerable properties only (safer than for...in)
for (const [key, value] of Object.entries(user)) {
  console.log(`entries: ${key} = ${value}`);
}

// Build a new object from entries
const doubled = Object.fromEntries(
  Object.entries({ a: 1, b: 2 }).map(([k, v]) => [k, v * 2])
);
console.log("doubled via fromEntries:", doubled);

// Property descriptors: control writable/enumerable/configurable
const account = {};
Object.defineProperty(account, "id", { value: 1, writable: false, enumerable: false });
account.id = 999; // silently ignored (not writable)
console.log("id after failed write:", account.id, "| shows in keys?", Object.keys(account));

// Getters/setters
const temperature = {
  _celsius: 0,
  get fahrenheit() { return this._celsius * 9 / 5 + 32; },
  set fahrenheit(f) { this._celsius = (f - 32) * 5 / 9; }
};
temperature.fahrenheit = 98.6;
console.log("celsius after setting fahrenheit:", temperature._celsius.toFixed(1));
