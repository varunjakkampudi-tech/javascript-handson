// 28 — JSON & Serialization.
// Run: node topics/28-json-serialization.js

const user = { name: "Aria", roles: ["admin"], joined: new Date("2026-01-01"), secret: undefined, greet: () => {} };

const text = JSON.stringify(user);
console.log("stringify drops functions/undefined:", text);
console.log("Date became a string:", JSON.parse(text).joined, typeof JSON.parse(text).joined);

console.log("pretty print:", JSON.stringify(user, null, 2));
console.log("allow-list fields:", JSON.stringify(user, ["name"]));

// reviver — restore Dates automatically while parsing
const revived = JSON.parse(text, (key, value) =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value) ? new Date(value) : value
);
console.log("revived joined is a real Date again:", revived.joined instanceof Date);

// toJSON — a class controls its own serialization
class Money {
  constructor(cents) { this.cents = cents; }
  toJSON() { return (this.cents / 100).toFixed(2); }
}
console.log("custom toJSON:", JSON.stringify({ price: new Money(1999) }));

// structuredClone handles what JSON can't (Dates, Maps, circular refs) — see 24-deep-shallow-copy.js
console.log("Remember: JSON.parse(JSON.stringify(x)) is a LOSSY deep clone — prefer structuredClone().");
