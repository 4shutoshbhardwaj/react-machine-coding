let startBtn=document.querySelector(".start");
let resetBtn=document.querySelector(".reset");
let hour=document.querySelector(".hour > h1");
let minute=document.querySelector(".minute > h1");
let second=document.querySelector(".second > h1");
let buttons=document.querySelector(".buttons");
let resumeBtn=document.querySelector(".resume");
let pauseBtn=document.querySelector(".pause");

second.style.fontSize = "10rem";
minute.style.fontSize = "10rem";
hour.style.fontSize = "10rem";

let intervalId = null;
let totalSeconds = 0;

resetBtn.addEventListener("click",function(){
    resetTimer();
});

function resetTimer() {
    clearInterval(intervalId);
    intervalId = null;
    resumeBtn.style.display="none";
    pauseBtn.style.display="none";
    startBtn.style.display="block";
    hour.textContent = "00";
    minute.textContent = "00";
    second.textContent = "00";
    totalSeconds = 0;
}

function updateDisplay() {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins=Math.floor(totalSeconds / 60);
    const secs=totalSeconds % 60;
    second.textContent = String(secs).padStart(2, "0");
    minute.textContent = String(mins).padStart(2, "0");
    hour.textContent = String(hrs).padStart(2, "0");
}

resumeBtn.addEventListener("click",function(){
    resumeTimer();
})

function resumeTimer() {
    if(intervalId!==null)return;

    resumeBtn.style.display="none";
    pauseBtn.style.display="block";

    intervalId = setInterval(function(){
        totalSeconds++;
        updateDisplay();
    },1000);
}

pauseBtn.addEventListener("click",function(){
    pauseTimer();
})


function pauseTimer() {
    if(intervalId!==null){
        clearInterval(intervalId);
        intervalId = null;
        pauseBtn.style.display = "none";
        resumeBtn.style.display = "block";
    }
}

function startTimer() {
    console.log("start");
    if(intervalId!==null)return;

    startBtn.style.display = "none";
    pauseBtn.style.display = "block";

    intervalId = setInterval(function(){
        totalSeconds++;
        updateDisplay();
    },1000);
}

startBtn.addEventListener("click",function(){
    startTimer();
})