let cropper;
let croppedCanvas;

// Upload & preview image
document.getElementById('imageInput').addEventListener('change', function(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const preview = document.getElementById('preview');
      preview.src = e.target.result;
      document.getElementById('preview-section').style.display = 'block';

      // Reset old cropper
      if (cropper) cropper.destroy();

      // Initialize Cropper.js
      cropper = new Cropper(preview, {
        aspectRatio: NaN,
        viewMode: 1,
      });
    };
    reader.readAsDataURL(file);
  }
});

// Crop button
document.getElementById('crop-btn').addEventListener('click', function() {
  if (cropper) {
    croppedCanvas = cropper.getCroppedCanvas();
    const preview = document.getElementById('preview');
    preview.src = croppedCanvas.toDataURL();
    cropper.destroy();
    cropper = null;
  }
});

// Extract button
document.getElementById('extract-btn').addEventListener('click', function() {
  const textOutput = document.getElementById('outputText');
  textOutput.value = "Processing...";

  const imageSource = croppedCanvas ? croppedCanvas.toDataURL() : document.getElementById('preview').src;

  Tesseract.recognize(
    imageSource,
    'eng',
    { logger: info => console.log(info) }
  ).then(({ data: { text } }) => {
    textOutput.value = text;
  });
});

// Copy text
document.getElementById('copy-btn').addEventListener('click', function() {
  const text = document.getElementById('outputText');
  text.select();
  document.execCommand('copy');
  alert("Text copied to clipboard!");
});

// Download text
document.getElementById('download-btn').addEventListener('click', function() {
  const text = document.getElementById('outputText').value;
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "extracted_text.txt";
  link.click();
});

// Theme toggle
document.getElementById('theme-toggle').addEventListener('click', function() {
  document.body.classList.toggle("light-mode");
  this.textContent = document.body.classList.contains("light-mode") ? "🌞 Light Mode" : "🌙 Dark Mode";
});
