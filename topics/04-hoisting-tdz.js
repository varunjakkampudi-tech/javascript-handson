// 04 — Hoisting & the Temporal Dead Zone (TDZ).
// Run: node topics/04-hoisting-tdz.js

console.log("var a before declaration:", a); // undefined (hoisted + initialized)
var a = 1;

try {
  console.log(b); // ReferenceError — TDZ
  let b = 2;
} catch (e) {
  console.log("Caught:", e.constructor.name, "-", e.message);
}

sayHi(); // works — function declarations are fully hoisted
function sayHi() { console.log("sayHi() works even called above its definition"); }

try {
  sayBye(); // TypeError — sayBye is `undefined` until the assignment line runs
  var sayBye = function () {};
} catch (e) {
  console.log("Caught:", e.constructor.name, "-", e.message);
}

// Classic var-in-loop-with-async bug, and the fix:
console.log("var in loop (buggy):");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("  var i ->", i), 0); // logs 3,3,3
}
console.log("let in loop (fixed):");
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("  let j ->", j), 0); // logs 0,1,2
}
