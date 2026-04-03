// Navigation: Show specific section and hide others
function showSection(sectionId, event) {
  if (event) event.preventDefault();
  document.getElementById("login-section").style.display = "none";
  document.getElementById("forgot-password-section").style.display = "none";
  document.getElementById("signup-section").style.display = "none";

  // Show the requested section
  document.getElementById(sectionId).style.display = "flex";
}

// --- LOGIN SPECIFIC JS ---
function switchLoginRole(role, element) {
  let buttons = document
    .getElementById("login-section")
    .querySelectorAll(".role-btn");
  buttons.forEach((btn) => btn.classList.remove("active"));
  element.classList.add("active");

  document.getElementById("login-role-input").value = role;
  let avatarImg = document.getElementById("login-avatar");

  if (role === "student") {
    document.getElementById("login-form-title").innerText = "Student Login";
    document.getElementById("login-submit-btn").innerText =
      "Open Student Portal";
    avatarImg.src = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
  } else if (role === "admin") {
    document.getElementById("login-form-title").innerText = "Admin Login";
    document.getElementById("login-submit-btn").innerText =
      "Open Admin Dashboard";
    avatarImg.src = "https://cdn-icons-png.flaticon.com/512/2206/2206368.png";
  }
}

function requestOTP(event) {
  event.preventDefault();
  let loginId = document.getElementById("login-id").value;
  if (loginId === "") {
    alert("Please enter your Mobile Number or Email to get an OTP.");
  } else {
    alert("OTP sent to " + loginId + "!");
  }
}

function sendResetLink(event) {
  event.preventDefault();
  let recoveryId = document.getElementById("recovery-id").value;
  if (recoveryId !== "") {
    alert("A password reset link/OTP has been sent to: " + recoveryId);
    showSection("login-section", event);
  }
}

// --- SIGNUP SPECIFIC JS ---
function switchSignupRole(role, element) {
  let buttons = document
    .getElementById("signup-section")
    .querySelectorAll(".role-btn");
  buttons.forEach((btn) => btn.classList.remove("active"));
  element.classList.add("active");

  document.getElementById("signup-role-input").value = role;

  let studentRows = document.querySelectorAll(".student-only");
  let rollInput = document.getElementById("rollnumber");
  let courseInput = document.getElementById("course");
  let deptInput = document.getElementById("department");
  let photoLabel = document.getElementById("photo-label");

  if (role === "student") {
    document.getElementById("signup-form-title").innerText = "Student Signup";
    document.getElementById("signup-submit-btn").innerText =
      "Create Student Account";
    photoLabel.innerText = "Upload Student Photo";

    studentRows.forEach(
      (row) => (row.style.display = window.innerWidth > 850 ? "flex" : "block"),
    );
    rollInput.required = true;
    courseInput.required = true;
    deptInput.required = true;
  } else if (role === "admin") {
    document.getElementById("signup-form-title").innerText = "Admin Signup";
    document.getElementById("signup-submit-btn").innerText =
      "Create Admin Account";
    photoLabel.innerText = "Upload Admin Photo";

    studentRows.forEach((row) => (row.style.display = "none"));
    rollInput.required = false;
    courseInput.required = false;
    deptInput.required = false;
  }
}

// Populate Countries
const countries = [
  { name: "Australia", code: "+61" },
  { name: "Canada", code: "+1" },
  { name: "France", code: "+33" },
  { name: "Germany", code: "+49" },
  { name: "India", code: "+91" },
  { name: "Japan", code: "+81" },
  { name: "Singapore", code: "+65" },
  { name: "UK", code: "+44" },
  { name: "USA", code: "+1" },
];

const countrySelect = document.getElementById("country");
const countryCodeInput = document.getElementById("country-code");

countries.forEach((c) => {
  let option = document.createElement("option");
  option.value = c.name;
  option.textContent = c.name;
  if (c.name === "India") option.selected = true;
  countrySelect.appendChild(option);
});

countrySelect.addEventListener("change", function () {
  const selectedCountry = countries.find((c) => c.name === this.value);
  if (selectedCountry) countryCodeInput.value = selectedCountry.code;
});

// Populate Languages
const languages = [
  "English",
  "Tamil",
  "Hindi",
  "French",
  "German",
  "Spanish",
  "Chinese",
];
const languageSelect = document.getElementById("language");
languages.forEach((lang) => {
  let option = document.createElement("option");
  option.value = lang.toLowerCase();
  option.textContent = lang;
  languageSelect.appendChild(option);
});

// Signup Form Validation
function validateSignupForm(event) {
  let password = document.getElementById("signup-password").value;
  let confirmPassword = document.getElementById(
    "signup-confirm-password",
  ).value;
  let errorMsg = document.getElementById("signup-error-msg");

  if (password !== confirmPassword) {
    errorMsg.style.display = "block";
    event.preventDefault();
    return false;
  } else {
    errorMsg.style.display = "none";
    alert("Account Created Successfully!");
    return true;
  }
}

// Responsive adjustments
window.addEventListener("resize", () => {
  let role = document.getElementById("signup-role-input").value;
  if (
    role === "student" &&
    document.getElementById("signup-section").style.display !== "none"
  ) {
    let studentRows = document.querySelectorAll(".student-only");
    studentRows.forEach(
      (row) => (row.style.display = window.innerWidth > 850 ? "flex" : "block"),
    );
  }
});
