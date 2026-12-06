//REST OPERATOR

function student(...num){
    console.log(num);
}
student(10,20,30);


function emp(name,...num){
    console.log(name);
    console.log(num);
}
emp("Dhenesh",101,102);