// MINI PROJECT — EMPLOYEE MANAGEMENT DEMO
// Concepts combined: classes, private data (encapsulation), inheritance,
// method overriding (polymorphism), static method, and composition.

class Employee {
  #salary;

  constructor(name, salary) {
    this.name = name;
    this.#salary = salary;
  }

  getSalary() {
    return this.#salary;
  }

  raiseSalary(amount) {
    if (amount <= 0) {
      console.log("Raise must be greater than zero.");
      return;
    }
    this.#salary += amount;
    console.log(`${this.name}'s salary was updated.`);
  }

  describeRole() {
    return `${this.name} is a member of the team.`;
  }

  static printCompanyInfo() {
    console.log("Company: Bright Labs — learning demo");
  }
}

class Developer extends Employee {
  constructor(name, salary, language) {
    super(name, salary);
    this.language = language;
  }

  describeRole() {
    return `${this.name} is a developer using ${this.language}.`;
  }
}

class Designer extends Employee {
  constructor(name, salary, tool) {
    super(name, salary);
    this.tool = tool;
  }

  describeRole() {
    return `${this.name} is a designer using ${this.tool}.`;
  }
}

class Company {
  constructor(name) {
    this.name = name;
    this.employees = [];
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  printReport() {
    console.log(`\n=== ${this.name} Employee Report ===`);
    this.employees.forEach((employee, index) => {
      console.log(`${index + 1}. ${employee.describeRole()}`);
      console.log(`   Salary: ₦${employee.getSalary().toLocaleString("en-NG")}`);
    });
    console.log(`Total employees: ${this.employees.length}`);
  }
}

const company = new Company("Bright Labs");
company.addEmployee(new Developer("Ibrahim", 450000, "JavaScript"));
company.addEmployee(new Designer("Tayo", 350000, "Figma"));
company.addEmployee(new Developer("Rex", 500000, "TypeScript"));

Employee.printCompanyInfo(); // Static method called on the class

// Encapsulation: salary changed through a method, not direct field access.
company.employees[0].raiseSalary(50000);

company.printReport();
