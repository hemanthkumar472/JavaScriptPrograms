let str = "I Am Strin g";
let arr = str.split('');   // convert to array

let i = 0;
let j = arr.length - 1;

while (i < j) {

    if (arr[i] === ' ') {
        i++;
    } else if (arr[j] === ' ') {
        j--;
    } else {
        // swap
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;

        i++;
        j--;
    }
}

console.log(arr.join(''));