// 20 — Modules: ES Modules (import/export). Note the .mjs extension.
// Run: node topics/20-modules.mjs

import greet, { pi, circleArea } from "./20-modules-lib.mjs";

console.log(greet("Aria"));       // default export
console.log("pi:", pi);           // named export
console.log("circleArea(3):", circleArea(3).toFixed(2));

// Dynamic import — loads the module lazily, returns a promise
const lib = await import("./20-modules-lib.mjs");
console.log("dynamic import default:", lib.default("Zed"));

// Note: CommonJS equivalent (Node's older default) looks like:
//   module.exports = { pi, circleArea };
//   const { pi, circleArea } = require("./lib");
// CommonJS is synchronous and dynamic; ESM is static (tree-shakeable) and async-loaded.
