import { $, announce, param } from '../core/utils.js';
import { ROUTES } from '../data/data.js';
import { getFavs, toggleFav } from '../core/storage.js';
import '../core/nav.js';

const r = ROUTES.find(x => x.id === param('ruta')) ?? ROUTES[0];
$('#d-badge').textContent = r.id;
$('#d-badge').className = `badge badge-lg c-${r.id}`;
$('#d-next').textContent = `Próximo bus en ${r.wait} min`;
$('#d-min').textContent = `${r.min} min`;
$('#d-stops').textContent = `${r.stops} paradas`;
$('#d-fare').textContent = `S/ ${r.fare}`;
$('#s-walk').textContent = `${r.walkA} min · 350 m hasta la parada`;
$('#s-bus-t').textContent = `Toma el bus ${r.id}`;
$('#s-bus').textContent = `${r.bus} min · hacia ${param('destino') || 'tu destino'}`;
$('#s-off').textContent = `Camina ${r.walkB} min hasta tu destino`;
$('#start').href = `trip.html?ruta=${r.id}`;
document.title = `Ruta ${r.id} – RutaYa`;

const fav = $('#fav');
const paint = on => { fav.setAttribute('aria-pressed', on); fav.setAttribute('aria-label', on ? 'Quitar de favoritos' : 'Guardar en favoritos'); };
paint(getFavs().includes(r.id));
fav.addEventListener('click', () => {
  const on = toggleFav(r.id);
  paint(on);
  announce(on ? `Ruta ${r.id} guardada en favoritos` : `Ruta ${r.id} quitada de favoritos`);
});
