/* GitHub Pages fallback: keep this file external so script-src 'self' remains valid. */
(function redirectToSpaRoot() {
  var base = '/portfolio/';
  var key = 'portfolio-spa-redirect';

  try {
    var pathname = window.location.pathname;
    if (!pathname.startsWith(base)) {
      return;
    }

    var path = pathname.slice(base.length - 1) || '/';
    if (!path.startsWith('/') || path.startsWith('//')) {
      return;
    }

    sessionStorage.setItem(key, JSON.stringify({
      path: path,
      search: window.location.search || '',
      hash: window.location.hash || '',
    }));
    window.location.replace(base);
  } catch {
    // Storage can be blocked. Let the host's normal 404 response stand.
  }
}());
