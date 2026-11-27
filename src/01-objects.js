// 01 — OBJECTS
// An object groups related properties (data) and methods (behavior).

const person = {
  name: "Ibrahim",
  age: 24,

  introduce() {
    console.log(`Hi, I'm ${this.name}, and I'm ${this.age}.`);
  },
};

console.log("Person's name:", person.name); // Read a property
person.age = 25;                           // Update a property
person.introduce();                          // Call a method
