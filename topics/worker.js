// 32 — Web Worker: runs on a background thread, has no DOM access.
// Loaded by browser.html via `new Worker("worker.js")`.

function fib(n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }

onmessage = (e) => {
  const { n } = e.data;
  const result = fib(n); // heavy CPU work — doesn't block the main thread/UI
  postMessage(result);
};
