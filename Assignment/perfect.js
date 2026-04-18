function perfect(num){
    let sum=0;
for(let i =1;i<num;i++){
if(num%i==0)
    sum+=i;
}
if(sum===num)
    return 'number is perfect'
else
     return 'number is not perfect'  
}

let res =perfect(112);
console.log(res);
