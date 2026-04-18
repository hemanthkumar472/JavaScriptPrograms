a=[1,2,3,4,5]
b=[4,5,6]
let c=[]
maxLenght=Math.max(a.length,b.length)
for(let i=0;i<maxLenght;i++){
    valueA=a[i]??0
    valueB=b[i]??0
    c[i]=valueA + valueB

}
console.log(c);
