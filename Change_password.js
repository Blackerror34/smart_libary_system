// Toggle password visibility function
function togglePassword(inputId) {
  const inputField = document.getElementById(inputId);

  if (inputField.type === "password") {
    inputField.type = "text";
  } else {
    inputField.type = "password";
  }
}

// Basic validation function
function handlePasswordUpdate(event) {
  event.preventDefault(); // Prevents page reload

  const newPwd = document.getElementById("new-pwd").value;
  const confirmPwd = document.getElementById("confirm-pwd").value;

  if (newPwd !== confirmPwd) {
    alert("Passwords do not match! Please try again.");
  } else {
    alert("Password Successfully Updated!");
    // You can add code here to redirect the user or send data to server
  }
}
