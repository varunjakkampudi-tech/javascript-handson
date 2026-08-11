// 24 — Deep vs Shallow Copy.
// Run: node topics/24-deep-shallow-copy.js

const original = { name: "Aria", address: { city: "Hyderabad" }, tags: ["a", "b"] };

// Shallow copy — nested objects/arrays are SHARED, not duplicated
const shallow = { ...original };
shallow.address.city = "Bengaluru"; // mutates the nested object
console.log("shallow copy leaks mutation into original.address.city:", original.address.city);

// Reset for the next demo
original.address.city = "Hyderabad";

// Deep copy — structuredClone (modern, handles Dates/Maps/Sets/circular refs)
const deep = structuredClone(original);
deep.address.city = "Chennai";
console.log("deep copy does NOT affect original.address.city:", original.address.city);

// Legacy deep clone via JSON — lossy! loses functions, undefined, Dates become strings
const withExtras = { date: new Date(), fn: () => {}, missing: undefined, value: 1 };
const jsonClone = JSON.parse(JSON.stringify(withExtras));
console.log("JSON clone lost fn/undefined, kept value:", jsonClone);
console.log("JSON clone turned Date into a string:", typeof jsonClone.date === "string");

// Object.assign is also shallow, same trap as spread
const assigned = Object.assign({}, original);
assigned.tags.push("c");
console.log("Object.assign shallow copy leaks array mutation:", original.tags);
