/* Script clásico en <head>: aplica los ajustes antes de pintar (evita parpadeos). */
(function () {
  try {
    var p = JSON.parse(localStorage.getItem('rutaya:prefs'));
    if (!p) return;
    var h = document.documentElement;
    h.dataset.text = p.text || 'md';
    h.dataset.theme = p.theme || 'default';
    h.dataset.motion = p.motion ? 'reduce' : '';
  } catch (e) {}
})();
