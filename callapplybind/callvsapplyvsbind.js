let employee=
{
    firstName:"john",
    lastName:"Doe",
}
let printFullName = function(age,salary){
    console.log(this.firstName+" "+this.lastName,age,salary);
}
let employee2={
    firstName:"shobha",
    lastName:"rani",
};
let employee3={
    firstName:"asha",
    lastName:"jyothi",
};
printFullName.call(employee,23,15000)
printFullName.call(employee2,[23,15000])
let res = printFullName.bind(employee,23,15000)
res()
res()
res()
