let str='malayalam'
let result={}
for(let i=0;i<str.length;i++){
    if(result[str[i]]){
        result[str[i]]++
    }
    else
    {
        result[str[i]]=1
    }
}
console.log(result);

for(i in result){
    if(result[i]>1){
        console.log(`${i}-->${result[i]}`);
        
    }
}