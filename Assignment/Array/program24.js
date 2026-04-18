b=[1,2,3,1,2,3,4,5,1,2,4,5,6]
let m= new Map()
for(ele of b){
    if(m.has(ele)){
        m.set(ele,m.get(ele)+1)
    }
    else{
        m.set(ele,1)
    }
}
console.log(m);
