// 17 — Fetch & AJAX: timeouts via AbortController.
// Run: node --experimental-fetch topics/17-fetch-ajax.js  (Node 18+ has fetch built in)

async function fetchWithTimeout(url, ms) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(id);
    if (!res.ok) throw new Error(`HTTP ${res.status}`); // fetch only rejects on network failure!
    return await res.json();
  } catch (e) {
    clearTimeout(id);
    if (e.name === "AbortError") throw new Error("Request timed out");
    throw e;
  }
}

(async () => {
  try {
    const data = await fetchWithTimeout("https://jsonplaceholder.typicode.com/todos/1", 5000);
    console.log("Fetched:", data);
  } catch (e) {
    console.log("Fetch failed (expected if offline):", e.message);
  }
})();

// Key lesson (no network needed): fetch() only rejects on network errors.
// A 404/500 still RESOLVES — you must check `res.ok` yourself.
console.log("Remember: always check `res.ok`, fetch() does not throw on HTTP errors.");
