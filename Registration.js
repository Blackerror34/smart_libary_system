const courses = {
  eng: [
    "B.E. Civil Engineering",
    "B.E. Environmental Engineering",
    "B.E. Geoinformatics Engineering",
    "B.E. Agriculture Engineering",
    "B.E. Aeronautical Engineering",
    "B.E. Automobile Engineering",
    "B.E. Mechanical Engineering",
    "B.E. Materials Science and Engineering",
    "B.E. Manufacturing Engineering",
    "B.E. Production Engineering",
    "B.E. Industrial Engineering",
    "B.E. Industrial Engineering and Management",
    "B.E. Marine Engineering",
    "B.E. Mechatronics Engineering",
    "B.E. Mechanical and Automation Engineering",
    "B.E. Robotics and Automation",
    "B.E. Mechanical Engineering (Sandwich)",
    "B.E. Aerospace Engineering",
    "B.E. Electrical and Electronics Engineering",
    "B.E. Electronics and Instrumentation Engineering",
    "B.E. Instrumentation and Control Engineering",
    "B.E. Electronics and Communication Engineering",
    "B.E. Computer Science and Engineering",
    "B.Tech. Information Technology",
    "B.E. Biomedical Engineering",
    "B.E. Medical Electronics",
    "B.E. Computer and Communication Engineering",
    "B.E. Electronics and Telecommunication Engineering",
    "B.Tech. Chemical Engineering",
    "B.Tech. Chemical and Electrochemical Engineering",
    "B.Tech. Petroleum Engineering",
    "B.Tech. Petrochemical Technology",
    "B.E. Petrochemical Engineering",
    "B.Tech. Biotechnology",
    "B.Tech. Pharmaceutical Technology",
    "B.Tech. Food Technology",
    "B.Tech. Polymer Technology",
    "B.Tech. Plastics Technology",
    "B.Tech.Textile Technology",
    "B.Tech. Fashion Technology",
    "B.Tech. Textile Chemistry",
    "B.Tech. Handloom and Textile Technology",
    "B. Arch",
  ],
  sci: [
    "B.Sc. Mathematics",
    "B.Sc. Mathematics with CA",
    "B.Sc. Applied Mathematics",
    "B.Sc. Statistics",
    "B.Sc. Physics",
    "B.Sc. Physics with Material Science",
    "B.Sc. Physics with Nano-Technology",
    "B.Sc. Physics with C.A.",
    "B.Sc. Plant Biology / Botany",
    "B.Sc. Chemistry",
    "B.Sc. Chemistry with Nanotechnology",
    "B.Sc. Industrial Chemistry",
    "B.Sc. Biochemistry",
    "B.Sc. Biochemistry with Nanotechnology",
    "B.Sc. Pharmaceutical Chemistry",
    "B.Sc. Polymer Technology",
    "B.C.A.",
    "B.Sc. Computer Science",
    "B.Sc. Computer Science and Applications",
    "B.Sc. Information Technology",
    "B.Sc. Software Systems",
    "B.Sc. Computer Technology",
    "B.Sc. Multimedia & Web Technology",
    "B.Sc. Clinical Laboratory Technology",
    "B.Sc. Electronics",
    "B.Sc. Electronics & Communication System",
    "B.Sc. Biotechnology",
    "B.Sc. Interior Design",
    "B.Sc. Microbiology",
    "B.Sc. Geography",
    "B.Sc. Advanced Zoology",
    "B.Sc. Zoology",
    "B.Sc. Costume Design and Fashion",
    "B.Sc. Apparel Fashion Designing",
    "B.Sc. Nutrition & Dietetics",
    "B.Sc. Food Science & Nutrition",
    "B.Sc. Catering Science & Hotel Management",
    "B.Sc. Visual Communication",
  ],
  mgt: [
    "B.B.A.",
    "B.B.A. with C.A.",
    "B.B.A. International Business",
    "B.B.A. Retail Management",
    "B.B.A. Service Management",
    "B.B.A. Information Systems",
    "B.B.A. Banking",
    "B.B.A. Marketing Management",
    "B.B.A. Financial Management",
  ],
  com: [
    "B.Com.",
    "B.Com. C.A.",
    "B.Com. E-Commerce",
    "B.Com. Corporate Secretaryship",
    "B.Com. Information Technology",
    "B.Com – PA",
    "B.Com International Business",
    "B.Com - Finance",
  ],
  art: [
    "B.A. Tamil Literature",
    "B.A. English Language & Literature",
    "B.A. History",
    "B.A. Economics",
    "B.A. Defence and Strategic Studies",
  ],
};

const countries = [
  { n: "India", c: "+91" },
  { n: "Philippines", c: "+63" },
  { n: "USA", c: "+1" },
  { n: "UK", c: "+44" },
  { n: "UAE", c: "+971" },
  { n: "Malaysia", c: "+60" },
  { n: "Singapore", c: "+65" },
  { n: "Sri Lanka", c: "+94" },
  { n: "Australia", c: "+61" },
  { n: "Canada", c: "+1" },
  { n: "Saudi Arabia", c: "+966" },
  { n: "Germany", c: "+49" },
  { n: "France", c: "+33" },
];

window.onload = () => {
  const cSel = document.getElementById("country_list");
  countries.forEach((x) => cSel.add(new Option(`${x.n} (${x.c})`, x.c)));
  setDial();
};

function setDial() {
  document.getElementById("dial_code").value =
    document.getElementById("country_list").value;
}

function loadCourses() {
  const cat = document.getElementById("cat_sel").value;
  const cSel = document.getElementById("course_sel");
  cSel.innerHTML = '<option value="">-- Select Course --</option>';
  if (cat && courses[cat])
    courses[cat].forEach((c) => cSel.add(new Option(c, c)));
}

function readImg(input, id) {
  if (input.files && input.files[0]) {
    const r = new FileReader();
    r.onload = (e) => (document.getElementById(id).src = e.target.result);
    r.readAsDataURL(input.files[0]);
  }
}

function readID(input) {
  if (input.files && input.files[0]) {
    const url = URL.createObjectURL(input.files[0]);
    document.getElementById("id_ui").innerHTML =
      `<img src="${url}" style="width:100%; height:75px; object-fit:contain; border-radius:10px;">`;
  }
}

let phoneOk = false,
  faceOk = false;

function sendOTP() {
  if (!document.getElementById("mobile").value)
    return alert("Enter Phone Number!");
  document.getElementById("otp_area").style.display = "flex";
  alert("OTP Code 1234 sent!");
}

function verifyOTP() {
  if (document.getElementById("otp_val").value === "1234") {
    phoneOk = true;
    document.getElementById("otp_area").style.display = "none";
    document.getElementById("v_badge").style.display = "block";
  } else alert("Wrong OTP!");
}

function openFaceScan() {
  document.getElementById("fModal").style.display = "flex";
  navigator.mediaDevices
    .getUserMedia({ video: true })
    .then((s) => {
      document.getElementById("web").srcObject = s;
      setTimeout(
        () =>
          (document.getElementById("st_txt").innerText =
            "Analyzing Facial Geometry..."),
        2000,
      );
      setTimeout(() => {
        faceOk = true;
        document.getElementById("face_badge").style.display = "block";
        alert("Face Scan Successful!");
        closeFace();
      }, 5000);
    })
    .catch(() => {
      alert("Camera Permission Denied!");
      closeFace();
    });
}

function closeFace() {
  const v = document.getElementById("web");
  if (v.srcObject) v.srcObject.getTracks().forEach((t) => t.stop());
  document.getElementById("fModal").style.display = "none";
}

function handleRegistration(e) {
  e.preventDefault();
  const p1 = document.getElementById("p1").value,
    p2 = document.getElementById("p2").value;
  if (p1 !== p2) return alert("Passwords do not match!");
  if (!phoneOk) return alert("Please verify Phone via OTP!");
  if (!faceOk) return alert("Face registration is mandatory!");
  alert("CONGRATULATIONS! Your Account has been created.");
  location.reload();
}
