let str='a1b2c3d6'
let result=''

for(let i=0;i<str.length;i++){
let repeat=str[i+1]
    while(repeat>0){
    result+=str[i]
    repeat--
    }
    i++
}
console.log(result);
let num= str.replace(/[a-z]/g,'')
let char= str.replace(/[^a-z]/g,'')
console.log(num);
console.log(char);

