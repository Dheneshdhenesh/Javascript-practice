//SPREAD OPERATOR
//ARRAY

// let a = [10,20,30];
// let b = [...a,40,50];
// console.log(b);


// //OBJECT

// let student={
//     name:"prajesh",
//     age:25
// };

// let student_1 = {...student,salary:2000};

// console.log(student_1);


//UPDATE THE VALUE

// const emp = {
//     name:"ganesh",
//     salary:20000
// };

// const emp_1 = {...emp,salary:50000};
// console.log(emp_1);


//REST OPERATOR

// function student(...num){
//     console.log(num);
// }
// student(10,20,30);


// function emp(name,...num){
//     console.log(name);
//     console.log(num);
// }
// emp("Dhenesh",101,102);


//DESTRUCTURING
//ARRAY
// let emp = ["lion","tiger","monkey"];

// let [king,strong,playful] = emp;

// console.log(king);


//OBJECT
// let emp_1 = {
//     name:"harish",
//     age:55,
//     id:101
// };

// let {name,age,id} = emp_1;

// console.log(id);


const employee = {
    name: "Arun"
};

const { name ,city} = employee;

console.log(name);
console.log(city);


