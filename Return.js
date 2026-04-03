// மாணவர் தரவுத்தளம் (Mock Database)
const studentDB = {
  1001: "Sathish Kumar",
  1002: "Abinaya Sri",
  1003: "Manoj Kumar",
  1004: "Kavitha Raj",
  1005: "Vijay Prakash",
};

const rollInput = document.getElementById("rollNo");
const nameInput = document.getElementById("stuName");
const rollBox = document.getElementById("rollBox");

// 1. Roll Number Search Logic
rollInput.addEventListener("input", function () {
  const val = rollInput.value.trim();
  if (studentDB[val]) {
    nameInput.value = studentDB[val];
    rollBox.style.borderColor = "#2ecc71"; // Success Green
  } else {
    nameInput.value = "";
    rollBox.style.borderColor = "#e2e8f0"; // Normal Gray
  }
});

// 2. Barcode Scanner Logic
let html5QrCode;
function startScanner() {
  const readerElement = document.getElementById("reader");
  readerElement.style.display = "block";

  html5QrCode = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 });
  html5QrCode.render(
    (decodedText) => {
      document.getElementById("bookId").value = decodedText;
      html5QrCode.clear();
      readerElement.style.display = "none";
    },
    (error) => {
      // scan error logic
    },
  );
}

// 3. Calculation & Form Submit
document.getElementById("libraryForm").onsubmit = function (e) {
  e.preventDefault();

  const purchaseDate = new Date(document.getElementById("pDate").value);
  const returnDate = new Date(document.getElementById("rDate").value);

  if (returnDate >= purchaseDate) {
    // நாட்களைக் கணக்கிடுதல்
    const timeDiff = Math.abs(returnDate - purchaseDate);
    const diffDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    // அபராதம் (உதாரணத்திற்கு 7 நாட்களுக்கு மேல் போனால் ஒரு நாளைக்கு ₹5)
    let fine = 0;
    if (diffDays > 7) {
      fine = (diffDays - 7) * 5;
    }

    // முடிவுகளைத் திரையில் காட்டுதல்
    document.getElementById("resDays").innerText = diffDays;
    document.getElementById("resFine").innerText = fine;
    document.getElementById("resultArea").style.display = "block";

    // ஸ்மூத் ஸ்க்ரோல்
    document
      .getElementById("resultArea")
      .scrollIntoView({ behavior: "smooth" });
  } else {
    alert("Return date must be after Purchase date!");
  }
};
