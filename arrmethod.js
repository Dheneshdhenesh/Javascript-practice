// //MAP

let marks=[10,20,30,40,50];
let result=marks.map((mark)=>{
    return mark+5;
}
     );
     console.log(result);



let emp = [{name:"abi",age:22,salary:251115},
    {name:"hari",age:28,salary:25115},
   { name:"watson",age:25,salary:251
}];

let result = emp.map(epp => epp.name);


console.log(result);

//FILTER
let marks_1=[10,20,30,40,50];
let result_1=marks_1.filter((mark)=>{
    return mark>30;
}
     );
     console.log(result_1);

//FIND
let marks_2=[10,20,30,40,50];
let result_2=marks.find((mark)=>{
    return mark>30;
}
     );
     console.log(result_2);


let num = [{name:"abi",age:22,salary:251115},
    {name:"hari",age:28,salary:25115},
   { name:"watson",age:25,salary:251}];

let ans = num.find(a=>a.name=="abi");
console.log(ans);


//REDUCE
let marks_3=[10,20,30,40,50];
let result_3=marks.reduce((sum,mark)=>{
    return sum+mark;
}
     ,0);
     console.log(result_3);

//INCLUDES
let marks_4=["ragul","dhenesh","ganesh"];
console.log(marks_4.includes("dhenesh"));


//SORT
let marks_5 = [50,40,30,70,50];
marks_5.sort((a,b)=>a-b); 
console.log(marks_5);

let marks_6 = [50,40,30,70,50];
marks_6.sort((a,b)=>b-a); 
console.log(marks_6);


