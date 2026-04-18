let arr=[2,3,4,5,6,6]
console.log('for-in=>')
for( i in arr){
    console.log(arr[i]);
}

console.log('--------------------------');
console.log('for-of=>')
for(i of arr){
    console.log(i);   
}

console.log('--------------------------');
console.log('forEach=>')
arr.forEach((value,index)=>{
    console.log(index +":"+value);
})