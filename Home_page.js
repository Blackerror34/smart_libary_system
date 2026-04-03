// --- Tailwind Custom Color Injection (If needed outside HTML) ---
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        heading: ["Montserrat", "sans-serif"],
      },
      colors: {
        brand: {
          600: "#2563eb",
          hero: "#2A5AC9",
        },
        accent: "#10b981",
      },
    },
  },
};

// --- Mobile Menu Toggle ---
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  if (mobileMenu.style.maxHeight) {
    closeMobileMenu();
  } else {
    mobileMenu.style.maxHeight = mobileMenu.scrollHeight + "px";
    menuIcon.classList.replace("fa-bars", "fa-times");
  }
});

function closeMobileMenu() {
  if (mobileMenu.style.maxHeight) {
    mobileMenu.style.maxHeight = null;
    menuIcon.classList.replace("fa-times", "fa-bars");
  }
}

// --- Chatbot Logic ---
function toggleChat() {
  const chatWindow = document.getElementById("chatWindow");
  chatWindow.classList.toggle("active");
  closeMobileMenu();
}

function sendChat() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  if (!message) return;

  const chatBody = document.getElementById("chatBody");
  chatBody.innerHTML += `<div class="bg-brand-600 text-white p-3 rounded-xl self-end max-w-[85%] rounded-tr-none shadow-sm">${message}</div>`;
  input.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;

  setTimeout(() => {
    chatBody.innerHTML += `<div class="bg-white border border-slate-200 text-slate-700 p-3 rounded-xl self-start max-w-[85%] rounded-tl-none shadow-sm">I'm an AI demo! Soon, I'll be connected to answer: "${message}"</div>`;
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1000);
}

// --- ID Scanner Logic ---
let scanStream = null;

async function openScanner() {
  closeMobileMenu();
  const modal = document.getElementById("scanModal");
  const video = document.getElementById("scanVideo");
  const scanText = document.getElementById("scanText");

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  scanText.innerText = "Align ID Card within frame";

  try {
    scanStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
    });
    video.srcObject = scanStream;

    setTimeout(() => {
      if (!scanStream) return;
      scanText.innerText = "✅ Biometric ID Verified!";
      scanText.classList.add("text-green-400");
      setTimeout(() => {
        closeScanner();
        alert("ID verified! Proceeding to Dashboard...");
      }, 1500);
    }, 3500);
  } catch (err) {
    scanText.innerText = "⚠️ Camera Access Denied";
    scanText.classList.add("text-red-400");
  }
}

function closeScanner() {
  const modal = document.getElementById("scanModal");
  if (scanStream) {
    scanStream.getTracks().forEach((track) => track.stop());
    scanStream = null;
  }
  document.getElementById("scanVideo").srcObject = null;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}
