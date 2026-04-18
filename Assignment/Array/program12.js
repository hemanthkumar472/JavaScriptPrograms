let a=[5,2,3,4,5] 
let target= 8
for(let i=0;i<a.length;i++){
   
   for(let j=i+1;j<a.length;j++){
    if(target===a[i]+a[j])
        console.log(`${i},${j}`)
   }
}

