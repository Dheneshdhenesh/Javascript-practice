let employee = [{
    name:"dhenesh",age:21,salary:40000},
     {name:"harish",age:20,salary:60000},
    { name:"ganesh",age:25,salary:20000}

];

console.log("Second employee:",employee[1].name);
employee.push({name:"fish",age:50,salary:800});
console.log("list of employee:");
for(i=0;i<employee.length;i++){
    console.log(employee[i].name);
}



//SIMPLE PROGRAM

const students = [{name:"ganesh",age:25},

    {name:"narsh",age:50}
];
console.log(students);

//THIS KEYWORD

const student = {
    firstName:"sanjay",
    lastName:"kumar",
    age:23,
    fullName:function(){
        return this.firstName+" "+this.lastName;
       
    }
    
};
 console.log(student.fullName());



//CREATE A STUDENT OBJECT

const student = {
    name:"Arun",
    age:21,
    dept:"cs",
    mark:85

};
console.log(student);
console.log(student.name);
console.log(student.mark);




//UPDATE AND ADD NEW DATA
   const employee ={
    name:"Kumar",
    age:25,
    salary:20000
   };
   
   employee.salary=30000;
   console.log(employee);

   employee.city = "Chennai";
   console.log(employee);


//OBJECT PROPERTIES
//DOT NOTATION
const person = {
    name: "Arun",
    age: 22,
    city: "Chennai"
};
console.log(person.age);



// BRACKET NOTATION
const person_1 = {
    name: "Arun",
    age: 22,
    city: "Chennai"
};
console.log(person_1["name"]);


//UPDATING PROPERTIES
person_1.age = 25;
console.log(person_1.age);


//ADD NEW PROPERTIES
person_1.course = "IT";
console.log(person_1);


//DELETE PROPERTIES
delete person_1.age;
console.log(person_1);


//CHECKS THE PROPERTY IS THERE OR NOT

const person = {
  firstName: "John",
  lastName: "Doe"
};

let result = ("firstName" in person);
console.log(result);



//NESTED OBJECT
let student = {
    name:"dhenesh",age:21,
    mycar:{
        car1:"bmw",
        car2:"skoda",
        car3:"audi"

    }

};
console.log(student.name);
console.log(student.mycar.car2);
console.log(student.mycar["car3"]);
















