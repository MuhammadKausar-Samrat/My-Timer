const timerr = document.getElementById("timer");
const startt = document.getElementById("start");
const stopp = document.getElementById("stop");
const resett = document.getElementById("reset");


let interval;
let timeLeft = 1500;

function updateTime (){

    let minutes = Math.floor(timeLeft/60);
    let seconds = timeLeft % 60;
    let formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

    timerr.innerHTML = formattedTime;
}