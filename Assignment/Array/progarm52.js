let str='Java IS a ProGrammINg Language'

str= str.replace(/[^aeiou]/gi,' ')
console.log(str);

console.log(str.replace(/\w/gi,''));
console.log(str.replace(/\W/gi,''));

console.log(str.replace(/\s/gi,''));
console.log(str.replace(/\S/gi,''));