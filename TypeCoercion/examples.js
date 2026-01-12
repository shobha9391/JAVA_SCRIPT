//type corcion 
//1.implicit typecasting 
/* 1/addition LHS and RHS number
2. Concatation LHS or RHS is String
*/
console.log(2+3);//5
console.log(true+false);//1
console.log(2+"true");//2true
console.log("2"+true);//2true
console.log("2"+"true");//2true
console.log("true"+"false");//true false
console.log(2+"false");//afalse
console.log(3+4+"7");//77
//string into number(implicit)
console.log(4-2);//2
console.log("4"-2);//2
console.log("5"*"5");//25
console.log(1-"false");//1
console.log("1"*false);//0
console.log("2">="2");//true
console.log("1"/"true");//nan
console.log("true"/"false");//nan
console.log("1"/"false");//nan
console.log("1"%true);//0
console.log("1"&true);//1
console.log(6||"true");//6
console.log(1<<"false");//1
console.log("1">="true");//false
console.log("true"||"false");//true
console.log(4+7-3%2/9*"true"<<"false">>true);//0
/* two NaN will never be same*/
console.log(NaN==NaN);//NaN
console.log(NaN*NaN);//NaN
console.log(1+NaN);//NaN
console.log(1+undefined);//NaN
console.log(undefined+undefined);//NaN
console.log(!false);//true
console.log(!0);//true
console.log(10);//true
console.log(!" ");//true
console.log(!null);//true
console.log(!NaN);//true
console.log(!undefined);//true
console.log(!77);//false
console.log(!"hello");//false
