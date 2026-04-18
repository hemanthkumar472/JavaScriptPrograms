class Animal {
  speak() {
    console.log("Animal makes a sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Dog barks");
  }
}

class Cat extends Animal {
   speak() {
    console.log("Cat meows");
  }
}

let a1 = new Dog();
let a2 = new Cat();

a1.speak();
a2.speak();
