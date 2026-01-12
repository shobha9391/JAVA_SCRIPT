console.log("Start");
console.log(a);// hoisted undefined 
var a = 10;
console.log(a);
//console.log(b); // hoisted but TDZ Reference error
let b = 20;
console.log(b);
//console.log(c); // hoisted but TDZ Reference error
const c = 30;
console.log(c);
console.log("End");
