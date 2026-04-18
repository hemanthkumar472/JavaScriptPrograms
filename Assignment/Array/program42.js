let str='befcdaapoyxz'
let s=''


while(str.length){

    let minIndex = 0 
for(let i=0;i<str.length;i++){
    if(str[i]<str[minIndex]){
        minIndex = i
    }

}

    s+=str[minIndex]

    str=str.slice(0,minIndex)+str.slice(minIndex+1)

}

console.log(s);

