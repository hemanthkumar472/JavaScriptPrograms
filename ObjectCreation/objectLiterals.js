let obj ={
name:"Ram",
age:"30",
greet:function(){
    console.log(`Hello everyone i'm ${this.name}`)},

obj1:{name: "prashant",
    age :35}
    
}


console.log(obj.obj1.name);
obj.greet();

obj.greet =function(){
    console.log(`Hello everyone i'm ${this.name} and my age is ${this.age}`);
    
}

obj.greet()
delete obj.greet
console.log(obj)