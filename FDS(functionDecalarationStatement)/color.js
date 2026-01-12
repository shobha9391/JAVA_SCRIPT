var container = document.getElementById("container");
function crimson()
{
    container.style.backgroundColor = "crimson";
    //document.body.style.backgroundColor = "crimson";
}
function teal()
{
    container.style.backgroundColor = "teal";
    //document.body.style.backgroundColor = "teal";
}
function yellow()
{
    container.style.backgroundColor = "yellow";
//document.body.style.backgroundColor = "yellow";
}

function generateRandomBgColor()
{
    var rValue = Math.floor(Math.random()*256);
    var gValue = Math.floor(Math.random()*256);
    var bValue = Math.floor(Math.random()*256);
    document.body.style.backgroundColor = `rgb($(rValue),$(gValue),$(bValue))`;
    
}