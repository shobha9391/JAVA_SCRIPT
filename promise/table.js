let theadData = ["id","name","username","email","address","geo"];
let theadtr = document.getElementById("theadtr");
let tbody =document.getElementById("tbody");

theadData.map(res=>theadtr.innerHTML += `<th>${res}</th>`);

let tableApi = fetch("https://jsonplaceholder.typicode.com/users");
console.log(tableApi);

tableApi.then(res=>res.json()).then(users=>{
    users.slice(0).map(user =>{
        tbody.innerHTML += `<tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.username}</td>
        <td>${user.email}</td>
        <td>${user.address.street},${user.address.suite},
        <br>
        ${user.address.city},${user.address.zipcode}</td>
        <td>Lat:${user.address.geo.lat},Long:${user.address.geo.lng}</td>`
    })
});
tableApi.catch(err=>console.log(err));




