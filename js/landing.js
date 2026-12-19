// language: JavaScript, file: js/landing.js, target: GitHub Pages root
document.getElementById("year").textContent = new Date().getFullYear();

const bgm = document.getElementById("bgm");
const toggle = document.getElementById("bgm-toggle");
const wave = document.getElementById("bgm-wave");
const slash = document.getElementById("bgm-slash");
const STORAGE_KEY = "9hc-bgm-muted";
let muted = localStorage.getItem(STORAGE_KEY) === "1";
let started = false;

function paint() {
  toggle.classList.toggle("playing", started && !muted);
  wave.style.display = muted ? "none" : "inline";
  slash.style.display = muted ? "inline" : "none";
  toggle.setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
}

function start() {
  if (started) return;
  started = true;
  bgm.volume = 0.35;
  bgm.muted = muted;
  bgm.play().catch(() => { started = false; });
  paint();
}

["pointerdown", "keydown", "touchstart"].forEach(evt =>
  window.addEventListener(evt, start, { once: true, passive: true })
);

toggle.addEventListener("click", () => {
  muted = !muted;
  bgm.muted = muted;
  localStorage.setItem(STORAGE_KEY, muted ? "1" : "0");
  if (!started) start();
  else if (!muted) bgm.play().catch(() => {});
  paint();
});

paint();