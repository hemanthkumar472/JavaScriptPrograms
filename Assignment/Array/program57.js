// let a = 'arrayprograming'
// let b=''
// //let isUpper=false
// for(let i=0;i<a.length;i++){
//     if(i%2==0){
//         if(a[i]>='a' && a[i]<='z'){   
//                 let temp=a[i].charCodeAt(0)-32  // a.charCodeAt(i)
//                 b+= String.fromCharCode(temp)
//                 //isUpper=true
//         }
        
//     }
//     else {
//         b+=a[i]
//     }
// // console.log(b);

// }
// console.log(b);

let a='abcdefghijklmnop'

let result=a.split('').map((ele,index)=>index%2===0?ele.toUpperCase():ele.toLowerCase()).join('')
console.log(result);
