// --- Simulated Database of Users ---
let usersDB = {
  user1: {
    id: "user1",
    firstName: "John",
    lastName: "Dsouza",
    role: "Student",
    email: "john@student.edu",
    phone: "9876543210",
    address: "5/4, SV Road, Dahisar",
    city: "Mumbai",
    state: "Maharashtra",
    zip: "342251",
    photo: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  },
  user2: {
    id: "user2",
    firstName: "Priya",
    lastName: "Sharma",
    role: "Library Admin",
    email: "admin.priya@library.com",
    phone: "9123456780",
    address: "12, Tech Park, Guindy",
    city: "Chennai",
    state: "Tamil Nadu",
    zip: "600032",
    photo: "https://cdn-icons-png.flaticon.com/512/4140/4140047.png",
  },
  user3: {
    id: "user3",
    firstName: "Arun",
    lastName: "Kumar",
    role: "Librarian",
    email: "arun.lib@college.edu",
    phone: "9988776655",
    address: "Block C, Staff Quarters",
    city: "Bengaluru",
    state: "Karnataka",
    zip: "560001",
    photo: "https://cdn-icons-png.flaticon.com/512/2206/2206368.png",
  },
};

// --- Load Selected User Data into Form ---
function loadUserProfile() {
  const selectedUserId = document.getElementById("userSelect").value;
  const user = usersDB[selectedUserId];

  // Fill Form Inputs
  document.getElementById("userId").value = user.id;
  document.getElementById("firstName").value = user.firstName;
  document.getElementById("lastName").value = user.lastName;
  document.getElementById("email").value = user.email;
  document.getElementById("phone").value = user.phone;
  document.getElementById("address").value = user.address;
  document.getElementById("city").value = user.city;
  document.getElementById("state").value = user.state;
  document.getElementById("zip").value = user.zip;

  // Fill Sidebar UI
  document.getElementById("sidebarName").innerText =
    user.firstName + " " + user.lastName;
  document.getElementById("sidebarRole").innerText = user.role;
  document.getElementById("sidebarAvatar").src = user.photo;
}

// --- Handle Live Image Upload ---
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const newImageUrl = e.target.result;
      document.getElementById("sidebarAvatar").src = newImageUrl;

      const currentUserId = document.getElementById("userId").value;
      usersDB[currentUserId].photo = newImageUrl;
    };
    reader.readAsDataURL(file);
  }
}

// --- Save Form Data back to Database ---
function saveUserProfile(event) {
  event.preventDefault();

  const currentUserId = document.getElementById("userId").value;
  const updatedFirstName = document.getElementById("firstName").value;
  const updatedLastName = document.getElementById("lastName").value;

  // Update Database Object
  usersDB[currentUserId].firstName = updatedFirstName;
  usersDB[currentUserId].lastName = updatedLastName;
  usersDB[currentUserId].phone = document.getElementById("phone").value;
  usersDB[currentUserId].address = document.getElementById("address").value;
  usersDB[currentUserId].city = document.getElementById("city").value;
  usersDB[currentUserId].state = document.getElementById("state").value;
  usersDB[currentUserId].zip = document.getElementById("zip").value;

  // Update Sidebar Name Live
  document.getElementById("sidebarName").innerText =
    updatedFirstName + " " + updatedLastName;

  showToast();
}

function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Initialize on Load
window.onload = loadUserProfile;
