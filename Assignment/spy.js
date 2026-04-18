
function isSpy(arr,result){
    
   
for(let i =0; i<arr.length;i++){
let sum=0;
let prod =1 ;
let num=arr[i]

while(num>0){
    let digit=(num%10);
    sum+=digit;
    prod*=digit;
    num=Math.floor(num/10)
}

if(sum===prod)
    result.push(arr[i])

}
return result;

}
let result=[]
result=isSpy([10,123,1124,67,22,123,132,213,231,312,321],result);
console.log(result);
