// Toggle between Login and Forgot Password screens
function showForgotPassword(event) {
  event.preventDefault();
  document.getElementById("login-section").style.display = "none";
  document.getElementById("forgot-password-section").style.display = "flex";
}

function showLogin(event) {
  event.preventDefault();
  document.getElementById("forgot-password-section").style.display = "none";
  document.getElementById("login-section").style.display = "flex";
}

// Role Switcher Logic
function switchRole(role, element) {
  document
    .querySelectorAll(".role-btn")
    .forEach((btn) => btn.classList.remove("active"));
  element.classList.add("active");

  if (role === "student") {
    document.getElementById("form-title").innerText = "Student Login";
    document.getElementById("login-avatar").src =
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
  } else {
    document.getElementById("form-title").innerText = "Admin Login";
    document.getElementById("login-avatar").src =
      "https://cdn-icons-png.flaticon.com/512/2206/2206368.png";
  }
}

// Alerts for Form submissions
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
    showLogin(event); // Go back to login after success
  }
}

// Face Scan Logic
let stream = null;
async function startFaceLogin() {
  const modal = document.getElementById("face-modal");
  const video = document.getElementById("webcam");
  const titleText = document.getElementById("scan-title");
  const detailsText = document.getElementById("scan-details");

  modal.style.display = "flex";
  titleText.innerText = "Accessing Camera...";
  titleText.style.color = "#fff";

  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;

    setTimeout(() => {
      if (!stream) return;
      titleText.innerText = "Scanning Face...";
      detailsText.innerText = "Mapping biometric points...";
    }, 1000);

    setTimeout(() => {
      if (!stream) return;
      titleText.innerText = "Match Found!";
      titleText.style.color = "#2ecc71";
      detailsText.innerText = "Logging you in...";

      setTimeout(() => {
        stopFaceLogin();
        alert("Face ID Verified! Welcome.");
      }, 1000);
    }, 3500);
  } catch (err) {
    titleText.innerText = "Camera Blocked";
    titleText.style.color = "#e74c3c";
    detailsText.innerText = "Please allow camera access.";
  }
}

function stopFaceLogin() {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
  }
  document.getElementById("webcam").srcObject = null;
  document.getElementById("face-modal").style.display = "none";
}
