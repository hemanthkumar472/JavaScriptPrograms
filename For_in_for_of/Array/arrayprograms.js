
let numbers = [10, 20, 30, 40, 50];
console.log("Original Array:", numbers);

numbers.push(60);           // Add 60 at the end
numbers.unshift(5);         // Add 5 at the beginning
console.log("After push & unshift:", numbers);

numbers.pop();              // Remove last element
numbers.shift();            // Remove first element
console.log("After pop & shift:", numbers);

let sliced = numbers.slice(1, 4);  // 1 to 3 index
console.log("Sliced Array:", sliced);

numbers.splice(2, 1, 25, 27);      // Remove 1 element at index 2, add 25 & 27
console.log("After Splice:", numbers);

let doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);

let filtered = numbers.filter(num => num > 25);
console.log("Filtered (>25):", filtered);

let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Sum of numbers:", sum);

let found = numbers.find(num => num > 30);
console.log("First number > 30:", found);

let has40 = numbers.includes(40);
console.log("Array includes 40?", has40);

numbers.sort((a, b) => a - b);
console.log("Sorted Array Ascending:", numbers);

numbers.sort((a, b) => b - a);
console.log("Sorted Array Descending:", numbers);
