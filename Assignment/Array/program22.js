let a =[20,30,1,2,3,4,30,]
let temp

for(let i=0;i<a.length;i++){
    for(let j=i+1;j<a.length;j++){
        if(a[i]>a[j]){
            temp=a[i]
            a[i]=a[j]
            a[j]=temp
        }

    }
}
console.log(a);
