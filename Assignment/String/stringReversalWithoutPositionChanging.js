function strReversal(str){
let arr = str.split(" ");
let posRev=[]
for(let i=0; i<arr.length;i++){
    posRev.push(reversal(arr[i]));
}

function reversal(str){
    let revWord = str.split("").reverse().join("");
    return revWord
}
posRev=posRev.join(" ")
return posRev;

}

let res= strReversal("Hello World")
console.log(res);








