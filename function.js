function add(a,b){
    return a+b;
}
let result = add(10,20);
console.log("Addition:"+result);



function multiply(a,b){
    return a*b;
}
let result_1 = multiply(20,10);
console.log("Multiplication:"+result_1);



function checkEvenOdd(num){
     if(num%2==0){
        return "Even";
    }
    else{
        return "Odd";
    }

}
 console.log("Number:",checkEvenOdd(10));



function findMax(a,b,c){
    return Math.max(a,b,c);
}
console.log("Largest Number:"+ findMax(50,20,80));



function capitalize(name){
    return "Hari";
}
console.log(capitalize())