const assert = require("node:assert/strict");
const { once } = require("node:events");
const { createServer } = require("node:http");
const { test } = require("node:test");
const { fetchWithTimeout } = require("../topics/17-fetch-ajax.js");

async function serve(t, handler) {
  const server = createServer(handler);
  const listening = once(server, "listening");
  server.listen(0, "127.0.0.1");
  await listening;

  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
    server.closeAllConnections();
  }));

  return `http://127.0.0.1:${server.address().port}`;
}

test("returns JSON from a successful response", async (t) => {
  const url = await serve(t, (_request, response) => {
    response.setHeader("Content-Type", "application/json");
    response.end('{"sample":1}');
  });
  assert.deepEqual(await fetchWithTimeout(url, 2000), { sample: 1 });
});

test("reports HTTP failure separately from an invalid success body", async (t) => {
  const url = await serve(t, (request, response) => {
    response.statusCode = request.url === "/failed" ? 404 : 200;
    response.end("not JSON");
  });
  await assert.rejects(fetchWithTimeout(`${url}/failed`, 2000), { message: "HTTP 404" });
  await assert.rejects(fetchWithTimeout(`${url}/invalid`, 2000), SyntaxError);
});

test("keeps the deadline active after headers arrive", async (t) => {
  const url = await serve(t, (_request, response) => {
    response.setHeader("Content-Type", "application/json");
    response.write('{"sample":');
    const finish = setTimeout(() => response.end("1}"), 2500);
    response.once("close", () => clearTimeout(finish));
  });

  const nativeFetch = globalThis.fetch;
  let receivedHeaders = false;
  t.mock.method(globalThis, "fetch", async (...args) => {
    const response = await nativeFetch(...args);
    receivedHeaders = true;
    return response;
  });

  await assert.rejects(fetchWithTimeout(url, 1000), { message: "Request timed out" });
  assert.equal(receivedHeaders, true, "the timeout must occur during the response body");
});

test("releases a rejected response without waiting for the server to finish its body", async (t) => {
  let markClosed;
  const closed = new Promise((resolve) => { markClosed = resolve; });
  const url = await serve(t, (_request, response) => {
    response.once("close", markClosed);
    response.writeHead(503, { "Content-Type": "application/json" });
    response.write('{"error":');
    // The server leaves this body open; the client must release it on rejection.
  });

  await assert.rejects(fetchWithTimeout(url, 2000), { message: "HTTP 503" });
  let guard;
  try {
    await Promise.race([closed, new Promise((_, reject) => {
      guard = setTimeout(() => reject(new Error("rejected response body remained open")), 1500);
    })]);
  } finally {
    clearTimeout(guard);
  }
});
