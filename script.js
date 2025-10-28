// 👋 Typewriter Effect (For Title Text)
const text = "Web Developer | Full Stack Developer | Software Engineer";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100); // speed control
  }
}

// Typing Effect
const text = "Web Developer | Full Stack Developer | Software Engineer";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}

// सिर्फ पहली बार load होने पर call करो
window.onload = () => {
  typeEffect();
};

// 🌙 Light / Dark Mode Toggle
const toggleBtn = document.getElementById("toggle-theme");

toggleBtn.addEventListener("click", () => {
  // Toggle class on body
  document.body.classList.toggle("light-mode");

  // Button text change kare
  if (document.body.classList.contains("light-mode")) {
    toggleBtn.textContent = "🌙 Dark Mode";
  } else {
    toggleBtn.textContent = "☀ Light Mode";
  }
});
// 🚀 Smooth Scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});