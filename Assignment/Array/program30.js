let str ='good morning'
let occurance={}

for(let i=0;i<str.length;i++){
    if(occurance[str[i]]){
        occurance[str[i]]++
    }
    else{
        occurance[str[i]]=1
    }
}
console.log(occurance);
for(ele in occurance){
if(occurance[ele]>1){
    console.log(`${ele}-->${occurance[ele]}`);
    
}
}