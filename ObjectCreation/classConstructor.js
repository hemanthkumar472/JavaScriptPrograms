class employee{
    constructor(name,age,salary){
        this.name=name;
        this.age=age;
        this.salary=salary;
        
    }
    anaualSal(){
        console.log(12*this.salary);   
    }
}

let emp1 = new employee("Ravi",30,60000)
let emp2 = new employee("Sachin",30,70000)

emp1.anaualSal();

