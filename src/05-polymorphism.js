// 05 — POLYMORPHISM
// The same method name (describeRole) has different implementations.

class Employee {
  constructor(name) {
    this.name = name;
  }

  describeRole() {
    console.log(`${this.name} has a general role.`);
  }
}

class Developer extends Employee {
  describeRole() {
    console.log(`${this.name} builds and maintains software.`);
  }
}

class Designer extends Employee {
  describeRole() {
    console.log(`${this.name} designs user experiences.`);
  }
}

const team = [
  new Developer("Ibrahim"),
  new Designer("Tayo"),
  new Employee("Rex"),
];

team.forEach((member) => member.describeRole());
