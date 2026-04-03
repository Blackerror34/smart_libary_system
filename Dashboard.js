// 1. Sidebar Toggle for Mobile
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}

// 2. Voice Search Feature
function startVoiceSearch() {
  const micBtn = document.getElementById("micBtn");
  const searchInput = document.getElementById("searchInput");

  if (!("webkitSpeechRecognition" in window)) {
    alert("Sorry, your browser does not support voice search.");
    return;
  }

  const recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onstart = () => {
    micBtn.classList.add("recording");
    searchInput.placeholder = "Listening...";
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    searchInput.value = transcript;
    micBtn.classList.remove("recording");
    searchInput.placeholder = "Search (Voice enabled)...";
    // Optional: Trigger search function here
    console.log("Voice Search Result: ", transcript);
  };

  recognition.onerror = () => {
    micBtn.classList.remove("recording");
    searchInput.placeholder = "Search (Voice enabled)...";
  };

  recognition.onend = () => {
    micBtn.classList.remove("recording");
  };
}

// 3. Sub Menu Logic
function toggleSubMenu(id, element) {
  const menu = document.getElementById(id);
  const icon = element.querySelector(".chevron-icon");

  // Close other open sub-menus
  document.querySelectorAll(".sub-menu").forEach((m) => {
    if (m.id !== id) {
      m.classList.remove("show");
      const otherIcon = m.previousElementSibling.querySelector(".chevron-icon");
      if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
    }
  });

  // Toggle current sub-menu
  menu.classList.toggle("show");
  icon.style.transform = menu.classList.contains("show")
    ? "rotate(180deg)"
    : "rotate(0deg)";
}
