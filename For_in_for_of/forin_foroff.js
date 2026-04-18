let emp = {
    name: "Ravi",
    age: 30,
    salary: 60000
};

for(let key in emp){
    console.log(key.padEnd(10) + emp[key]);
}