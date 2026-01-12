//click

let clicks=()=>document.body.style.background = "teal";
let mOver =()=>document.body.style.background="green";
let mLeave=()=>document.body.style.background="pink";


let keyEvent=(e)=>console.log(e.key);
let enterKey = (e)=>
{
    console.log(e);
    console.log(e.key);
    if(e.key==="Backspace")
    {
        alert();
    }
}


//key or target