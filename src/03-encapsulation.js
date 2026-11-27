// 03 — ENCAPSULATION
// Private fields (#) cannot be read directly from outside the class.
// Public methods provide controlled access.

class BankAccount {
  #balance = 0; // Private state

  constructor(owner) {
    this.owner = owner;
  }

  deposit(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      console.log("Deposit must be a positive number.");
      return;
    }

    this.#balance += amount;
    console.log(`Deposited ${amount}.`);
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount("Ibrahim");
account.deposit(10000);
account.deposit(-500); // Validation prevents invalid deposit
console.log(`${account.owner}'s balance: ${account.getBalance()}`);

// Uncommenting the line below causes a SyntaxError because #balance is private:
// console.log(account.#balance);
