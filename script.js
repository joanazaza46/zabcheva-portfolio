(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  function setTheme(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem('yz-theme', theme); } catch (e) {}
    if (themeButton) {
      const label = themeButton.querySelector('.theme-label');
      if (label) label.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
      themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }
  setTheme(root.dataset.theme || 'light');
  themeButton?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('[data-email-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const email = button.dataset.emailCopy;
      try {
        await navigator.clipboard.writeText(email);
        const span = button.querySelector('span');
        if (span) { const old = span.textContent; span.textContent = 'COPIED ✓'; setTimeout(() => span.textContent = old, 1600); }
      } catch (e) { window.location.href = `mailto:${email}`; }
    });
  });

  // Hover previews: play muted while the pointer is over the thumbnail.
  document.querySelectorAll('[data-video-card]').forEach(card => {
    const button = card.querySelector('[data-open-video]');
    const preview = card.querySelector('.hover-video');
    if (!button || !preview) return;
    button.addEventListener('pointerenter', () => {
      preview.play().then(() => button.classList.add('is-playing')).catch(() => {});
    });
    button.addEventListener('pointerleave', () => {
      preview.pause(); preview.currentTime = 0; button.classList.remove('is-playing');
    });
    button.addEventListener('focus', () => {});
    button.addEventListener('click', () => openModal(preview.querySelector('source')?.src));
  });

  const modal = document.getElementById('video-modal');
  const player = document.getElementById('modal-player');
  function openModal(src) {
    if (!modal || !player || !src) return;
    player.src = src; modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    player.play().catch(() => {});
  }
  function closeModal() {
    if (!modal || !player) return;
    player.pause(); player.removeAttribute('src'); player.load();
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  modal?.querySelector('.modal-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Optional BTS photos: add files to assets/bts/ and list their paths here.
  const bts = document.getElementById('bts-grid');
  if (bts) {
    const photos = [];
    photos.forEach(src => { const img = document.createElement('img'); img.src = src; img.alt = 'Behind the scenes'; bts.appendChild(img); });
  }
})();