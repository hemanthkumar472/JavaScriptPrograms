let num=[1,2,3,6,7,9]
// let misNum=num[0]

// for(let i=0;i<num.length;i++){

//     while(misNum<num[i]){
//         console.log(misNum);
//         misNum++     
//     }

//     misNum++
// }

let max=-Infinity,min=+Infinity
for(ele of num){
    if(ele>max){
        max=ele
    }
    if(ele<min){
        min=ele
    }
}

for(let i=min;i<=max;i++){
    if(!num.includes(i))
        console.log(i);       
}