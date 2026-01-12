var count =0;
var timer = document.getElementById("time");
timer.textContent = count;
var stopId;
function start()
{
     stopId = setInterval(()=>timer.textContent = count++,1000);
}
function stop()  
{
   
    clearInterval(stopId);
}
function reset()
{
    clearInterval(stopId);
    timer.textContent=0;

}

