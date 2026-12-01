(() => {
  const form = document.querySelector('form[name="company-submission"]');
  if (!form) return;
  const button = form.querySelector('[type="submit"]');
  const status = form.querySelector('.map-submit-status');
  let pending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    if (['localhost', '127.0.0.1'].includes(location.hostname)) {
      status.hidden = false;
      status.textContent = 'Submissions are available on the live website. This is a local preview.';
      return;
    }
    pending = true;
    button.disabled = true;
    button.textContent = 'Submitting…';
    form.setAttribute('aria-busy', 'true');
    status.hidden = false;
    status.textContent = 'Sending your company details…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Submission failed');
      window.location.assign(form.action);
    } catch (error) {
      status.textContent = error.name === 'AbortError'
        ? 'We couldn’t confirm receipt in time. Your entries are still here. Please contact support@trust.med before retrying to avoid a duplicate submission.'
        : 'We couldn’t confirm your submission. Your entries are still here. Please try again or contact support@trust.med.';
      pending = false;
      button.disabled = false;
      button.textContent = 'Submit for review';
      form.removeAttribute('aria-busy');
    } finally {
      clearTimeout(timeout);
    }
  });
})();
