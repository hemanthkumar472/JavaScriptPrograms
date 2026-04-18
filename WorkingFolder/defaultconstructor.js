class C1{
    XYZ(name, dept){
        this.name= name ;
        this.dept = dept;
    }

    m1(){
        console.log(`Good morning ${this.name}`);  
    }
}

let obj5 = new C1();
obj5.XYZ("hemanth","E&C");
obj5.m1();