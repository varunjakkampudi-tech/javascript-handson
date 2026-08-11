// 10 — Strings: methods, template literals, tagged templates, unicode.
// Run: node topics/10-strings.js

const s = "JavaScript";
console.log("slice(0,4):", s.slice(0, 4));
console.log("includes:", s.includes("Script"));
console.log("replaceAll:", s.replaceAll("a", "@"));
console.log("padStart:", s.padStart(12, "*"));

const person = "Aria";
console.log("template literal:", `Hello ${person}, len=${person.length}`);

// Tagged template — the function receives literal pieces and values separately
function highlight(strings, ...values) {
  return strings.reduce((out, str, i) =>
    out + str + (values[i] !== undefined ? `[${values[i]}]` : ""), "");
}
const score = 98;
console.log("tagged template:", highlight`Player ${person} scored ${score}`);

// Unicode gotchas
console.log('"😀".length ->', "😀".length, "(surrogate pair, not 1)");
console.log('[..."😀"].length ->', [..."😀"].length, "(correct code-point count)");
console.log('"café".normalize("NFC") ->', "café".normalize("NFC"));
