import './style.css'
import { SystemEvent } from './SystemEvent'

let events = [["info", "Rendszer indítása", new Date("2025-11-01")], 
["warn", "Magas memóriahasználat", new Date("2025-11-02")], 
["error", "Adatbázis kapcsolat megszakadt", new Date("2025-11-02")],
["info", "Felhasználói bejelentkezés sikeres", new Date("2025-11-02")],
["warn", "CPU terhelés kritikus szinten", new Date("2025-11-03")]];

function displayEvents(events) {
  const logDiv = document.getElementById("log");
  console.log(events);
  logDiv.innerHTML = "";
  for (let i = 0; i < events.length; i++) {
    console.log(events[i][0] + " " + events[i][1] + " " + events[i][2])
    let event = new SystemEvent(events[i][0], events[i][1], events[i][2]);
    console.log(event)
    const eventP = document.createElement("p");
    eventP.textContent = event.toString();
    switch (event.type) {
      case "info":
        eventP.style.color = "green";
        break;
      case "warn":
        eventP.style.color = "yellow";
        break;
      case "error":
        eventP.style.color = "red";
        break;
      default:
        break;
    }
    logDiv.appendChild(eventP)
  }
}

document.getElementById("inputForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let type = document.getElementById("types").value;
  let description = document.getElementById("descriptions").value;
  let today = new Date();
  console.log(type + " " + description + " " + today);
  events.push([type, description, today]);
  console.log(events);
  displayEvents(events);
})

document.addEventListener("DOMContentLoaded", () => {
  displayEvents(events);
})