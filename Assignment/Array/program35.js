let str='MalayalaM is keralas language in India MadaM'
let a=str.split(' ')
for(let p=0;p<a.length;p++){
    isPalin(a[p])
}


function isPalin(str){
let j=str.length-1
let isPalindrome=true

for(let i=0;i<=j;i++){
   if(str[i]!==str[j]){
    isPalindrome=false
    break;  
}
j--
}
if(isPalindrome){
    console.log(`${str} is palindrome in a string`);
    
}
}