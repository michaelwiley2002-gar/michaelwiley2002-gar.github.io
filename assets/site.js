// "Copy email" buttons: copy the address and show a short confirmation.
// The mailto links stay, but they do nothing on computers without a mail app.
document.querySelectorAll('.copy-email').forEach(btn => {
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = email; document.body.appendChild(t); t.select();
      document.execCommand('copy'); t.remove();
    }
    btn.textContent = 'Copied!';
    btn.classList.add('done');
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.textContent = label; btn.classList.remove('done'); }, 1800);
  });
});
