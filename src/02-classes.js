// 02 — CLASSES, CONSTRUCTORS, INSTANCES
// A class is a blueprint. The constructor runs when we use `new`.

class Student {
  constructor(name, course) {
    this.name = name;     // Store this instance's name
    this.course = course; // Store this instance's course
  }

  introduce() {
    console.log(`${this.name} studies ${this.course}.`);
  }
}

const student1 = new Student("Ibrahim", "JavaScript");
const student2 = new Student("Tayo", "Frontend Development");

student1.introduce();
student2.introduce();

console.log("Is student1 a Student?", student1 instanceof Student);
