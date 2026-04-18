class Person {

  #age;   // private variable

  constructor(name, age){
    this.name = name;
    this.#age = age;
  }

  getAge(){
    return this.#age;
  }

}

let p1 = new Person("Hemanth", 30);

console.log(p1.name);     // Hemanth
console.log(p1.getAge()); // 30
//console.log(p1.#age);
