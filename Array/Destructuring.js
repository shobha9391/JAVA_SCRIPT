                      //Example-1

let brands = ["zudio","hm","zara","levis","styleunion","addidas","puma"];
let[brand1,,,,,,brand2,brand3]=brands;
let[v1,v2]=brands;
/*let brand1 = brands[0];
let brand2 = brands[5];
let brand3 = brands[6];*/


//var/let/const/[]=arrayName;
console.log(brands);
//console.log(brand1,brand2,brand3);
console.log(v1,v2);


                      //Example -2 


let arr = [10,20,30,[80,90,100,[true,false]],110];
let [,,a1,[,,a2,[,a3]]]=arr;
console.log(a1,a2,a3);//80

                        //Example -3

let date = "2025-12-19";
console.log(date.split("-"));
let [year,month,day]=date.split("-");
console.log(year);//25
console.log(month);//12
console.log(day);//19

                        //Example -4


let response=["Ram","ram@gmail.com","india"];
let [name,email,country]=response;
console.log(name);//Ram
console.log(email);//ram@gmail.com
console.log(country);//india
  

                        //Example -5


let months=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
//console.log(months[new Date().getMonth()]);
let monthName = months[dateval.getMonth()];
console.log(monthName);//dec

                        //Example -6


let days = ["sun","mon","tue","wed","thu","fri","sat"];
let dayName = days[deteval.getDay()];
console.log(dayName);//fri


                        //Example -7


