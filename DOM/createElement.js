var divTag = document.createElement("div");
var sectionTag = document.createElement("section");
/*document.body.appendChild(divTag);
document.body.appendChild(sectionTag);*/
document.getElementById("root").appendChild(sectionTag)
var imgTag = document.createElement("img");
document.getElementById("root").appendChild(imgTag);
imgTag.src = "https://tse4.mm.bing.net/th/id/OIP.oWScGxjOKVManxowh95M8AHaE8?pid=Api&P=0&h=180";
imgTag.alt="flower";

var anchorTag = document.createElement("a");
root.appendChild(anchorTag);
anchorTag.textContent = "Facebook";
anchorTag.href = "https://www.facebook.com";
anchorTag.target - "_blank";