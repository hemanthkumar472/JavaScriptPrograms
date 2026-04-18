function emp(name,age,sal){
this.name= name;
this.age= age;
this.annaualSal=function salary(){
                console.log(sal*12);
}
}

let emp1 = new emp("Hemanth",30,50000)
let emp2 = new emp("ravi",30,60000)
let emp3 = new emp("keerthi",30,70000)
let emp4 = new emp("pradeep",30,90000)

emp1.annaualSal();
console.log(emp1);
