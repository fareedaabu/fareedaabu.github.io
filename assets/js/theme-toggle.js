/* Support both Chirpy theme APIs, including cached assets from older builds. */
(() => {
  const button = document.getElementById('mode-toggle');
  if (!button) return;
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const validMode = (mode) => mode === 'light' || mode === 'dark';
  let preference;
  try {
    preference = localStorage.getItem('theme') || sessionStorage.getItem('mode');
  } catch { /* The control also works without browser storage. */ }

  function apply(mode) {
    root.setAttribute('data-mode', mode); // Chirpy 7.4
    root.setAttribute('data-bs-theme', mode); // Chirpy 7.6
    const label = `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`;
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
    button.setAttribute('aria-pressed', String(mode === 'dark'));
  }

  apply(validMode(preference) ? preference : systemTheme.matches ? 'dark' : 'light');
  // Capture before the theme's bundled click handler to avoid toggling twice.
  document.addEventListener('click', (event) => {
    if (!button.contains(event.target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    preference = root.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', preference);
      sessionStorage.setItem('mode', preference);
    } catch { /* Keep the current page usable if storage is disabled. */ }
    apply(preference);
    window.postMessage({ id: 'theme-mode' }, '*');
    window.postMessage({ id: 'theme-updated' }, '*');
  }, true);

  systemTheme.addEventListener('change', () => {
    if (!validMode(preference)) apply(systemTheme.matches ? 'dark' : 'light');
  });
})();
