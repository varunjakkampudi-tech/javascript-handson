// 11 — this / call / apply / bind.
// Run: node topics/11-this-call-apply-bind.js

const user = { name: "Aria", hello() { return this.name; } };
console.log("user.hello() ->", user.hello()); // "Aria" — left of the dot is `user`

const detached = user.hello;
try {
  console.log(detached()); // `this` is lost — undefined in strict mode modules
} catch (e) {
  console.log("Caught (this is undefined):", e.constructor.name);
}

function greet(greeting) { return `${greeting}, ${this.name}`; }
console.log("call:", greet.call(user, "Hi"));
console.log("apply:", greet.apply(user, ["Hi"]));
const boundGreet = greet.bind(user);
console.log("bind:", boundGreet("Hi"));

// Arrow functions inherit `this` lexically — fixes the classic callback bug.
class Timer {
  seconds = 0;
  startBroken() {
    // `this` inside a normal function here would NOT be the Timer instance
    return function () { return this === undefined || this.seconds === undefined; };
  }
  tickArrow = () => { this.seconds++; }; // arrow: `this` is always the instance
}
const t = new Timer();
t.tickArrow(); t.tickArrow();
console.log("Timer.seconds after 2 arrow ticks:", t.seconds);
