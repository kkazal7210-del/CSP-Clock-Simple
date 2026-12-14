const hr = document.querySelector('#hr');
const min = document.querySelector('#min');
const sec = document.querySelector('#sec')

function updateClock() {
    const now = new Date();

    const hh = now.getHours() % 12;
    const mm = now.getMinutes();
    const ss = now.getSeconds();
    const ms = now.getMilliseconds();

    //degrees calculation

    const secDeg = (ss + ms / 1000) * 6;
    const minDeg = (mm + ss / 60) * 6;
    const hrDeg = (hh + mm / 60) * 30;

    hr.style.transform = `rotate(${hrDeg}deg)`;
    min.style.transform = `rotate(${minDeg}deg)`;
    sec.style.transform = `rotate(${secDeg}deg)`;
}

setInterval(updateClock, 50);
updateClock();
