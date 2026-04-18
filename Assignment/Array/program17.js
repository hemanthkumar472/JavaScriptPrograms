let a=[1,2,3,4,6,5,8,9,7]
sumeven=0
sumodd=0
// for(let i =0;i<a.length;i++){
// if(a[i]%2==0){
//     sumeven=sumeven+a[i]
// }
// else{
//     sumodd=sumodd+a[i]
// }

// }
// console.log(sumeven);
// console.log(sumodd);

// for(ele in a){
//     if(ele%2==0)
//         sumeven+=ele
//     else
//         sumodd+=ele
// }

let sum =a.reduce((acc,val)=>acc+=val%2==1?val:0,0)
console.log(sum);
