let a = [2,3,4,5,2,3,4,5,3,4,5,6,3]
let count
let visited=[]
for(let k=0;k<a.length;k++){
    visited[k]=false
}
//console.log(visited);

for(let i=0;i<a.length;i++){
    count=1
    if(visited[i])
    continue
    
    for(let j=i+1;j<a.length;j++){
        if(a[i]===a[j]){
            count++
            visited[j]=true
        }
    }
    if(count>1)
    console.log((`${a[i]}---->${count}`));
    
}