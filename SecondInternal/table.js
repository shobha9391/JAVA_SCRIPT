let users = [
    {id:1,name:"shobha",username:"shobha@123",age:22},
    {id:2,name:"rani",username:"rani@123",age:21},
    {id:3,name:"Asha",username:"asha@123",age:19},
    {id:4,name:"jyothi",username:"jyothi@123",age:18},
    {id:5,name:"Honey",username:"honey@123",age:26}
];
console.log(users);
console.log(Object.keys(users[0]));
let theadData = ["id","name","username","age"];
let tbody = document.getElementById("tbody");
let theadtr = document.getElementById("theadtr");
theadData.map(res=>theadtr.innerHTML+=`<th>${res}</th>`);
users.map(user=>tbody.innerHTML+=`<tr>
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.username}</td>
    <td>${user.age}</td>
    </tr>`)