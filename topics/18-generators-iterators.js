// 18 — Generators & Iterators: pausable functions, custom iterables.
// Run: node topics/18-generators-iterators.js

function* idGenerator() {
  let id = 1;
  while (true) yield id++; // pauses here every time
}
const gen = idGenerator();
console.log("gen.next().value x3:", gen.next().value, gen.next().value, gen.next().value);

// A generator that produces a finite sequence
function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
console.log("range(1,5) spread:", [...range(1, 5)]);

// Custom iterable object using Symbol.iterator + a generator method
const fibonacci = {
  limit: 8,
  *[Symbol.iterator]() {
    let [a, b] = [0, 1];
    for (let i = 0; i < this.limit; i++) {
      yield a;
      [a, b] = [b, a + b];
    }
  }
};
console.log("fibonacci (custom iterable):", [...fibonacci]);

// for...of works on anything iterable
for (const n of range(10, 12)) console.log("for...of range:", n);

// Generators can receive values back via .next(value)
function* echo() {
  const first = yield "ready?";
  console.log("received:", first);
}
const e = echo();
console.log("first yield:", e.next().value);
e.next("yes!");
