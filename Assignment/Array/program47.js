let str='malayalam'
let obj={}
for(ch of str){
   obj[ch]=(obj[ch]||0)+1
}
console.log(obj);

