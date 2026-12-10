// 11 — this / call / apply / bind.
// Run: node topics/11-this-call-apply-bind.js

"use strict";

const user = { name: "Aria", hello() { return this.name; } };
console.log("user.hello() ->", user.hello()); // "Aria" — left of the dot is `user`

const detached = user.hello;
try {
  console.log(detached()); // a bare call has no receiver; strict `this` stays undefined
} catch (e) {
  console.log("Caught (detached receiver):", e.constructor.name);
}

function greet(greeting) { return `${greeting}, ${this.name}`; }
console.log("call:", greet.call(user, "Hi"));
console.log("apply:", greet.apply(user, ["Hi"]));
const boundGreet = greet.bind(user);
console.log("bind:", boundGreet("Hi"));

// Arrow functions inherit `this` lexically — fixes the classic callback bug.
class Timer {
  seconds = 0;
  tickMethod() { this.seconds++; }
  tickArrow = () => { this.seconds++; }; // captures the instance at field initialization
}
const t = new Timer();
const detachedTick = t.tickMethod;
try {
  detachedTick();
} catch (e) {
  console.log("Caught (detached timer method):", e.constructor.name);
}
const callbackTick = t.tickArrow;
callbackTick(); callbackTick();
console.log("Timer.seconds after 2 arrow ticks:", t.seconds);
