let a =[1,2,3,4,55,6,7,8,6,34]
firstMax=-Infinity
secondMax=-Infinity

for(let i=0;i<a.length;i++){
    if(a[i]>firstMax){
        secondMax=firstMax
        firstMax=a[i]
    }
    else if(a[i]>secondMax && a[i]!=firstMax){
        secondMax=a[i]
    }

}
console.log(firstMax);
console.log(secondMax);

