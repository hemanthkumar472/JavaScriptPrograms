// =============================
// JavaScript String Methods
// =============================

let str = "I love javascript";


// ---------- Character Access ----------
console.log("1. charAt():       ", str.charAt(0));
console.log("2. at():           ", str.at(-1));
console.log("3. charCodeAt():   ", str.charCodeAt(0));
console.log("4. codePointAt():  ", str.codePointAt(0));


// ---------- Searching Methods ----------
console.log("5. indexOf():      ", str.indexOf('a'));
console.log("6. lastIndexOf():  ", str.lastIndexOf('a'));
console.log("7. includes():     ", str.includes('ve'));
console.log("8. startsWith():   ", str.startsWith("I "));
console.log("9. endsWith():     ", str.endsWith('pt'));
console.log("10. localeCompare():", "a".localeCompare("b"));

console.log("11. search():      ", str.search(/javascript/i));


// ---------- Extracting Methods ----------
console.log("12. slice():       ", str.slice(0, 5));
console.log("13. substring():   ", str.substring(0, 5));
console.log("14. substr():      ", str.substr(6, 5));


// ---------- String Concatenation ----------
let a = "Hello";
let b = "World";

console.log("15. concat():      ", a.concat(" ", b, " How are you?"));


// ---------- Replace Methods ----------
let string = "I love JS";
console.log("16. replace():     ", string.replace("JS", "JavaScript"));

let string1 = "JS is fun. JS is powerful.";
console.log("17. replaceAll():  ", string1.replaceAll("JS", "JavaScript"));


// ---------- Case Conversion ----------
console.log("18. toUpperCase(): ", str.toUpperCase());
console.log("19. toLowerCase(): ", str.toLowerCase());


// ---------- Trim Method ----------
let spaceStr = "   Hello World   ";
console.log("20. trim():        ", spaceStr.trim());


// ---------- Padding Methods ----------
console.log("21. padStart():    ", "5".padStart(3, "0"));
console.log("22. padEnd():      ", "5".padEnd(3, "0"));


// ---------- Repeat ----------
console.log("23. repeat():      ", "Hi ".repeat(3));


// ---------- Split ----------
let splitStr = "apple,banana,mango";
console.log("24. split():       ", splitStr.split(","));


// ---------- Match Methods ----------
let matchStr = "I have 2 apples and 3 bananas";
console.log("25. match():       ", matchStr.match(/\d/g));

let matchAllStr = "I have 2 apples and 3 bananas";
console.log("26. matchAll():    ", Array.from(matchAllStr.matchAll(/\d/g)));


// ---------- Normalize ----------
let norm = "é";
console.log("27. normalize():   ", norm.normalize());
