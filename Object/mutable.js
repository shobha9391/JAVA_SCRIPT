let car =
{
    brand:"mahindra",
    model:"xuv 7ooo",
    color:["blue","white","red"],
    capacity:7,
    availability:true,
    "Y-O-F":2023

}
console.log(car.brand);//retrive
console.log(car["brand"]);
console.log(car["Y-O-F"]);
//delete car.capacity
delete car["capacity"]
car.availability = false;//update
car.price="30lakhs";//add
console.log(car);


//MUST KNOW
let obj=
{
    x:10,
    y:20,
    z:30,
    x:90
}
console.log(obj);//{x:90,y:20,z:30}
//evalute an expression as key u must use[]

let name1 = "username"
/*let demo=
{
    x:"mala"

}*/ //{x:mala}
let demo={
    [x]:"mala"
}//username
console.log(demo);