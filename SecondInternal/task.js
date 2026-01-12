setInterval(() => {
    let hours = Math.floor(time / 3600);
    let minutes = Math.floor((time % 3600) / 60);
    let seconds = time % 60;
    document.getElementById("time").textContent =`${hours}:${minutes}:${seconds}`;
    time--;
}, 1000);
let time =8*60*60; 

