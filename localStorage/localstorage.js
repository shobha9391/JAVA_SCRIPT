//key must br string
localStorage.setItem("empName","Shobha");
localStorage.setItem("empAgeobha",24);
localStorage.setItem("empStatus",true);
console.log(localStorage.getItem("empName"));
// key must be String
console.log(window);
console.log(window.localStorage);
console.log(window.sessionStorage);
sessionStorage.setItem("age",18);
console.log(sessionStorage.getItem("age"));

localStorage.setItem("empid",9231);
localStorage.setItem("empDesg","ASE");
localStorage.setItem("empName","deepa");
localStorage.removeItem("empDesg");
localStorage.clear();
sessionStorage.setItem("empId",3321);
sessionStorage.setItem("empDesg","Tester");
sessionStorage.setItem("empName","deepika");
let localData = localStorage.getItem("empid");
console.log("local storage data",localData);
