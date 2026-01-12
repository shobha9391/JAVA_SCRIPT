let data=[
 {id:1,name:"Shobha",username:"shobha01",age:22},
 {id:2,name:"Rani",username:"rani02",age:24},
 {id:3,name:"Anu",username:"anu06",age:21},
 {id:4,name:"Honey",username:"honey418",age:23},
 {id:5,name:"Asha",username:"asha05",age:20}
];
let table = document.createElement("table");
table.border=2;
["ID","NAME","USERNAME","AGE"].forEach(h=>
{
let th = document.createElement("th");
th.textContent=h;
table.appendChild(th);
}
);

data.forEach(u=>{
  var tr=document.createElement("tr");
  for(let k in u){
    var td=document.createElement("td");
    td.textContent=u[k];
    tr.appendChild(td);
  }
  table.appendChild(tr);
});

document.body.appendChild(table)