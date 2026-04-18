let empDetails=[
    {id:'1',name:'user22',age:26,work:'programmer'},
{id:'6',name:'user23',age:40,work:'programmer'},
{id:'2',name:'user24',age:35,work:'manager'},
{id:'3',name:'user25',age:38,work:'developer'},
{id:'4',name:'user26',age:39,work:'lead'},
{id:'5',name:'user27',age:30,work:'tester'}
]

let result =empDetails.filter(ele=>ele.age>35)
console.log(result);

let ageSorting =empDetails.sort((a,b)=>a.age-b.age)
console.log(ageSorting);

let idSorting =empDetails.sort((a,b)=>a.id-b.id)
console.log(idSorting);
