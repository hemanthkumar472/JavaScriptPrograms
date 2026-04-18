/*function Person(){
   this.greet =()=> {console.log(`hello ${this.name}`)};
}
let obj1 = new Person();
obj1.name = 'hemanth'
obj1.greet();
*/

let obj2 = { greet:function(){console.log(`Good Morning ${this.name}`)}}

let obj3 = Object.create(obj2);
obj3.name='Ravi'
obj3.greet()
console.log(obj3.__proto__)


let obj4 ={name : 'Hemanth',
    dept: "E&C"
}

class C1{
    XYZ(name, dept){
        this.name= name ;
        this.dept = dept;
    }
    m1(){
        console.log(`Good morning ${this.name}`);  
    }
}

let obj5 = new C1("hemanth",'E&C');
obj5.m1();
