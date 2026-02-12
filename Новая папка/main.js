

// function updateClock() {
//   const now = new Date();


//   const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
//   const dateStr = now.toLocaleDateString('en-US', options);


//   const timeStr = now.toLocaleTimeString('en-US');


//   document.getElementById('date').textContent = dateStr;
//   document.getElementById('time').textContent = timeStr;
// }

// updateClock();

// setInterval(updateClock, 1000);


const hrs = document.getElementById("hour")
const min = document.getElementById("min")
const sec = document.getElementById("sekund")
const data = document.getElementById("data")
setInterval( ()=>{
const currentYear = new Date();

hrs.innerHTML = currentYear.getHours
min.innerHTML = currentYear.getMinutes
sec.innerHTML = currentYear.getSeconds
data.innerHTML = currentYear.getDate


},1000
)










































































































