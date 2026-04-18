let str='hwhdvyet6HJIW1GEIG523eu2g82`8jkj1`ih$^%^%@^'

let upcase=str.replace(/[^A-Z]/g,'')
let lcase=str.replace(/[^a-z]/g,'')
let num=str.replace(/[^0-9]/g,'')
let sp=str.replace(/[A-Z,a-z,0-9]/g,'')
let vowel = str.replace(/^a,e,i,o,u,A,E,I,O,U/g,'')
console.log(upcase);
console.log(lcase);
console.log(num);
console.log(sp);
console.log(vowel);
