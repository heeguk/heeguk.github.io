// Mobile navigation: the sidebar becomes an overlay below 900px.
(() => {
  const btn = document.querySelector('.menu-btn');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.querySelector('.scrim');
  if (!btn || !sidebar || !scrim) return;

  const setOpen = (open) => {
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    scrim.hidden = !open;
    if (open) sidebar.querySelector('a')?.focus();
  };

  btn.addEventListener('click', () => setOpen(!document.body.classList.contains('nav-open')));
  scrim.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      setOpen(false);
      btn.focus();
    }
  });
})();
