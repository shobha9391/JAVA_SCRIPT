//Number Method
console.log(Number(true));//1
console.log(Number(false));//0
console.log(Number("77"));//77
console.log(Number("hello"));//
console.log(Number(null));//NaN
console.log(Number(""));//0
console.log(Number(undefined));//0
console.log(Number(NaN));//NaN
console.log(Number(0));//NaN

// String Method
console.log(String(4));
var number = 8555867874;
console.log(number.toString());
console.log(number.toString().length);
console.log(String(true));

/*var number1 = Number(prompt("Enter the first number"));
var number2 = Number(prompt("ENter the second number"));
console.log(number1+number2)*/
  

var sum1 = Number(prompt("enter a"));
var sum2 = Number(prompt("enter b"));
alert(`the add of${sum1}and ${sum2}is $ {sum1+sum2}`);
console.log(sum1+sum2);


var sum1 = +prompt("enter a");
var sum2 = +prompt("enter b");
alert(`the add of${sum1}and ${sum2}is $ {sum1+sum2}`);
console.log(sum1+sum2);


//Boolean method
console.log(Boolean(0));
console.log(Boolean(true));
console.log(Boolean(false));
console.log(Boolean("world"));
console.log(Boolean(""));
console.log(Boolean(" "));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
console.log(Boolean(1));
