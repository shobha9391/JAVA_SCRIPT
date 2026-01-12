let arr = [10,20];
arr.pop()//remove the value from the last index
console.log(arr);//[10]
arr.push(true);//add the value to the last index
console.log(arr);//[10,true]
arr.shift();//removes the value from the first index
console.log(arr);//[true]
arr.unshift(false);//add the value from the first index
console.log(arr);//[false,true]
console.log(arr.at(0));//false
console.log(arr.at(1));//true
console.log(arr.at(-1));//true
console.log(arr.at(-2));//false
arr.reverse();
console.log(arr);//[true,false]
//convert array to string toString()and join()
console.log(arr.toString());
console.log(arr.join(""));
let arr1 = [10,20];
let arr2 = [30,40];
console.log(arr1.concat(arr2));
//slice and splice method prepare 



