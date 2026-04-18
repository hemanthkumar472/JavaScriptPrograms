function oddEven(num){

let odd=[]
let even=[]
for(let i=0;i<num.length;i++){
if(num[i]%2==0)
    even.push(num[i])
else 
    odd.push(num[i])
}
console.log(even);
console.log(odd);

occurance(even)
occurance(odd)
}


function occurance(arr){
   let count={}
   for(let i=0; i<arr.length;i++){
    num2=arr[i]
   count[num2]=(count[num2]||0)+1
}
console.log(count)
}

oddEven([1,2,2,4,5,3,2,6,7,8])