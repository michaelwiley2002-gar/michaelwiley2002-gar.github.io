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

// Size media beside text so it matches the text block's height (.text-fig.auto).
(function () {
  function fit() {
    document.querySelectorAll('.text-fig.auto').forEach(function (row) {
      var text = row.firstElementChild, m = row.querySelector('figure img, figure video');
      if (!text || !m) return;
      if (window.innerWidth <= 640) { m.style.height = ''; return; }
      // text height depends on the media width, so settle it in a few passes
      for (var i = 0; i < 6; i++) {
        var h = Math.max(240, Math.min(Math.round(text.getBoundingClientRect().height), 460));
        if (m.style.height === h + 'px') break;
        m.style.height = h + 'px';
      }
    });
  }
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
  document.addEventListener('DOMContentLoaded', fit);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(document.documentElement);
})();
