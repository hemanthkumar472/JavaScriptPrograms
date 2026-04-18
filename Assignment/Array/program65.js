let s='aabgvgggrrrr'
let res=''
for(i=0;i<s.length;i++){
    let temp = s[i]
    while(s[i]==s[i+1]){
        temp+=s[i+1]
        i++
    }
    if(temp.length==2){
        res+=temp  
    }


}
console.log(res);
