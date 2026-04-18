let obj1 = {
    name:'Hemanth',
    
    greet:function(age){
        console.log(`Hello ${this.name},your age is ${age}`); 
    }
};
let obj2 ={
    name: 'Ravi'};
let obj3 ={
    name:'Bhagya'};

obj1.greet(36);         ////you can also borrow the function from global scope

obj1.greet.call(obj2,30)
obj1.greet.call(obj3,32)



obj1.greet.apply(obj2,[30])
obj1.greet.apply(obj3,[32])

 let object2=  obj1.greet.bind(obj2,30)
 let object3= obj1.greet.bind(obj3,32)



//obj2.greet();



object2();
object3();


console.log(obj1);
console.log(obj2);
console.log(obj3);
console.log(object2);

