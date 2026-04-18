let a=[1,2,3,4,5,6,7,8]

rot=3
let j
for(let i=0;i<rot;i++){

    let first=a[0]
    for( j=0;j<a.length-1;j++){
        a[j]=a[j+1]
    }
    a[a.length-1]=first
}
console.log(a);
