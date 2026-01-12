var date = new Date();
var spanTag = document.getElementsByTagName("span");

function getCurrentDate()
{
    console.log(date.toLocaleDateString);
    spanTag[0].textContent = date.toLocaleDateString();

}
function getCurrentTime()
{
    spanTag[1].textContent = date.toLocaleTimeString();
    console.log(date.toLocaleTimeString);
}