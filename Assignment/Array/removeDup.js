
function duplicateremove(arr1) {
let arr2=[]
for(let i=0;i<arr1.length;i++){
    if(!arr2.includes(arr1[i])){
        arr2.push(arr1[i])
    }

}

console.log(arr2);


}

duplicateremove([1,1,2,3,4,5,6,6,,7,,,7])