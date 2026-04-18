let a = [1,2,3,4,5,6,7,8,9]

for(let i=0;i<3;i++){

   let first=a.shift()
   a.push(first)
   
}
console.log(a);

for(let i=0;i<3;i++){
    let last=a.pop()
    a.unshift(last);
}
console.log(a);
