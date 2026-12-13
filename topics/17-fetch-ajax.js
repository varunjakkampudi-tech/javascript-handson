// 17 - Fetch & AJAX: timeouts via AbortController.
// Run: node topics/17-fetch-ajax.js (requires a Node version with built-in fetch)

async function fetchWithTimeout(url, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      // Stop reading an unwanted body while preserving the known HTTP status.
      controller.abort();
      throw new Error(`HTTP ${response.status}`);
    }
    // Fetch resolves when headers arrive; the deadline still covers reading the body.
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") throw new Error("Request timed out");
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  try {
    const data = await fetchWithTimeout("https://jsonplaceholder.typicode.com/todos/1", 5000);
    console.log("Fetched:", data);
  } catch (error) {
    console.log("Fetch failed (expected if offline):", error.message);
  }
  console.log("Remember: always check response.ok, fetch() does not throw on HTTP errors.");
}

if (require.main === module) {
  void main();
}

module.exports = { fetchWithTimeout };
