let str='baacdefagihkj'

let p =str.split('')
console.log(p);

for(let i=0;i<p.length;i++){

    for(let j=i+1;j<p.length;j++){

            if(p[i]>p[j]){
                temp=p[j]
                p[j]=p[i]
                p[i]=temp
            }


    }
}
console.log(p.join(''));


