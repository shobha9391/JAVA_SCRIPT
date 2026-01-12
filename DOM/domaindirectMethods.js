/*var msg = document.getElementById("msg");
console.log(msg);
msg.textContent = "<u>hello everyone!!</u>";
msg.innerHTML = "<u>hello everyone</u>";*/


/*var dateElement = document.getElementById("date");
var timeElement = document.getElementById("time");
var date = new Date();*/


/*console.log(date);
console.log(time);*/

/*
dateElement.textContent=date.toLocaleDateString();
timeElement.textContent=date.toLocaleTimeString();
console.log(dateElement);
console.log(timeElement);*/





/*var dateElement = document.getElementById("date");
console.log(dateElement);
dateElement.textContent = "welcome to date object";
dateElement.innerHTML = "<i>welocme to date object</i>";
var date = new Date();
dateElement.innerHTML = `<u>${date.toLocaleDateString()}</u>`;
var timeElement = document.getElementById("time");
console.log(timeElement);
timeElement.textContent = date.toLocaleTimeString();
var msgElement = document.getElementById("msg");
console.log(msgElement);
msgElement.textContent = "Good morning";
msgElement.innerHTML = `<i>Good morning</i>`;

/*dateElement.style.color = "crimson";
dateElement.style.backgroundColor = "yellow";
document.body.style.backgroundColor="lightblue";*/
                //(or)
/*dateElement.style.cssText = `
         color:crimson;
         background-color:yellow;
         padding : 10px 20px;
         border-radius:10px;
         border-color:black;
         `;

        dateElement.className = "demo";
         dateElement.id = "item";
         document.body.style.backgroundColor = "lightblue";*/

var classElement = document.getElementsByClassName("date");
console.log(classElement);
console.log(classElement[0]);
console.log(classElement[1]);
classElement[0].id = "uniqueDate";
classElement[1].id = "uniqueTime";
var tagElementSpan = document.getElementsByTagName("span");
console.log(tagElementSpan);
var tagElementH2 = document.getElementsByTagName("h2");
console.log(tagElementH2);
tagElementH2[1].style.textAlign = "center";