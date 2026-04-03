let scanner;

function startScanner() {
  scanner = new Html5Qrcode("reader");

  Html5Qrcode.getCameras()
    .then((devices) => {
      if (devices.length) {
        scanner
          .start(
            devices[0].id,
            {
              fps: 10,
              qrbox: 250,
            },
            (decodedText) => {
              document.getElementById("result").innerText = decodedText;
            },
          )
          .catch((err) => {
            console.error("Scanner start error: ", err);
          });
      } else {
        alert("No cameras found.");
      }
    })
    .catch((err) => {
      console.error("Camera access error: ", err);
    });
}

function stopScanner() {
  if (scanner) {
    scanner
      .stop()
      .then(() => {
        console.log("Scanner stopped");
      })
      .catch((err) => {
        console.error("Scanner stop error: ", err);
      });
  }
}

function submitManual() {
  let code = document.getElementById("manual").value;
  if (code.trim() !== "") {
    document.getElementById("result").innerText = code;
  } else {
    alert("Please enter a code");
  }
}
