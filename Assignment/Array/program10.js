let arr =[1,2,3,4,5]
let rev=[]
let reverse=[]
for(let i=arr.length-1;i>=0;i--){
    rev.push(arr[i])   
}
console.log(rev);
console.log('---------------');

let rever = arr.reverse()
console.log(rever);
console.log('----------------');

for(let i=0;i<arr.length;i++){
    rev.unshift(arr[i])   
}

console.log('------------------');

for (const ele of arr) {
    reverse.push(ele)
}
console.log(reverse);
