let input = document.querySelector("input");
let emptyField = () => input.value="";
let getValue = e => input.value+= e.target.innerHTML;
let result = ()=>input.value = eval(input.value);

/*let getValue = (e)=> 
    {
    console.log(e);
    console.log(e.target);
    console.log(e.target.innerHTMl);
    //input.value = input.value +e.target.innerHTML
    input.value+=target.innerHTMl

}*/