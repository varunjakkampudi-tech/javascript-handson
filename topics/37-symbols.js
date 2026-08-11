// 37 — Symbols & Well-Known Symbols.
// Run: node topics/37-symbols.js

const idSymbol = Symbol("id");
const record = { [idSymbol]: 123, name: "Aria" };
console.log("Symbol keys are hidden from normal enumeration:", Object.keys(record)); // only "name"
console.log("but still readable if you have the symbol:", record[idSymbol]);
console.log("JSON.stringify skips symbol keys too:", JSON.stringify(record));

// Two symbols with the same description are always different (unique)
console.log("Symbol('x') === Symbol('x') ->", Symbol("x") === Symbol("x")); // false

// Symbol.for() uses a GLOBAL registry — same key returns the same symbol
console.log("Symbol.for('x') === Symbol.for('x') ->", Symbol.for("x") === Symbol.for("x")); // true

// Well-known symbol: Symbol.iterator makes a custom object work with for...of / spread
const range = {
  from: 1, to: 3,
  [Symbol.iterator]() {
    let current = this.from, last = this.to;
    return { next: () => ({ value: current, done: current++ > last }) };
  }
};
console.log("custom iterable via Symbol.iterator:", [...range]);

// Well-known symbol: Symbol.toPrimitive customizes object -> primitive coercion
const money = {
  amount: 42,
  [Symbol.toPrimitive](hint) {
    if (hint === "number") return this.amount;
    if (hint === "string") return `$${this.amount}`;
    return `Money(${this.amount})`;
  }
};
console.log("Number(money):", Number(money), "| String(money):", String(money), "| money + '':", `${money}`);
