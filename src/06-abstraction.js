// 06 — ABSTRACTION
// The caller uses the simple public makeCoffee() method.
// Private helper methods hide the details.

class CoffeeMachine {
  makeCoffee() {
    this.#heatWater();
    this.#brew();
    this.#pour();
    console.log("Your coffee is ready!");
  }

  #heatWater() {
    console.log("Heating water...");
  }

  #brew() {
    console.log("Brewing coffee...");
  }

  #pour() {
    console.log("Pouring into a cup...");
  }
}

const machine = new CoffeeMachine();
machine.makeCoffee(); // Call the simple interface
