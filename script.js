const button = document.getElementById("pause");
const slider = document.getElementById("speed");

// Pause or play every animation
button.addEventListener("click", () => {
  const paused = document.body.classList.toggle("paused");
  button.textContent = paused ? "Play" : "Pause";
});

// Change how many seconds one day-to-night cycle takes
slider.addEventListener("input", () => {
  document.documentElement.style.setProperty("--time", slider.value + "s");
});
