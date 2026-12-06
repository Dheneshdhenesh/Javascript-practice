// function Hello(){
//     return "hello world";
// }
// Hello();
// console.log(Hello());



// function hello(){
//     console.log("welcome ");
// }
// hello();


// function names(a,b){
//     return a*b;
// }
// let res = names(2,10);
// let ress = names(5,10);
// console.log(res);
// console.log(ress);


// function names_1(){
//     let a = 10;
//     let b = 10;
//     console.log(a*b);
// }
// names_1();


// function sayHello() {
//   return "Hello World";
// }

// let greeting = sayHello();
// console.log(greeting);
// sayHello();


// function add(a,b=15){
//     return a+b;
// }
// let res = add(7);
// console.log(res);


// function checkage(age){
//     if(age<18){
//         return "done";
//     }
//     else{
//         return "not done";
//     }
// }
// let result = checkage(18);
// console.log(result);


// function subtract(a,b){
//     return a-b;

// }
// let x = subtract(10,5);
// let y = subtract(5,6);
// console.log(x);
// console.log(y);


// const add = function(a,b){
//     return a*b;
// }
// let res = add(10,10);
// console.log(res);


// const add = function add(a, b) 
// {return a + b;};
// let res = add(10,10);



// function run(fn) {
//   return fn();
// }

// const sayHello = function() {
//   return "Hello";
// };

// let result = run(sayHello);
// console.log(result);



// const person ={
//     name:"Arun",
//     name_1:function(){
//         return this.name;
//     }
// };
// console.log(person);



// function multiply(a,b){
//  return a*b;
// }
// let result = multiply(4,5);
// const square = (x) =>  x * x;
// console.log("result:"+square(result));


function outer(){
    let count = 10;

    function inner(){
        console.log(count);
    }
    inner();
}
outer();


function outer(){
    let count = 0 ;

    return function (){
        count++;
        console.log(count);
    };


}
const res = outer();

res();
res();
res();