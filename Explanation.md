# Object-Oriented Programming (OOP) in JavaScript

## What is OOP?

Imagine you are building a video game. In the game, you have players, cars, animals, weapons, and characters.

Each character has things that describe them, and things they can do.

For example:

- A player has a name, age, and health.
- A player can run, jump, and attack.
- A car has a brand, color, and speed.
- A car can drive, brake, and stop.

Instead of writing everything separately, JavaScript OOP helps us organize these things neatly.

---

## 1. Objects

An **object** groups related information (properties) and actions (methods) together.

Think of an object as describing one particular thing—like one dog, one car, or one player.

---

## 2. Properties and Methods

### Properties

Properties describe an object. They store information about it.

```javascript
const dog = {
  name: "Rex",
  age: 3,
  color: "brown",
};
```

- `name` is a property.
- `"Rex"` is the value assigned to the `name` property.
- `age` is a property, and `3` is its value.
- `color` is a property, and `"brown"` is its value.

### Methods

Methods are actions an object can perform. A method is a function stored in an object.

```javascript
const dog = {
  name: "Rex",

  bark() {
    console.log("Woof! Woof!");
  },

  eat() {
    console.log("The dog is eating.");
  },
};

dog.bark();
dog.eat();
```

Here, `bark()` and `eat()` are methods the dog can perform.

---

## 3. Classes — The Blueprint

A **class is a blueprint for creating objects**.

Imagine you want to build 20 houses. You don't need to draw a new design from scratch for every house. You can create one house plan and use it to build many houses.

That house plan is like a class.

```javascript
class Dog {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }

  bark() {
    console.log(`${this.name} says Woof!`);
  }
}
```

We have created a blueprint called `Dog`, but we haven't created any dog objects yet.

### Creating objects from the class

```javascript
const dog1 = new Dog("Rex", "Brown");
const dog2 = new Dog("Max", "Black");
```

Now we have two different dogs created from the same blueprint.

```javascript
dog1.bark(); // Rex says Woof!
dog2.bark(); // Max says Woof!
```

Both dogs share the `bark()` method, but each object has its own name and color.

---

## 4. Constructor

The `constructor` is like the person who builds the house using the blueprint and fills in the information for each new house.

In JavaScript, the constructor runs automatically when you create an object using `new`.

```javascript
class Dog {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }
}

const dog1 = new Dog("Rex", "Brown");
const dog2 = new Dog("Max", "Black");
```

When we write:

```javascript
new Dog("Rex", "Brown");
```

JavaScript runs the constructor and assigns the supplied values to the new dog's properties.

- `name` receives `"Rex"`.
- `color` receives `"Brown"`.

The constructor helps us create many objects using the same blueprint instead of manually writing each object from scratch.

---

## 5. `this` keyword

`this` refers to the current object instance in the class method or constructor example.

```javascript
class Dog {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }

  introduce() {
    console.log(`My name is ${this.name} and I am ${this.color}.`);
  }
}

const dog1 = new Dog("Rex", "Brown");
const dog2 = new Dog("Max", "Black");

dog1.introduce();
dog2.introduce();
```

- When `dog1` calls `introduce()`, `this.name` refers to `"Rex"`.
- When `dog2` calls `introduce()`, `this.name` refers to `"Max"`.

In this example, think of `this` as meaning **“this particular dog.”**

---

## 6. Inheritance — Children Receiving from Parents

Imagine a parent has some features or abilities:

- A name
- The ability to eat
- The ability to walk

A child may also share some of these features.

In programming, **inheritance lets one class receive properties and methods from another class**.

The class that gives functionality is called the **parent class** (or base class).

The class that receives functionality is called the **child class** (or derived class).

### Example

```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    console.log(`${this.name} is eating`);
  }
}

class Dog extends Animal {
  bark() {
    console.log(`${this.name} is barking`);
  }
}
```

Here:

- `Animal` is the parent class.
- `Dog` is the child class.
- `extends` means `Dog` inherits from `Animal`.

### Create a dog

```javascript
const dog = new Dog("Rex");

dog.eat();  // Inherited from Animal
dog.bark(); // Defined in Dog
```

Output:

```text
Rex is eating
Rex is barking
```

The dog can eat because it inherited the `eat()` method from `Animal`.

---

## Quick recap

- **OOP:** A way of organizing code around objects.
- **Object:** A thing with properties (information) and methods (actions).
- **Property:** Information stored on an object, such as `name` or `color`.
- **Method:** An action the object can perform, such as `bark()`.
- **Class:** A blueprint used to create objects.
- **Constructor:** Initializes a new object when `new` is used.
- **`this`:** Refers to the current instance in these class examples.
- **Inheritance:** Allows a child class to reuse properties and methods from a parent class.
- **`extends`:** Establishes inheritance between classes.
