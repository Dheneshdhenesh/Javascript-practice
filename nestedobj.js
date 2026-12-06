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