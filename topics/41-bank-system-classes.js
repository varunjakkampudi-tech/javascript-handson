// 41 — Applied ES6 Classes: a small bank system showing private fields (#),
// static members, class inheritance, and extending a built-in (Array).
// Run: node topics/41-bank-system-classes.js

class BankAccount {
  #balance;

  constructor(accountNumber, accountHolderName, balance, accountType) {
    if (typeof balance !== "number" || !Number.isFinite(balance) || balance < 0) {
      throw new TypeError("Opening balance must be a finite, non-negative number.");
    }
    this.accountNumber = accountNumber;
    this.accountHolderName = accountHolderName;
    this.accountType = accountType;
    this.#balance = balance;
    this.transactionHistory = new TransactionHistory();
  }

  getBalance() {
    return this.#balance;
  }

  deposit(amount) {
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
      throw new TypeError("Deposit amount must be a finite number greater than zero.");
    }
    if (!Number.isFinite(this.#balance + amount)) throw new RangeError("Account balance must remain finite.");
    this.#balance += amount;
    this.transactionHistory.addTransaction(`Deposited ${amount}. New balance: ${this.#balance}`);
    return this.#balance;
  }

  withdraw(amount) {
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
      throw new TypeError("Withdrawal amount must be a finite number greater than zero.");
    }
    if (amount > this.#balance) throw new Error("Insufficient balance.");
    this.#balance -= amount;
    this.transactionHistory.addTransaction(`Withdrew ${amount}. New balance: ${this.#balance}`);
    return this.#balance;
  }

  transfer(amount, targetAccount) {
    if (!(targetAccount instanceof BankAccount)) throw new Error("Target must be a BankAccount instance.");
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
      throw new TypeError("Transfer amount must be a finite number greater than zero.");
    }
    if (amount > this.#balance) throw new Error("Insufficient balance.");
    if (!Number.isFinite(targetAccount.#balance + amount)) {
      throw new RangeError("Target account balance must remain finite.");
    }
    this.#balance -= amount;
    targetAccount.#balance += amount; // private fields are accessible across instances of the same class
    this.transactionHistory.addTransaction(`Transferred ${amount} to ${targetAccount.accountHolderName}. New balance: ${this.#balance}`);
    targetAccount.transactionHistory.addTransaction(`Received ${amount} from ${this.accountHolderName}. New balance: ${targetAccount.#balance}`);
    return this.#balance;
  }
}

class SavingsAccount extends BankAccount {
  constructor(accountNumber, accountHolderName, balance) {
    super(accountNumber, accountHolderName, balance, "Savings");
  }
}

class CurrentAccount extends BankAccount {
  constructor(accountNumber, accountHolderName, balance) {
    super(accountNumber, accountHolderName, balance, "Current");
  }
}

class TransactionHistory extends Array {
  addTransaction(transaction) {
    if (typeof transaction !== "string") throw new Error("Transaction must be a string.");
    this.push(transaction);
  }
}

class Bank {
  static bankName = "Node Trust Bank";
  #accounts = [];

  createAccount(accountNumber, accountHolderName, balance, accountType) {
    if (accountType === "Savings") {
      const account = new SavingsAccount(accountNumber, accountHolderName, balance);
      this.#accounts.push(account);
      return account;
    }
    if (accountType === "Current") {
      const account = new CurrentAccount(accountNumber, accountHolderName, balance);
      this.#accounts.push(account);
      return account;
    }
    throw new Error("Invalid account type. Choose 'Savings' or 'Current'.");
  }

  closeAccount(account) {
    if (!(account instanceof BankAccount)) throw new Error("Invalid account instance.");
    this.#accounts = this.#accounts.filter((acc) => acc !== account);
  }

  findAccount(accountNumber) {
    const account = this.#accounts.find((acc) => acc.accountNumber === accountNumber);
    if (!account) throw new Error(`Account with number ${accountNumber} not found.`);
    return account;
  }
}

if (require.main === module) {
  const bank = new Bank();
  console.log("bank name (static):", Bank.bankName);

  const savings = bank.createAccount("123456", "Varun", 1000, "Savings");
  const current = bank.createAccount("654321", "Meera", 500, "Current");

  savings.deposit(500);
  savings.withdraw(200);
  savings.transfer(300, current);

  console.log("savings balance:", savings.getBalance());
  console.log("current balance:", current.getBalance());
  console.log("savings history:", [...savings.transactionHistory]);

  console.log("findAccount('123456'):", bank.findAccount("123456").accountHolderName);

  try {
    bank.createAccount("999999", "Ghost", 100, "Crypto");
  } catch (error) {
    console.log("validation caught:", error.message);
  }
}

module.exports = { Bank, BankAccount, CurrentAccount, SavingsAccount, TransactionHistory };
