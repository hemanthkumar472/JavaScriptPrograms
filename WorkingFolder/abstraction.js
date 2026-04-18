class Car {

// Step 1 & 2: Hidden internal logic
#startEngine() {
console.log("Engine started");
}

// Step 3: Public method
drive() {
this.#startEngine();
console.log("Car is moving");
}

}

// Step 4: User interacts only with exposed method
let c1 = new Car();

c1.drive(); // allowed
// c1.#startEngine(); // not allowed (private)

