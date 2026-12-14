// 28 — JSON & Serialization.
// Run: node topics/28-json-serialization.js

function parseUser(text) {
  const user = JSON.parse(text);
  if (user === null || typeof user !== "object" || Array.isArray(user)) {
    throw new TypeError("Expected a user object");
  }

  // A generic reviver walks nested values too. Decode the named top-level
  // field here instead: another field can legitimately contain timestamp text.
  // This example's wire contract is Date#toISOString() for joined only.
  // A round trip rejects invalid dates and values Date would silently normalize.
  const stamp = user.joined;
  if (typeof stamp !== "string") {
    throw new TypeError("Expected joined to be a canonical ISO timestamp");
  }
  const joined = new Date(stamp);
  if (!Number.isFinite(joined.getTime()) || joined.toISOString() !== stamp) {
    throw new TypeError("Expected joined to be a canonical ISO timestamp");
  }
  return { ...user, joined };
}

function runExample() {
  const user = {
    name: "Aria",
    roles: ["admin"],
    joined: new Date("2026-01-01"),
    note: "2026-01-01T00:00:00.000Z",
    secret: undefined,
    greet: () => {},
  };

  const text = JSON.stringify(user);
  const wire = JSON.parse(text);
  console.log("stringify drops functions/undefined:", text);
  console.log("Date became a string:", wire.joined, typeof wire.joined);
  console.log("pretty print:", JSON.stringify(user, null, 2));
  console.log("allow-list fields:", JSON.stringify(user, ["name"]));

  const revived = parseUser(text);
  console.log("revived joined is a real Date again:", revived.joined instanceof Date);
  console.log("date-looking note remains text:", revived.note === user.note);

  // toJSON — a class controls its own serialization
  class Money {
    constructor(cents) { this.cents = cents; }
    toJSON() { return (this.cents / 100).toFixed(2); }
  }
  console.log("custom toJSON:", JSON.stringify({ price: new Money(1999) }));

  // structuredClone supports Dates, Maps and cycles, but not functions.
  console.log("JSON round-tripping is not a general-purpose deep clone; check structuredClone support for your values.");
}

if (require.main === module) runExample();
module.exports = { parseUser };
