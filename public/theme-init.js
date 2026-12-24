// Apply the saved theme before first paint to avoid a flash of the wrong theme.
// Kept as an external file so the Content-Security-Policy can forbid inline scripts.
(function () {
  try {
    var t = localStorage.getItem('informatics-theme') || 'light';
    var contrast = localStorage.getItem('informatics-a11y-contrast') === 'true';
    document.documentElement.className = contrast ? 'theme-contrast' : 'theme-' + t;
  } catch (e) {
    document.documentElement.className = 'theme-light';
  }
})();
