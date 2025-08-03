function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Add AM/PM
  const ampm = hours >= 12 ? 'PM' : 'AM';

  // 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12;

  // Add leading zero
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
  document.getElementById("clock").innerText = timeString;
}

setInterval(updateClock, 1000); // Call every 1 second
updateClock(); // Initial call
