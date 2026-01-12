// 1. single statement
var demo=() =>{ 
    console.log("arrow function statement 1");
     console.log("arrow function statement 2");
 

}
demo();

// multiple  
 
var square =num => num*num;//implicity
console.log(square(2));


// 2.Higher order function 
function a(para1,para2)
{
    console.log("a called");
    console.log(para1);
    para1();
    console.log(para2);
}
//3. call back function
 a(function b()
 {
    console.log("b called");

 },79);

setTimeout(()=> console.log("hello world"),5000)
setInterval(()=> console.log("hii"),2000)

