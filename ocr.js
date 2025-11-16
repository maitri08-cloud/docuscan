import Tesseract from 'tesseract.js';

const imageInput = document.getElementById('imageInput');
const output = document.getElementById('output');

imageInput.addEventListener('change', () => {
  const file = imageInput.files[0];
  if (!file) return;

  output.textContent = 'Scanning... please wait ⏳';

  Tesseract.recognize(
    file,
    'eng', // language
    { logger: m => console.log(m) } // optional: shows progress in console
  ).then(({ data: { text } }) => {
    output.textContent = '📝 Extracted Text:\n' + text;
  }).catch(err => {
    output.textContent = '❌ Error: ' + err.message;
  });
});
