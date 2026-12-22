const timerr = document.getElementById("timer");
const startt = document.getElementById("start");
const stopp = document.getElementById("stop");
const resett = document.getElementById("reset");


let interval;
let timeLeft = 1500;

function updateTimer (){

    let minutes = Math.floor(timeLeft/60);
    let seconds = timeLeft % 60;
    let formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

    timerr.innerHTML = formattedTime;
}

function startTimer() {
  if (interval) return; // Prevent multiple intervals

  interval = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft === 0) {
      clearInterval(interval);
      interval = null;

      alert("Time's up!");

      timeLeft = 1500;
      updateTimer();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(interval);
}
function resetTimer() {
  clearInterval(interval);
  timeLeft = 1500;
  updateTimer();
}

startt.addEventListener("click", startTimer);
stopp.addEventListener("click", stopTimer);
resett.addEventListener("click", resetTimer);
