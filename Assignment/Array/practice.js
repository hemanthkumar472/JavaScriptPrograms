let a=[1,2,3,4,5,6]
let rot=2
for(let j=0;j<rot;j++){

let last =a[a.length-1]

for(let i=a.length-1;i>=0;i--){
    a[i]=a[i-1]

}

a[0]=last
}
console.log(a);
