let pr = new Promise((resolve,reject)=>{});
        //(or)
let pr1 = new Promise(function(resolve,reject){});
console.log(pr);





let pr2 = new Promise((resolve,reject)=>{
//resolve("promise resolved successfully");
reject("it was rejected");
})
console.log(pr2);

