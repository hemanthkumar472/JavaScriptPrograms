
function neon(num){
let sum =0;
let sqr=0;
sqr=num*num;
while(sqr>0){
sum+=sqr%10
sqr=Math.floor(sqr/10)
}
if(sum===num)
    return 'given number is neon'
else 
       return 'given number is not neon'
}

let res=neon(100)
console.log(res);
