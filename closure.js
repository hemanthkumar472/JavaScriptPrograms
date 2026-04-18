function f1(){
let a = 20
function f2(){
console.log(a);

}

return f2;

}

let f = f1();
f();