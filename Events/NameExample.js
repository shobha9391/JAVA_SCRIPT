let msg = document.getElementById("msg");
let msgEvent = (e)=>
{
    if(e.key==="Enter")
    {
        msg.textContent="welcome"+" "+e.target.value
    }
}
function countChar(e)
{
    document.getElementById("count").innerText = e.target.value.length;
}