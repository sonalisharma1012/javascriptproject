// ===================
// Day 1: JavaScript Setup
// ===================
console.log("JavaScript Connected Successfully!");

// ===================
// Day 2: DOM Manipulation
// ===================
const title = document.getElementById("title");
title.style.color = "blue";
title.textContent = "JavaScript Interactive Project";

// ===================
// Day 3: Event Handling
// ===================
const clickBtn = document.getElementById("clickBtn");

clickBtn.addEventListener("click", () => {
  alert("Button Clicked!");
});

clickBtn.addEventListener("mouseover", () => {
  clickBtn.style.backgroundColor = "green";
});

clickBtn.addEventListener("mouseout", () => {
  clickBtn.style.backgroundColor = "";
});

// ===================
// Day 4: Form Validation
// ===================
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";

  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required";
    valid = false;
  }

  if (!email.includes("@")) {
    document.getElementById("emailError").textContent = "Enter a valid email";
    valid = false;
  }

  if (valid) {
    alert("Form Submitted Successfully!");
    form.reset();
  }
});

// ===================
// Day 5 & 6: Dark Mode + Local Storage
// ===================
const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// Load theme from localStorage
window.onload = () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
};

// ===================
// Day 7: Testing & Debugging
// ===================
// All features tested and working correctly
