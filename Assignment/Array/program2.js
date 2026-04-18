//Count The Numbers in an Array.

function countNumbers(arr){
    let count = 0;

    for(let i = 0; i < arr.length; i++){
        count++;
    }

    return count;
}

console.log(countNumbers([10,20,30,40]));