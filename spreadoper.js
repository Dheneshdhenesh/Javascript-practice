//SPREAD OPERATOR
//ARRAY

let a = [10,20,30];
let b = [...a,40,50];
console.log(b);


//OBJECT

let student={
    name:"prajesh",
    age:25
};

let student_1 = {...student,salary:2000};

console.log(student_1);


//UPDATE THE VALUE

const emp = {
    name:"ganesh",
    salary:20000
};

const emp_1 = {...emp,salary:50000};
console.log(emp_1);