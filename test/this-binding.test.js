const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const { test } = require("node:test");

test("the this lesson demonstrates receivers and detached callbacks in the actual CLI", () => {
  const lesson = path.join(__dirname, "../topics/11-this-call-apply-bind.js");
  const lines = execFileSync(process.execPath, [lesson], { encoding: "utf8", timeout: 5000 })
    .trim().split(/\r?\n/);

  assert.deepEqual(lines, [
    "user.hello() -> Aria",
    "Caught (detached receiver): TypeError",
    "call: Hi, Aria",
    "apply: Hi, Aria",
    "bind: Hi, Aria",
    "Caught (detached timer method): TypeError",
    "Timer.seconds after 2 arrow ticks: 2",
  ]);
});
