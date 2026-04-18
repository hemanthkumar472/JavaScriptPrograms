let a =[1,2,3,4,5]
let b=[6,9,7,8,9,10]
let c=[]
let index=0
for(let i=0;i<a.length+b.length;i++){
    if(i<a.length){
        c[i]=a[i]
    }
    else{
        c[i]=b[i-a.length] //index++
    }
}
console.log(c);
