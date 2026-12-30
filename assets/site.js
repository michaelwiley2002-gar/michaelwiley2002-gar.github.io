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

// Media beside text (.text-fig.auto): size the media so it spans the same height
// as the text, with as little white space above/below as possible.
// 1) Try widths from 30% to 55% of the row and keep the one where the uncropped
//    media + caption height best matches the text height.
// 2) If the media is still taller than the text, crop it (object-fit: cover)
//    toward the text height, but only as far as data-max-ar allows, so the
//    whole subject stays in frame. No data-max-ar = never cropped.
(function () {
  function ratio(m) {
    var w = m.naturalWidth || m.videoWidth || +m.getAttribute('width') || 0;
    var h = m.naturalHeight || m.videoHeight || +m.getAttribute('height') || 0;
    return w && h ? w / h : 0;
  }
  function fit() {
    document.querySelectorAll('.text-fig.auto').forEach(function (row) {
      var text = row.firstElementChild, fig = row.querySelector('figure'),
          m = fig && fig.querySelector('img, video');
      if (!text || !m) return;
      // Size unknown until the file loads (lazy images): wait, never guess a crop.
      if (!ratio(m)) { row.style.gridTemplateColumns = ''; m.style.height = ''; m.style.objectFit = ''; return; }
      if (window.innerWidth <= 640) {
        row.style.gridTemplateColumns = ''; m.style.height = ''; m.style.objectFit = ''; return;
      }
      // data-max-ar: widest crop (w/h) that still shows the whole subject;
      // without it the media is never cropped. data-pos: object-position.
      var maxAr = parseFloat(m.getAttribute('data-max-ar')) || 0;
      // data-min-ar: narrowest crop (w/h) allowed, for wide photos beside long text.
      var minAr = parseFloat(m.getAttribute('data-min-ar')) || 0;
      if (m.getAttribute('data-pos')) m.style.objectPosition = m.getAttribute('data-pos');
      var W = row.clientWidth, gap = parseFloat(getComputedStyle(row).columnGap) || 24,
          ar = ratio(m), tallAr = minAr && minAr < ar ? minAr : ar, cap = fig.querySelector('figcaption'), best = null;
      m.style.width = '100%'; m.style.objectFit = 'cover';
      for (var f = 0.30; f <= 0.551; f += 0.025) {
        var w = Math.round(W * f);
        row.style.gridTemplateColumns = 'minmax(0,1fr) ' + w + 'px';
        m.style.height = Math.round(w / tallAr) + 'px';
        var th = text.getBoundingClientRect().height,
            fh = fig.getBoundingClientRect().height,
            d = Math.abs(fh - th);
        if (!best || d < best.d) best = { w: w, d: d, th: th, fh: fh };
      }
      var capH = cap ? cap.getBoundingClientRect().height + 6 : 0;
      row.style.gridTemplateColumns = 'minmax(0,1fr) ' + best.w + 'px';
      var natural = best.w / tallAr,
          target = text.getBoundingClientRect().height - capH;
      var minH = maxAr ? best.w / Math.max(maxAr, ar) : natural;
      m.style.height = Math.round(Math.max(minH, Math.min(natural, target))) + 'px';
    });
  }
  var t; function soon() { clearTimeout(t); t = setTimeout(fit, 50); }
  window.addEventListener('load', fit);
  window.addEventListener('resize', soon);
  document.addEventListener('DOMContentLoaded', fit);
  document.addEventListener('loadedmetadata', soon, true);
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') soon(); }, true);
})();
