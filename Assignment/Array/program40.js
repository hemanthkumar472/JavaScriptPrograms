let a=[10,20,30,40,55,60,80]
let b=[20,30,40,60,70,90]
let result=[]

let onlyA = a.filter(x=> !b.includes(x))
let onlyB = b.filter(x=> !a.includes(x))
result=[...onlyA,...onlyB]
console.log(result);

