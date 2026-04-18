//Even numbers
function even(arr){
    let result = [];
    for (let i =0; i<arr.length; i++){
    if(arr[i]%2===0)
        result.push(arr[i])
}
return result;
}

let result=even([1,2,34,45,64,33,25,34])
console.log(result);
