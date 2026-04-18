let str='abcdefgabcdef'
let res=[]
for(let i=0;i<str.length;i++){
   let char =str.charAt(i)
   let lastIndex = str.lastIndexOf(char)
   if(i==lastIndex && !res.includes(str[i])){
    console.log(str[i]); 
   }
   else{
    res+=str[i]
   }

}