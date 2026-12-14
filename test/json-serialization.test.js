const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const { test } = require("node:test");

const example = path.join(__dirname, "../topics/28-json-serialization.js");

test("the lesson revives the joined field, not date-looking notes or nested fields", () => {
  const output = execFileSync(process.execPath, [example], { encoding: "utf8" });
  assert.match(output, /revived joined is a real Date again: true/);
  assert.match(output, /date-looking note remains text: true/);

  const { parseUser } = require(example);
  const timestamp = "2026-01-01T00:00:00.000Z";
  const user = parseUser(JSON.stringify({
    joined: timestamp,
    note: timestamp,
    metadata: { joined: timestamp },
  }));
  assert.equal(user.joined.toISOString(), timestamp);
  assert.equal(user.note, timestamp);
  assert.equal(user.metadata.joined, timestamp);
});

test("the lesson rejects invalid or noncanonical joined values rather than normalizing them", () => {
  const { parseUser } = require(example);
  for (const joined of [undefined, null, 123, "2026-02-30T00:00:00.000Z", "2026-01-01T00:00:00+01:00"]) {
    assert.throws(() => parseUser(JSON.stringify({ joined })), /canonical ISO/);
  }
  assert.throws(() => parseUser("[]"), /object/);
});
