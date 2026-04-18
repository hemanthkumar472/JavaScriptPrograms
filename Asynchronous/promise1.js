// lauching the url

let p1 = new Promise((resolve,reject)=>{
    setTimeout(() => {console.log("Launch the url"); 
          resolve("step 1 successfull")
          reject("Step 1 is not successfull")
    }, 2000);
})

p1.then((a)=>{console.log(a);
    let p2 = new Promise((resolve,reject)=>{
    setTimeout(() => {console.log("Locating the web element"); 
          resolve("step 2 successfull")
          reject("Step 2 is not successfull")
    }, 2000);
})

p2.then((a)=>{console.log(a);
        let p3 = new Promise((resolve,reject)=>{
    setTimeout(() => {console.log("clicking on the web element"); 
          resolve("step 3 successfull")
          reject("Step 3 is not successfull")
    }, 2000);
})

p3.then((a)=>{console.log(a);

}).catch((b)=>{console.log(b);})


}).catch((b)=>{console.log(b);})

}).catch((b)=>{console.log(b);})









