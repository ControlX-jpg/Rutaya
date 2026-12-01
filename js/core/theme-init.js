/* Script clásico en <head>: aplica ajustes antes de pintar y excluye las pantallas de acceso. */
(function () {
  try {
    var p = JSON.parse(localStorage.getItem('rutaya:prefs'));
    if (!p) return;
    var h = document.documentElement;
    var path = (location.pathname || '').toLowerCase();
    var fixedText = /(^|\/)(index|login|register)\.html$/.test(path) || path === '/' || path === '';
    if (fixedText) h.dataset.textFixed = '';
    else h.dataset.text = p.text || 'md';
    h.dataset.theme = p.theme || 'default';
    h.dataset.motion = p.motion ? 'reduce' : '';
  } catch (e) {}
})();