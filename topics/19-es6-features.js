// 19 — ES6+ Features: destructuring, spread/rest, optional chaining, nullish.
// Run: node topics/19-es6-features.js

const add = (a, b = 0) => a + b; // arrow fn + default param
console.log("add(2) with default:", add(2));

const [x, y, ...rest] = [1, 2, 3, 4]; // destructuring + rest
console.log("destructured:", x, y, "rest:", rest);

const { name, ...others } = { name: "Aria", age: 25, role: "admin" };
console.log("object destructuring:", name, "rest:", others);

const a = { x: 1 }, b = { y: 2 };
console.log("spread merge:", { ...a, ...b });

const obj = { profile: { address: null } };
console.log("optional chaining:", obj?.profile?.address?.city ?? "N/A");
console.log("optional chaining missing path:", obj?.profile?.missing?.deep ?? "default");

outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j === 1) continue outer; // labeled loop
    console.log(`labeled loop i=${i} j=${j}`);
  }
}

// Array/object destructuring in function parameters
function printUser({ name, age = 18 }) { console.log(`printUser: ${name}, age ${age}`); }
printUser({ name: "Zed" });
