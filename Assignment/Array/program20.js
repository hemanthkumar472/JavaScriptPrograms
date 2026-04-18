let a=[1,55,3,4,5,67,90]

max=a.reduce((max,ele)=>ele>max?ele:max,-Infinity)
console.log(max);
