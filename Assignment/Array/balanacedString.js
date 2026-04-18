let str='{sa ncda ck[nefjnvinfnv(sndjnajcjjdc K)]}'
let str1= str.replaceAll(/[^{}\[\]()]/g,'')
console.log(str1);

function balancedSting(str){
    let arr=[]
    let pairs={
    '}':'{',
    ']':'[',
    ')':'('
    }
for(ele of str){
    if(ele==='{' || ele==='['|| ele==='('){
          arr.push(ele)
    }
    else{
        if(arr.pop()!==pairs[ele])
            return false
    }
}
if(arr.length===0)
    return true
}
console.log( balancedSting(str1)? 'balanced':'not blanced');
