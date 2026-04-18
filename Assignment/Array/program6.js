
function duplicate(array){
    let result=[]
    let k =0;
    
    for(let i=0;i<array.length;i++){
        let present =false;

        for( j=0;j<result.length;j++){
            if(result[j]===array[i]){
                present=true;
                break;
            }

        }
        if(present===false){
            result[k]=array[i];
            k++
        }
       
        }
          console.log(result);
    }
  
   

duplicate([1,2,3,3,3,32,4,5,6,6,7,7])

