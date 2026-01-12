//for()
//map() forEach() filter() reduce() sort()
let arr = [10,20,30,30,40,50]//5
//forEach
/* arrayName.forEach(function (storedresultref,index,orArr)())
   arrayName.forEach((storedresultref,index,orArr)=>())
    ** map will return new array** */ 
//inputlength ===output length
console.log(arr.forEach((val,index,orArr)=>val));
console.log(arr.map((val,index,orArr)=>val*2));
//inputLength!=outputLength
console.log(arr.filter(val=>val>=30));
//-------------------------------------------------------------------------------------------------
// =================SYNTAX================================
/* 1.forEach()
   arrayName.forEach(function(storedresultref,index,orArr){ }) or arrayName.forEach((storedresultref,index,orArr)=> { })
                            *forEach will return undefined*
*/
console.log(arr.forEach((val,index,orArr) => val));

/* 1.map()
   arrayName.map(function(storedresultref,index,orArr){ }) or arrayName.map((storedresultref,index,orArr)=> { })
                            *map will return new array*
*/
console.log(arr.map((val,index,orArr) => val*2));
/* 1.filter()
   arrayName.filter(function(storedresultref,index,orArr){ }) or arrayName.filter((storedresultref,index,orArr)=> { })
                            *filter will return new array based on given condition*
*/

console.log(arr.filter(val=>val>=30));
console.log(arr.map(res=>res-1));
console.log(arr.filter(odd=>odd%2!=0));
let names =["apple","mango","banana"];
console.log(names.map(uppercase=>uppercase.toUpperCase()))//['APPLE','MANGO','BANANA']
let numString = [10,20,30];
console.log(numString.map(numToStr.toString()));//[10,20,30]
let letters =["a","b","c","d"];
console.log(letters.map((val,index)=>val+index));//['a0','b1','c2']


