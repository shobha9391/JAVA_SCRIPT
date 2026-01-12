setInterval(()=>{
var time = document.getElementById("time");
time.textContent = new Date().toLocaleTimeString();
},1000)
