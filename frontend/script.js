const form = document.getElementById('uploadForm');
const resultEl = document.getElementById('result');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const fileInput = document.getElementById('resumeInput');
  if (!fileInput.files[0]) {
    alert('Please choose a file first.');
    return;
  }

  const data = new FormData();
  data.append('resume', fileInput.files[0]);

  // this will error until backend /upload exists – that's okay for now
  try {
    const res = await fetch('/upload', { method: 'POST', body: data });
    const json = await res.json();
    resultEl.textContent = JSON.stringify(json, null, 2);
  } catch (err) {
    resultEl.textContent = 'Backend not wired yet: ' + err.message;
  }
});
