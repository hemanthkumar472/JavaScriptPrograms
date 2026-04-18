//Declare variables with all primitive datatypes and print their values & typeof

// 1. String
let name = "Hemanth";

// 2. Number
let age = 30;

// 3. BigInt
let bigNumber = 123456789012345678901234567890;

// 4. Boolean
let isStudent = true;

// 5. Undefined
let city;

// 6. Null
let address = null;

// 7. Symbol
let id = Symbol("id");

console.log(name, typeof name);        // Hemanth string
console.log(age, typeof age);          // 30 number
console.log(bigNumber, typeof bigNumber); // 123456789012345678901234567890 bigint
console.log(isStudent, typeof isStudent); // true boolean
console.log(city, typeof city);        // undefined undefined
console.log(address, typeof address);  // null object (this is a JS quirk!)
console.log(id, typeof id);            // Symbol(id) symbol


