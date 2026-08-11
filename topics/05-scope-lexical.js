// 05 — Scope & Lexical Scope.
// Run: node topics/05-scope-lexical.js

const g = "global";
function outer() {
  const o = "outer";
  function inner() {
    const i = "inner";
    console.log("inner sees all three via the scope chain:", g, o, i);
  }
  inner();
}
outer();

// Lexical = decided by WHERE the function is written, not where it's called.
const secret = "A";
function reveal() { console.log("reveal() always sees:", secret); }
function wrapper() {
  const secret = "B"; // a different variable, different scope
  reveal(); // still logs "A" — lexical, not dynamic scoping
}
wrapper();

// Block scope: let/const are trapped inside { }, var is not.
{
  let blockScoped = "only visible in this block";
  var functionScoped = "visible in the whole function/file";
}
console.log(typeof blockScoped === "undefined" ? "blockScoped is gone" : blockScoped);
console.log("functionScoped leaked out:", functionScoped);
