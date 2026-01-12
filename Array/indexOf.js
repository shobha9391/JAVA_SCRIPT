
let array = [10,9,10,4,5,3,4,5,3];
console.log(array.filter((val,index,orArr)=>orArr.indexOf(val)==index));//[10,9,4,5,3]

let arr = [10,9,10,4,5,3,4,5,3];
let duplicates = arr.filter((val,index)=>arr.indexOf(val)==index);
console.log(duplicates);//[10,9,4,5,3]


let numbers = ["98765432","89765432","8765432789"];
console.log(numbers.map(number=>"+91"+number));
let companies = ["google","meta","apple"];
console.log(companies.map(company=>company+".com"));
let minutes = [60,120,180,240];
console.log(minutes.map(minute=>minute/60));
let titles = ["hello world","javascript","map function"];
console.log(titles.map(title=>title.replace(" ","-")));
let phones = ["987654321","9867565432"];
console.log(phones.map(phone=>{
    return "*".repeat(6)+phone.slice(-4)
}));

let trueFalseValues = [true,0,false,1,null,NaN,8,9];
console.log(trueFalseValues.filter(trueValues=>Boolean(trueValues)));
console.log(trueFalseValues.filter(falseValues=>Boolean(falseValues)));
//false 0
//true 1


let employees=[


    {ename:"deepa",age:23,gender:"f"},
    {ename:"deepika",age:27,gender:"f"},
    {ename:"mala",age:29,gender:"f"},
    {ename:"radhika",age:22,gender:"f"},
    {ename:"balu",age:16,gender:"m"},
];
console.log(employees.filter(employee=>employee.age>=29));
console.log(employees.map(names=>names.ename+"-"+names.age));
console.log(employees.filter(age=>age.age<25));
console.log(employees.filter(maleGender=>maleGender.gender=="m"));
console.log(employees.filter(femaleGender=>femaleGender.gender=="f").map(femaleEmpNames=>femaleEmpNames.ename));


let arrr = ["hello","moon","sun","code","js"];
//['noom','nus','edoc','sj']
console.log(arrr.map(word=>word.split("").reverse().join("")));
//or
//console.log(arr.filter(names=>names.length%2==0)).map(word=>word.split("").reverse().join(""));


let reduceArr=[10,20,80,90,100];
//syntax : arrayName.reduce((acc,val,index,orArr)=>{})
console.log(reduceArr.reduce((acc,val,index,orArr)=>{
    return acc+val;
})
);



