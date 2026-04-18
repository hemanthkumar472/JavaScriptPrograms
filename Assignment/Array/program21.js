let a=[1,2,-100,4,5,6,78,0,2,-1]
let firstMin=Infinity
let secondMin=Infinity

for(ele of a){
    if(ele<firstMin){
        secondMin=firstMin
        firstMin=ele
    }
    else if(ele<secondMin && ele!=firstMin){
        secondMin=ele
    }
}
console.log(firstMin);
console.log(secondMin);

