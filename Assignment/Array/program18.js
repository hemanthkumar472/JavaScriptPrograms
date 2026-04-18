let a=[1,2,3,45,6,7,89,2]
console.log(Math.max(...a));
console.log(Math.min(...a));
let max=-Infinity
let min=Infinity
for(ele of a){
    if(ele>max)
        max=ele
    if(ele<min)
        min=ele
}

console.log(max);
console.log(min);

