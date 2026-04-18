let arr=[1,2,3,0,0,3,2,0,3,10,0]

let count=0
for(let i =0;i<arr.length-count;i++){

    if(arr[i]==0){
        count++
    for(let j=i+1;j<arr.length;j++){
        arr[j-1]=arr[j]
    }
    arr[arr.length-1]=0        
    }
    if(arr[i]==0){
        i--;
    }

}
console.log(arr);
let output=[]
let j=0
for(let i=0;i<arr.length;i++){
    if(arr[i]!=0){
        output[j]=arr[i]
        j++
    }
}

while(output.length<arr.length){
    output.push(0)
}
console.log(output);
