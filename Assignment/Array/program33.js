let str='MalayalaM'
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
    console.log('Given String is palindrome');
    
}
else{
    console.log('Given string not palindrome');
    
}
