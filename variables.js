let marks = 80;
switch(true){
case marks<=40 && marks>=0:
console.log("Fail");
break;
case(marks>=40 && marks<=60):
console.log("Second Class");
break;
case(marks>60 && marks<=70):
console.log("First Class");
break;
case(marks>70 && marks <=100):
console.log("Distinction");
break;
default:
console.log("Invalid");

}
