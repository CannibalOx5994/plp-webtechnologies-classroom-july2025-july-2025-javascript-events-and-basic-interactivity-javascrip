// ===========================================
// Part 1: Event Handling
// ===========================================

const hoverBtn = document.getElementById("hoverBtn");
const hoverMessage = document.getElementById("hoverMessage");

// Click event
hoverBtn.addEventListener("click", () => {
  hoverMessage.textContent = "Button clicked!";
});

// Mouseover event
hoverBtn.addEventListener("mouseover", () => {
  hoverMessage.textContent = "You hovered over me!";
});

// Keyboard input event
const liveInput = document.getElementById("liveInput");
const liveOutput = document.getElementById("liveOutput");

liveInput.addEventListener("keyup", (event) => {
  liveOutput.textContent = `You typed: ${event.target.value}`;
});

// ===========================================
// Part 2: Interactive Features
// ===========================================

// Light/Dark Mode Toggle
const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Counter game
let counter = 0;
const counterValue = document.getElementById("counterValue");

document.getElementById("incrementBtn").addEventListener("click", () => {
  counter++;
  counterValue.textContent = counter;
});

document.getElementById("resetBtn").addEventListener("click", () => {
  counter = 0;
  counterValue.textContent = counter;
});

// Collapsible FAQ section
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    answer.classList.toggle("hidden");
  });
});

// ===========================================
//  Part 3: Form Validation
// ===========================================

const form = document.getElementById("signupForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const passwordField = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formSuccess = document.getElementById("formSuccess");

// Helper: validate email with regex
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Handle form submission
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop page reload
  let valid = true;

  // Reset messages
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  formSuccess.textContent = "";

  // Validate name
  if (nameField.value.trim() === "") {
    nameError.textContent = "Name is required.";
    valid = false;
  }

  // Validate email
  if (!isValidEmail(emailField.value.trim())) {
    emailError.textContent = "Enter a valid email.";
    valid = false;
  }

  // Validate password
  if (passwordField.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  }

  // If all fields are valid
  if (valid) {
    formSuccess.textContent = "Form submitted successfully! ";
    form.reset();
  }
});
