let currentDate = new Date(2023, 9, 1); // Start with October 2023

const calendarDays = document.getElementById("calendarDays");
const monthDisplay = document.getElementById("monthDisplay");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Update Header Text
  monthDisplay.innerText = `${monthNames[month]} ${year}`;

  // Clear previous days
  calendarDays.innerHTML = "";

  // Get first day (0=Sun, 1=Mon...) and days in month
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Convert Sun-Sat to Mon-Sun (Mon=0, Tue=1... Sun=6)
  const startDay = firstDay === 0 ? 6 : firstDay - 1;

  // 1. Add empty slots for previous month
  for (let i = 0; i < startDay; i++) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "day-box border-none opacity-0 pointer-events-none";
    calendarDays.appendChild(emptyDiv);
  }

  // 2. Add actual days of the month
  for (let d = 1; d <= daysInMonth; d++) {
    const dayDiv = document.createElement("div");
    dayDiv.className = "day-box";
    dayDiv.innerText = d;

    // Sample logic: Mark Oct 20 as "Today/Active"
    if (d === 20 && month === 9 && year === 2023) {
      dayDiv.classList.add("today");
    }

    calendarDays.appendChild(dayDiv);
  }
}

function changeMonth(step) {
  currentDate.setMonth(currentDate.getMonth() + step);
  renderCalendar();
}

// Event Listeners for buttons
prevBtn.addEventListener("click", () => changeMonth(-1));
nextBtn.addEventListener("click", () => changeMonth(1));

// Initial Render
document.addEventListener("DOMContentLoaded", renderCalendar);
