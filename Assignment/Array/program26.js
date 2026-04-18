let b=[1,2,3,4,1,2,3,1,2,4,6,7,8]

let count={}

b.forEach(ele=>{
if(count[ele]){
count[ele]++
}
else{
    count[ele]=1
}
})
console.log(count);

for(ele in count){
    if(count[ele]>1)
        console.log(ele);
          
}