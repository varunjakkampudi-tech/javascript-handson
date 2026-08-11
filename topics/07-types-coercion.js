// 07 — Types & Coercion: primitives vs objects, truthy/falsy, == vs ===.
// Run: node topics/07-types-coercion.js

// Value vs reference
let a = 1; let b = a; b = 99;
console.log("primitive copy: a =", a, "(unaffected by b)");

const o1 = { n: 1 }; const o2 = o1; o2.n = 99;
console.log("object reference: o1.n =", o1.n, "(changed via o2!)");

// Coercion gotchas
console.log('1 == "1"  ->', 1 == "1");   // true
console.log('1 === "1" ->', 1 === "1");  // false
console.log("null == undefined ->", null == undefined); // true
console.log("NaN === NaN ->", NaN === NaN); // false — always use Number.isNaN
console.log("[] + [] ->", JSON.stringify([] + [])); // ""
console.log("[] + {} ->", [] + {}); // "[object Object]"

// The complete falsy list — everything else is truthy.
const falsy = [false, 0, -0, 0n, "", null, undefined, NaN];
console.log("Falsy values:", falsy.map(String));
console.log("Empty array is truthy?", !![]);
console.log("Empty object is truthy?", !!{});

// ?? vs || — the 0/"" trap
const settings = { retries: 0 };
console.log("|| trap:", settings.retries || 5);   // 5 — WRONG, 0 was valid!
console.log("?? fix: ", settings.retries ?? 5);    // 0 — correct
