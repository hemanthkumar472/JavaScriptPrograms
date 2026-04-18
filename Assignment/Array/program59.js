let s = 'java is a programming'  //ginm ma r gorpasiavaj
let result=''
let a = s.replaceAll(' ','')
let index=a.length-1
for(ele of s){

    if(ele==' ')
        result+=ele
    else 
        result+=a[index--]

}
console.log(result);
