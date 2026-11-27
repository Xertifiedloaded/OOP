// 04 — INHERITANCE
// Developer is a specialized Employee. `extends` inherits behavior,
// and `super(...)` runs the parent constructor.

class Employee {
  constructor(name) {
    this.name = name;
  }

  work() {
    console.log(`${this.name} is doing general employee work.`);
  }
}

class Developer extends Employee {
  constructor(name, language) {
    super(name); // Initialize the name through Employee
    this.language = language;
  }

  writeCode() {
    console.log(`${this.name} writes ${this.language} code.`);
  }
}

const developer = new Developer("Ibrahim", "JavaScript");
developer.work();      // Inherited from Employee
developer.writeCode(); // Developer's own method
