// --- State ---
let startTime = 0;
let elapsed = 0;
let timerId = null;
let isRunning = false;
let config = { updateIntervalMs: 10, showMilliseconds: true };

// --- DOM references ---
const display = document.getElementById("display");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");
const titleEl = document.getElementById("app-title");

// --- Load config.json (data file read at runtime) ---
async function loadConfig() {
  try {
    const res = await fetch("config.json");
    config = await res.json();
    if (config.appTitle) {
      titleEl.textContent = config.appTitle;
      document.title = config.appTitle;
    }
  } catch (e) {
    console.warn("Could not load config.json, using defaults.");
  }
}

// --- Format milliseconds to HH:MM:SS.ms ---
function formatTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const hours = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSec % 60).padStart(2, "0");
  const centis = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}.${centis}`;
}

function render() {
  display.textContent = formatTime(elapsed);
}

// --- Controls ---
function start() {
  if (isRunning) return;
  isRunning = true;
  startTime = Date.now() - elapsed;
  timerId = setInterval(() => {
    elapsed = Date.now() - startTime;
    render();
  }, config.updateIntervalMs);
}

function pause() {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(timerId);
}

function reset() {
  pause();
  elapsed = 0;
  render();
}

// --- Wire up events ---
startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);

// --- Boot ---
loadConfig().then(render);