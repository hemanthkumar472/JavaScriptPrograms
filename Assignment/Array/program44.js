let str = 'malayala'
let max=''

for(let i=0;i<str.length;i++){

    for(let j=i+1;j<=str.length;j++){
        let subStr=str.slice(i,j)
        if(palindrome(str.slice(i,j))){
            if(subStr.length>max.length)
                max=subStr
        }
     
        
    }
    
}
console.log(max);

function palindrome(str){
    let reverse=''
    for(let i=0;i<str.length;i++){
        reverse=str[i]+reverse
    }
    if(reverse===str){
    return true      
    }
}