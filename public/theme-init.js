/**
 * Theme initialization script loaded before first paint to prevent FOUC.
 * Externalized from index.html so strict Content-Security-Policy (script-src 'self')
 * can run without 'unsafe-inline'.
 */
(function () {
  try {
    var saved = localStorage.getItem('kms-theme');
    var theme =
      saved === 'night' || saved === 'day'
        ? saved
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'night'
          : 'day';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'day');
  }
})();
