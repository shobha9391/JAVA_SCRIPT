
let keyEvent=(e)=>console.log(e.key);
let enterKey = (e)=>
{
    console.log(e);
    console.log(e.key);
    if(e.key==="r")
    {
     document.body.style.background = "red";   
    }
    else if(e.key==="g")
    {
       document.body.style.background = "green";
    }
    else if(e.key==="b")
    {
       document.body.style.background = "blue";
    }
}