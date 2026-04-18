let occurance=(arr)=>{
let visited=[]
let obj1={}
let obj2={}

for(let i =0;i<arr.length;i++){
    visited[i]=false;
}

for(let i=0;i<arr.length;i++){
    if(visited[i]==true){
        continue;
    }
    let count=1;
    for(let j=i+1;j<arr.length;j++){
        if(arr[i]===arr[j]){
            count++
            visited[j]=true;
        }

    }
    if(count>1){
    obj1[arr[i]]=count
    }
    else{
    obj2[arr[i]]=count
    }
    
}
console.log(obj1);
console.log(obj2);


}

occurance([1,1,2,2,3,4,5,6,6,7,7])