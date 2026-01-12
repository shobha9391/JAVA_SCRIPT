var container=document.getElementById("container");
var generateCircle=function()
{
var circleElement=document.createElement("div");
container.appendChild(circleElement);
var circleSize=Math.floor(Math.random() *60)+20;
circleElement.style.width=`${circleSize}px`;
circleElement.style.height=`${circleSize}px`;
circleElement.style.border="solid";
circleElement.style.borderRadius="50%";
circleElement.style.position="absolute";
var rvalue=Math.floor(Math.random()*256);
var gvalue=Math.floor(Math.random()*256);
var bvalue=Math.floor(Math.random()*256);
circleElement.style.backgroundColor=`rgb(${rvalue},${gvalue},${bvalue})`;
circleElement.style.top=Math.random()*60+"%";
circleElement.style.left=Math.random()*80+"%";

}