function occurance(arr){
count = {}
    for(let i =0; i<arr.length; i++){
        num=arr[i]
        count[num]= (count[num]|| 0)+1;
    }
    
    
}


occurance([1,2,3,2,2,3,4,5,4,6,,,,])

console.log(count);