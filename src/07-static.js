// 07 — STATIC METHODS
// Static methods belong to the class, not to instances.

class MathHelper {
  static square(number) {
    return number * number;
  }

  static add(a, b) {
    return a + b;
  }
}

console.log(MathHelper.square(5)); // Call using the class
console.log(MathHelper.add(4, 6));

// Static methods are not available on ordinary instances:
// const helper = new MathHelper();
// helper.square(5); // TypeError
