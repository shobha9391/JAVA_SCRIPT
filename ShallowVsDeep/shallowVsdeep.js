//*************value vs reference***** */

/*Note: 1. All primitives compares with values 
         2. all non primitives compares with references */ 

         //Example-1

let a = 10;
let b = 10;
console.log(a==b);//true

         //Exapmle-2

let str1 = "hello";
let str2 = "hello";
console.log(str1==str2);//true
 
         //Example-3

let p;
let q;
console.log(p==q);

         //Example-4

let boo1 = true;
let boo2 = true;
console.log(boo1 ==boo2);

         //Example-5

let arr1 = [];
let arr2 = [];
console.log(arr1 == arr2);//false
console.log([]==[]);//false
console.log([]+[]);//empty string(space)
console.log({}=={});//false


//Example-6


let obj = {
    x:10,
    y:20,
    z:30
}
let json = {"x":10,"y":20,"z":30}//❌
console.log(JSON.stringify(obj));//js objeect to json object
let jsonData = JSON.stringify(obj);
console.log(JSON.parse(jsonData))//json object into js object


