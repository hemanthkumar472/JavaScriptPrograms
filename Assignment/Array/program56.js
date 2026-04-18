let str='java is a programming language'

let result=str.split(' ').map(word=> word.split('').reverse().join('')).join('*')

console.log(result);
