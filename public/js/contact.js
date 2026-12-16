const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const pageLoadTime = performance.now();

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';
  const honeypot = document.querySelector("#honeypot");
  const submitTime = performance.now();
  const elapsedMs = submitTime - pageLoadTime;
  const elapsedSeconds = (elapsedMs / 1000).toFixed(2);
  if (honeypot.value.length > 0 || elapsedSeconds < 3) {
    console.log("Honeypot triggered.");
    console.log(`Time to submit the form: ${elapsedSeconds} seconds`);
    button.disabled = true;
    statusEl.textContent = "Thanks, we'll be in touch.";
    statusEl.classList.add('form-status--success');
    return;
  }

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