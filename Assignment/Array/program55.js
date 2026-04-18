let str='java is a programming language'
let result=''
let arr=str.split(' ')

for(let i=0;i<arr.length;i++){
result+=reverse(arr[i])
result+=' '
}
console.log(result);


function reverse(str){
let rev=''
for(let i=str.length-1;i>=0;i--){
rev+=str[i]
}
return rev

}