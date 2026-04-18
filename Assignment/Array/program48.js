let str = 'malayalam'
obj={}
for(let i of str){
    obj[i]=(obj[i]??0)+1
}

for(let key in obj ){

console.log(`${key}:${obj[key]}`);

    //console.log(`${key}===>${obj[key]}`);
    
}