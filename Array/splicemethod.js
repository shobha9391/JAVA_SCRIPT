let mutable = [10,20,30];
//syntax:-arrayName.splice(startIndex,deleteCount,additem1,additem2,...etc)
//delete
//let deleted = mutable.splice(0,2);
/*let deleted = mutable.splice(1,2);
console.log(deleted);*/

//let additems = mutable.splice(0,0,true,false);
//let additems=mutable.splice(2,0,true,false);
 
let replaceItems = mutable.splice(0,2,"hello");
console.log(mutable);