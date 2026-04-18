let p1 = new Promise((resolve,reject)=>{
    
    console.log("Step 1: Promise started");

    setTimeout(()=>{
        resolve("Step 2: Promise resolved");
    },2000)

})

p1.then((data)=>{
    console.log(data);
}).catch((data)=>console.log(data));

