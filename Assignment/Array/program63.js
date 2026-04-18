let a=[1,2,34,34,12,10]

let max1= a.reduce((max,ele)=> max<ele?ele:max,-Infinity)
let SecMax= a.reduce((max2,ele)=>ele!=max1 && ele>max2?ele:max2,-Infinity)
console.log(SecMax);
