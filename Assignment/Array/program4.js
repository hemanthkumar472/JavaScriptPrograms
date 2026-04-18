function maximum(arr){
let firstMax=-Infinity;
let secondMax=-Infinity;
for(let i =0; i<arr.length;i++){
 if(arr[i]>firstMax){
    secondMax=firstMax;
    firstMax=arr[i];
 }
 else if(arr[i] >secondMax && arr[i]<  firstMax){
    secondMax= arr[i]
 }
}
console.log(secondMax);
}

maximum([-1,-5,-10,-2,-8])