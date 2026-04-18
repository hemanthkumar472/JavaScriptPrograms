let a=[1,2,4,5,6,9,5,6,6,7]
let b=[3,44,5,6,6,7,8,]
let output =[]
let result=[]
let temp=[]
function max(a,b){
if(a.length>b.length){
    temp=b
    return a
}
else {
    temp=a
    return b
}
}

output=max(a,b)
output.map((value,index)=>{

result[index]=(value||0)+(temp[index]||0)

})
console.log(result);

//--------------------

// temp=a.length>b.length?a:b
// temp.map((ele,index)=>{(a[index]||0)+(b[index]||0)})