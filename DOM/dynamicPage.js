var time = new Date().getHours();
var targetElement = document.getElementById("time");
var container = document.getElementById("container");
console.log(time);
if(time>=0 && time<12 )
{
    targetElement.textContent = "Morning";
    container.style.background = `url(https://tse3.mm.bing.net/th/id/OIP.b3EtIzSlSnbVRhbO773eJAHaEo?pid=Api&P=0&h=180)no-repeat center/cover`;

}
else if(time>=12 && time && time<16)
{
    targetElement.textContent = "afternoon";
    container.style.background = `url(https://tse1.mm.bing.net/th/id/OIP.x_0kXfoAVi2XZjFcbG9B7AHaE8?pid=Api&P=0&h=180)no-repeat center/cover`;
}
else if(time>=16 && time && time<20)
{
    targetElement.textContent = "Evening";
    container.style.background = `url(https://tse4.mm.bing.net/th/id/OIP.ShC-4NBzSDKpMKEBCKk8NgHaEK?pid=Api&P=0&h=180)no-repeat center/cover`;
}
else if(time>=20 && time && time<24)
{
    targetElement.textContent = "Night";
    container.style.background = `url(https://tse1.mm.bing.net/th/id/OIP.wosEn9gwD2TgcZbSyaN77wHaEo?pid=Api&P=0&h=180)no-repeat center/cover`;
}