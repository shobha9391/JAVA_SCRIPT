console.log("Start");
function fds()
{
    console.log("Function declaration statement");
}
fds()
//fe()//error
var fe = function()
{
    console.log("function expression was called");

}
fe()
console.log("end");


function sayHi()
{
    return(()=>0)();

}
console.log(typeof sayHi());