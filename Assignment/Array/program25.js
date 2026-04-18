let a=[1,2,3,2,3,4,5,6,7,1,2,3]
let m = new Map()
for(ele of a){
m.set(ele,(m.get(ele)||0)+1)
}

for(ele of m){
    console.log(ele);
    
}
console.log(m);

let b= a.filter(ele=>m.get(ele)===1)
console.log(`Unique Elements:${b}`);

for([key, value] of m){
    if(value!=1)
        console.log(`Duplicate :${key}==>${value}`);      
}