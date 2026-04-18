function Employee(name, age, salary){
    this.name = name;
    this.age = age;
    this.salary = salary;
}
let emp1 = new Employee("Ravi", 30, 60000);
let emp2 = new Employee("Sachin", 28, 70000);

console.log(emp1.name);
console.log(emp2.salary);