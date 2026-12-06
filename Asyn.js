// console.log("Start");
// setTimeout(() => {
//     console.log("Eatting");
// }, 2000);
// console.log("End");


// console.log("Good morning");

// setTimeout(()=>{
//     console.log("How are you");
// },2000);

// console.log("Thank you");


// function myDisplayer(some) {
//   console.log(some + " ");

// function wait(){
//     let i =2e9;
//     while(--i > 0);
// }
// };

// wait();
// myDisplayer("Done");


// function hello(name,callback){
//     callback("Hello"+ name);
// }

// function display(message){
//     console.log( message);
// }
// hello(" Dhenesh", display);



// function all(x,y,oper){
//     return oper(x,y);
// }

// function add(a,b){
//     return a+b;
// }

// let result = all(5,5,add);
// console.log(result);





// let result = new Promise((resolve,reject)=>
// {
//     resolve  ("Success");
// }
// );

// result.then((data) =>{

//     console.log(data);
// });


// function getdata(){
//     return Promise.resolve("data received");
// }
// async function showdata(){
//     let result  = await getdata();
//     console.log(result);
// }
// showdata();



// setTimeout(()=>{
//     console.log("Order food");
// setTimeout(()=>{
//     console.log("Prepare food");
// setTimeout(()=>{
//     console.log("Deliver food");
// }),2000;
// }),2000;
// }),2000;



// let order = new Promise((resolve,reject)=>{
//     resolve("Order successful");
// });

// order.then((result)=>{
//     console.log(result);
// });
// order.finally(()=>{
//     console.log("Order completed");
// })



// let food = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("Food is ready");
//     },2000);
// });

//     food.then((result)=>{
//         console.log(result);
//     });
//     console.log("Waiting for food");


async function greet() {
    return "Hello";
}

greet().then(data => console.log(data));




console.log("One");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("First Promise");
});

Promise.resolve().then(() => {
    console.log("Second Promise");
});

console.log("Two");