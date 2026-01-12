let data={
    name:"Shobha",
    age:22,
    salary:50000,
    education:
    {
        ssc:8.8,
        inter:9.1,
        btech:8.8
    }
}
/*let copy1 = {...data}//shallow copy
data.salary=60000;
data.education.btech=9.0;
console.log("original object:",data);
console.log("copied object:",copy);//shallow copy affected by original object changes//*/


let copy= JSON.parse(JSON.stringify(data))//deep copy
data.salary=60000;
data.education.btech=9.0;
console.log("original object:",data);
console.log("copied object:",copy);//shallow copy affected by original object changes


let rules={
    name:"Rani",
    age:undefined,
    details:function()
    {
    },
        //exception :Infinity,
        //specialNumber:NaN
    
}
console.log(JSON.stringify(rules));//age,details are ignored in json conversion