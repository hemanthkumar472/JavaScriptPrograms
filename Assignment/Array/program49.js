let str='hbedu2y3et2`3564w9pA<MNJBAJ89#$@#@$^'

let upcase=''
let lcase=''
let num=''
let spCase=''
let sum=0

for(let i=0;i<str.length;i++){
    let ch=str[i]
    if(ch>='a'&& ch<='z'){
        lcase+=ch
    }
    else if(ch>='A'&& ch<='Z'){
        upcase+=ch
    }
    else if(ch>='0'&& ch<='9'){
        num+=ch
        sum+=Number(ch)

    }
    else{
        spCase+=ch
    }
}

console.log(upcase);
console.log(lcase);
console.log(num);
console.log(spCase);
console.log(sum);



