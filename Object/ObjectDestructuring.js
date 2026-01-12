let obj = {
    Ename:"Shobha",
    Eage:22,
    salary:50000,
    dob:"04-03-2003",
    skills:["java","sql","db","web"],
    Edu:
    {
        ssc:8.8,
        inter:91,
       degree:
       {
        interviews:0,
        college:"VNITSW"
       }
    }
}
let{Ename,salary,skills:[,db],Edu:{inter},Edu:{degree:{interviews,college}}}=obj;
console.log(Ename,salary,db,inter,interviews,college);

let arrOffobj = [{name:"Shobha",age:22},{name:"rani",age:21}];
let [,{name}]=arrOffobj;
console.log(name);