let employee = {
    greet: function(name){
        console.log("Hello " + name);
    }
};

let emp1 = Object.create(employee);

emp1.name = "Ravi";
emp1.age = 30;

console.log(emp1.name);

emp1.greet(emp1.name);