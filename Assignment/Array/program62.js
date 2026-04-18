let str='java is a programming language'
let arr = str.split(' ')
console.log(arr);

let l=arr[0]

for(a of arr){
    if(a.length>l.length){
        l=a       
    }
}
console.log(l);
let s=''
str.split(' ').filter((ele)=>ele.length>s.length?s=ele:s)
console.log(s);


str.split(' ').reduce((len,ele)=ele)