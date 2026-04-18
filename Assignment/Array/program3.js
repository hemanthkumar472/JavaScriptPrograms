//Duplicate Element of Occurrence in an Array.
function duplicates(arr){

let count={}
let result={}
for(let i=0;i<arr.length;i++){
    let num=arr[i]
count[num]=(count[num]||0)+1;
}

for (let key in count) {
   
if(count[key]>1){
result[key] =count[key]   
}    
} 
console.log(result);

}
duplicates([1,2,1,1,3,4,5,5,7,7])