// 14 — Callbacks & Promises: from callback hell to chained promises.
// Run: node topics/14-callbacks-promises.js

function getUser(id, cb) { setTimeout(() => cb({ id, name: "Aria" }), 10); }
function getOrders(userId, cb) { setTimeout(() => cb(["order1", "order2"]), 10); }

console.log("--- callback style (nested) ---");
getUser(1, (u) => {
  getOrders(u.id, (orders) => {
    console.log("callback result:", u.name, orders);
  });
});

// Same logic with Promises — flat, one .catch for every step
function getUserP(id) { return new Promise((res) => setTimeout(() => res({ id, name: "Aria" }), 10)); }
function getOrdersP(userId) { return new Promise((res) => setTimeout(() => res(["order1", "order2"]), 10)); }

console.log("--- promise chain ---");
getUserP(1)
  .then((u) => getOrdersP(u.id).then((orders) => ({ u, orders })))
  .then(({ u, orders }) => console.log("promise result:", u.name, orders))
  .catch((err) => console.error("error:", err));

// Promise states & combinators
Promise.resolve("done").then((v) => console.log("resolved value:", v));

const p1 = new Promise((res) => setTimeout(() => res("A"), 30));
const p2 = new Promise((res) => setTimeout(() => res("B"), 10));
Promise.all([p1, p2]).then((all) => console.log("Promise.all:", all));
Promise.race([p1, p2]).then((first) => console.log("Promise.race winner:", first));
