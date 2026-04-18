
function isstrong(num){
let sum=0;
let temp =num
    while(temp>0){
       let digit=temp%10;
        sum += fact(digit);
       temp = Math.floor(temp/10)
    }
function fact(digit){
    let factorial=1;
for(let i=1;i<=digit;i++){
    factorial*=i;
}
return factorial;
}

if(num===sum)
    return 'given number is strong'
else 
   return 'not strong'


}

let res= isstrong(145);
console.log(res);
