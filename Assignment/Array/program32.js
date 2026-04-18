let str='helo is the what is the name is the purest form'
let word='help'
let count=0
let words =str.split(' ')
for(ele of words){
    if(ele===word){
        count++
    }
}
console.log(count);
