const test = require("node:test");
const assert = require("node:assert/strict");
const { Bank, BankAccount } = require("../topics/41-bank-system-classes.js");

test("accepts zero opening balance and ordinary deposits, withdrawals, and transfers", () => {
  const bank = new Bank();
  const source = bank.createAccount("1", "A", 0, "Savings");
  const target = bank.createAccount("2", "B", 10, "Current");

  assert.equal(source.deposit(10), 10);
  assert.equal(source.withdraw(10), 0);
  source.deposit(8);
  assert.equal(source.transfer(3, target), 5);
  assert.equal(target.getBalance(), 13);
  assert.equal(source.getBalance(), 5);
});

test("rejects non-finite, negative, and non-number opening balances", () => {
  for (const balance of [-1, NaN, Infinity, -Infinity, "10", null]) {
    assert.throws(() => new BankAccount("1", "A", balance, "Savings"), TypeError);
  }
});

test("rejects invalid transaction amounts without changing either account", () => {
  const source = new BankAccount("1", "A", 20, "Savings");
  const target = new BankAccount("2", "B", 5, "Current");
  for (const amount of [0, -1, NaN, Infinity, -Infinity, "2", null]) {
    assert.throws(() => source.deposit(amount), TypeError);
    assert.throws(() => source.withdraw(amount), TypeError);
    assert.throws(() => source.transfer(amount, target), TypeError);
  }
  assert.equal(source.getBalance(), 20);
  assert.equal(target.getBalance(), 5);
  assert.equal(source.transactionHistory.length, 0);
  assert.equal(target.transactionHistory.length, 0);
});

test("rejects overdrafts and non-account transfer targets without mutation", () => {
  const source = new BankAccount("1", "A", 4, "Savings");
  const target = new BankAccount("2", "B", 5, "Current");
  assert.throws(() => source.withdraw(5), /Insufficient balance/);
  assert.throws(() => source.transfer(5, target), /Insufficient balance/);
  assert.throws(() => source.transfer(1, {}), /Target must be a BankAccount/);
  assert.equal(source.getBalance(), 4);
  assert.equal(target.getBalance(), 5);
});

test("rejects transactions that would overflow a balance without partial mutation", () => {
  const source = new BankAccount("1", "A", Number.MAX_VALUE, "Savings");
  const target = new BankAccount("2", "B", Number.MAX_VALUE, "Current");
  assert.throws(() => source.deposit(Number.MAX_VALUE), RangeError);
  assert.throws(() => source.transfer(Number.MAX_VALUE, target), RangeError);
  assert.equal(source.getBalance(), Number.MAX_VALUE);
  assert.equal(target.getBalance(), Number.MAX_VALUE);
  assert.equal(source.transactionHistory.length, 0);
  assert.equal(target.transactionHistory.length, 0);
});
