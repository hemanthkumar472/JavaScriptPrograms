function f1(f2,f3){
    console.log("Start");
    f2(f3)
}



function f2(f3){
    setTimeout(() => {
    console.log("1"); 
    console.log("2");
    f3()
}, 2000);
    
}

    function f3(){
        console.log("End")}
 f1(f2,f3)