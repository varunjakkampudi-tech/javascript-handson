// 26 — Regular Expressions.
// Run: node topics/26-regex.js

const email = "aria@shop.com";
console.log("simple email test:", /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));

const dateMatch = "2026-07-27".match(/(\d{4})-(\d{2})-(\d{2})/);
console.log("captured groups:", dateMatch.slice(1));

// Named groups + replace
const reformatted = "2026-07-27".replace(
  /(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})/,
  "$<d>/$<m>/$<y>"
);
console.log("named-group replace:", reformatted);

// matchAll — find every match with its groups
const pairs = [..."a1b2c3".matchAll(/([a-z])(\d)/g)].map(m => m[1] + m[2]);
console.log("matchAll pairs:", pairs);

// Stateful /g regex gotcha
const g = /\d/g;
console.log("stateful lastIndex:", g.exec("1 2 3").index, "then", g.exec("1 2 3").index);
g.lastIndex = 0; // must reset manually if reusing the same regex object

// Simple validators (keep patterns simple to avoid ReDoS — see the guide)
console.log("digits only:", /^\d+$/.test("12345"));
console.log("alphanumeric username:", /^[a-zA-Z0-9_]{3,16}$/.test("aria_92"));
