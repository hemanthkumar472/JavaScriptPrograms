let s='java is a programming language'
let str=''
let a=s.split(' ')
for(let ele of a){
 
     str+=ele[0].toUpperCase()+ele.slice(1)
     str+=' '        
}
console.log(str);


let result=s.split(' ').map(ele=>ele[0].toUpperCase()+ele.slice(1)).join(' ')
console.log(result);
