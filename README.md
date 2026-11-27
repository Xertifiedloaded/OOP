# JavaScript OOP — Beginner Guide

A small, runnable project for learning Object-Oriented Programming (OOP) in JavaScript. Examples use plain JavaScript and Node.js—no framework or dependencies.

## What you'll learn

1. Objects — properties and methods
2. Classes and instances — blueprints and created objects
3. Encapsulation — protect internal state with private fields (`#`)
4. Inheritance — reuse behavior with `extends` and `super`
5. Polymorphism — the same method behaves differently for different objects
6. Abstraction — expose a simple operation while hiding helper steps
7. Static methods — methods attached to the class itself

## Folder structure

```text
oop-javascript-guide/
├── package.json
├── README.md
└── src/
    ├── 01-objects.js
    ├── 02-classes.js
    ├── 03-encapsulation.js
    ├── 04-inheritance.js
    ├── 05-polymorphism.js
    ├── 06-abstraction.js
    ├── 07-static.js
    └── mini-project/
        └── index.js
```

## Setup

Install Node.js (version 18 or newer is recommended), then open this folder in a terminal.

There are no packages to install. Run the examples using:

```bash
node src/01-objects.js
```

Or use the provided scripts:

```bash
npm run objects
npm run classes
npm run encapsulation
npm run inheritance
npm run polymorphism
npm run abstraction
npm run static
npm run mini-project
```

## Concepts explained

### 1. Object
An object groups related data (properties) and behavior (methods). `this` refers to the object whose method is being run in this example.

### 2. Class and constructor
A class is a reusable blueprint. `new Student(...)` creates an instance. The constructor initializes each instance's data.

### 3. Encapsulation
Private fields such as `#balance` can only be accessed from inside the class. Public methods validate changes and provide controlled access.

### 4. Inheritance
`extends` makes a child class inherit from a parent class. `super(...)` calls the parent's constructor so it can initialize shared properties.

### 5. Polymorphism
Different classes can implement the same method name. Calling that method on each object produces class-specific behavior.

### 6. Abstraction
A public method can give callers one simple action while private helper methods handle the details behind the scenes.

### 7. Static methods
Static methods are called on the class (`MathHelper.square(...)`), not on an instance created with `new`.

## Mini project: Employee management

The mini project demonstrates the concepts together:
- `Employee` is the parent class.
- `Developer` and `Designer` extend `Employee`.
- Each class overrides `describeRole()` to demonstrate polymorphism.
- The `salary` is private and can be updated through `raiseSalary()`.
- `Employee.printCompanyInfo()` is static and called on the class.
- `Company` stores employees and prints a simple report.

Run:

```bash
npm run mini-project
```

## Learning suggestion

Read the numbered examples in order, run each one, then change a name, number, or method and run it again. After that, open the mini-project and identify where each OOP concept appears.

## Exercises

1. Add a `Student` class with `name` and `course`, plus a `introduce()` method.
2. Add a private `#pin` field to a class and create a method that checks a supplied PIN without exposing it.
3. Create a `Manager extends Employee` class with its own `describeRole()` implementation.
4. Add a `countEmployees()` method to `Company`.
5. Try calling the static `Employee.printCompanyInfo()` from an employee instance. Why does it fail?

## Important note

This is an educational demo, not a production HR or payroll system. It does not persist data, authenticate users, or calculate tax/payroll.
# OOP
