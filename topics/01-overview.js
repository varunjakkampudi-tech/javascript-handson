// 01 — Overview: where JavaScript runs and what it can do.
// Run: node topics/01-overview.js

console.log("Running in:", typeof window === "undefined" ? "Node.js" : "Browser");

// JS is single-threaded but non-blocking via the event loop (see 16-event-loop.js).
console.log("start");
setTimeout(() => console.log("scheduled work (runs later)"), 0);
console.log("end");
// Expected order: start, end, scheduled work — because setTimeout callbacks
// only run once the current synchronous code has finished.

// The same language runs in very different environments with different globals:
console.log("Has `window` (browser only)?", typeof window !== "undefined");
console.log("Has `process` (Node only)?", typeof process !== "undefined");
