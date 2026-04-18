function prime(num){
if(num<2){
    return false
}
for(let i=2;i<=Math.sqrt(num);i++){
    if(num%i===0){
        return false;
    }

}
return true;
}

let num= [1,2,5,4,7,76,37,56,59,31,33,11,2, 3, 5, 7, 11, 13, 17, 19, 23, 29,
31, 37, 41, 43, 47, 53, 59, 61, 67, 71,
73, 79, 83, 89, 97]
let newarr=num.filter(prime)
console.log(newarr);
