/* dostonyusupov.com — email assembly, CV button, active nav line. No dependencies. */
(() => {
  // Email: assembled in the browser so it never appears in the HTML source
  document.querySelectorAll('.js-email').forEach(a => {
    const addr = a.dataset.u + '@' + a.dataset.d;
    a.href = 'mailto:' + addr;
    if (a.dataset.show) a.textContent = addr;
  });

  // Download CV: show the button only if the PDF is deployed
  const cv = document.getElementById('cv-btn');
  fetch(cv.getAttribute('href'), { method: 'HEAD' })
    .then(r => { if (r.ok && (r.headers.get('content-type') || '').includes('pdf')) cv.hidden = false; })
    .catch(() => {});

  document.getElementById('year').textContent = new Date().getFullYear();

  // Optional certificate image / verification link: shown only when provided
  document.querySelectorAll('img[data-optional]').forEach(img => {
    const drop = () => img.remove();
    if (img.complete && img.naturalWidth === 0) drop(); else img.addEventListener('error', drop, { once: true });
  });
  document.querySelectorAll('a[data-optional-link]').forEach(a => { if (a.getAttribute('href')) a.hidden = false; });

  // Training: render from data/training.json — newest first, show:false hidden
  const list = document.getElementById('training-list');
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const month = d => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
  fetch('data/training.json')
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(({ training }) => {
      training.filter(t => t.show !== false)
        .sort((a, b) => b.date.localeCompare(a.date))
        .forEach(t => {
          const url = `https://www.udemy.com/certificate/${t.certificate_id}/`;
          const li = el('li', 'course');
          const img = el('img', 'c-thumb');
          img.src = `assets/certs/${t.certificate_id}.webp`;
          img.alt = `Certificate: ${t.title}`;
          img.loading = 'lazy'; img.decoding = 'async'; img.width = 640; img.height = 476;
          img.addEventListener('error', () => img.replaceWith(el('span', 'c-thumb ph', 'Udemy')), { once: true });
          const body = el('div', 'c-body');
          body.append(
            el('h3', 'c-title', t.title),
            (() => { const m = el('p', 'c-meta'); m.append(el('span', null, t.provider), ' · ', el('span', null, `${month(t.date)} · ${t.hours} h`)); return m; })()
          );
          const a = el('a', 'c-link', 'View certificate ↗');
          a.href = url; a.target = '_blank'; a.rel = 'noreferrer noopener';
          body.append(a);
          li.append(img, body);
          list.append(li);
        });
    })
    .catch(() => { list.replaceWith(el('p', 'tech', 'Course certificates are listed on LinkedIn.')); });

  // Active section in the nav
  const links = [...document.querySelectorAll('.nav a')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));
  const pick = () => {
    const line = innerHeight * .35;
    let id = sections[0].id;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) id = s.id;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) id = sections[sections.length - 1].id;
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  };
  let q = false;
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; pick(); }); } }, { passive: true });
  pick();
})();
