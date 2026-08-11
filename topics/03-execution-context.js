// 03 — Execution Context & the Call Stack.
// Run: node topics/03-execution-context.js

function third() { console.log("3. third() — top of stack, runs first"); }
function second() { console.log("2. second() calls third()"); third(); console.log("2. second() done"); }
function first() { console.log("1. first() calls second()"); second(); console.log("1. first() done"); }

first();
// Stack grows:   [global] -> [first] -> [second] -> [third]
// Then unwinds:  third done -> second done -> first done

// Stack overflow: a function that never stops recursing exhausts the stack.
function recurse(n) {
  return recurse(n + 1); // no base case
}
try {
  recurse(0);
} catch (e) {
  console.log("Caught:", e.constructor.name, "-", e.message);
}
