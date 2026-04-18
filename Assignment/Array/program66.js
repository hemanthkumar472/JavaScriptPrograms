let arr=[1,2,3,4,5,6,7,8,9,10]
let temp=[],res =[]


for(let i=0;i<arr.length;i++){
let len=0
    while(len<3 && i<arr.length){
        temp.push(arr[i])
        i++
        len++
    }
    
    res.push(temp)
    temp=[]
    i--

}
let array=[]
for(ele of res){
   let value= (ele[0]||0)+(ele[1]||0)+(ele[2]||0)
   array.push(value)
   array.reduce((acc,value,index)=>value>acc?value:acc

   ,-Infinity)

}
console.log(max);
