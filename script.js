// SIMULATED DATA (replace with YOLO + ESP32 later)

function updateDashboard() {

  let data = {
    status: "WARNING - Elephant Detected",
    distance: 38,
    confidence: "92%",
    yellow: "ON",
    red: "OFF",
    time: new Date().toLocaleTimeString()
  };

  document.getElementById("statusText").innerText = data.status;
  document.getElementById("distance").innerText = data.distance;
  document.getElementById("confidence").innerText = data.confidence;
  document.getElementById("yellowStatus").innerText = data.yellow;
  document.getElementById("redStatus").innerText = data.red;
  document.getElementById("time").innerText = data.time;

  // LOG
  let log = document.createElement("li");
  log.innerText = `Elephant detected at ${data.distance}m`;
  document.getElementById("logList").appendChild(log);
}

setInterval(updateDashboard, 3000);