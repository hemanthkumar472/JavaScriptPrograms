function add(sub,result,a,b){
let c= a+b;
sub(result,a,b,c)
}
function sub(result,a,b,c){
let d = b-a;
result(c,d)
}
function result(a,b){
console.log(a);
console.log(b);
}
add(sub,result,20,30) 