let b=[1,23,0,0,3,0,4,46,0]
let a=[]
let index=0
let count=0
for(let i=0;i<b.length;i++){

    if(b[i]!=0){
    a[index]=b[i]
    index++
    }
    
}

while(index<b.length){
    a[index]=0
    index++
}

console.log(a);
//if you find 0 in an array left shift the data and at last append 0
//and again if you find zero again left shift and add zero at the last