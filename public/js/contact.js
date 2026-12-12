const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

// Honeypot field for spam prevention
form.addEventListener('submit', (event) => {
  const honeypotInput = document.querySelector("#honeypot");
  if (honeypotInput && honeypotInput.value.trim() !== '') {
    event.preventDefault();
    return ("Thanks, we'll be in touch.");
  }
});

// Timestamp field for form load time
form.addEventListener('submit', (event) => {
const loadedAtField = document.querySelector("#form-loaded-at");
loadedAtField.value = Date.now();
const elapsedMs = Date.now() - Number('#formLoadedAt');
  if (!Number.isFinite('#formLoadedAt') || elapsedMs < 3000) {
    event.preventDefault();
    return ("Thanks, we'll be in touch.");
  };
});


form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  const data = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.error || 'Something went wrong.');
    }

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
    statusEl.classList.add('form-status--error');
  } finally {
    button.disabled = false;
  }
});
