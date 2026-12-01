import { $, announce, param, setError } from '../core/utils.js';
import { currentUser } from '../core/auth.js';
import { initRouteMap } from '../components/route-map.js';
import { getTrip, tripState } from '../core/trip-store.js';
import '../core/nav.js';

const msg = param('reporte') === 'ok' ? 'Reporte enviado. Gracias por avisar.'
          : param('registro') === 'ok' ? `Cuenta creada. ¡Bienvenido, ${currentUser()?.name ?? ''}!` : '';
if (msg) { const n = $('#notice'); n.textContent = msg; n.hidden = false; announce(msg); }

$('#search-form').addEventListener('submit', e => {
  e.preventDefault();
  const d = $('#dest');
  if (setError(d, d.value.trim() ? '' : 'Escribe tu destino para buscar rutas.'))
    location.href = `results.html?destino=${encodeURIComponent(d.value.trim())}`;
  else d.focus();
});
$('#swap').addEventListener('click', () => {
  const o = $('#origin'), d = $('#dest');
  [o.value, d.value] = [d.value, o.value];
  announce('Origen y destino intercambiados');
});

initRouteMap();

/* Tarjeta "Viaje en curso" */
const paintTrip = () => {
  const t = getTrip(), card = $('#active-trip');
  card.hidden = !t; if (!t) return;
  const s = tripState(t);
  $('#a-route').textContent = `Ruta ${t.route}`;
  $('#a-next').textContent = s.done ? 'Has llegado a tu destino' : `Próxima parada: ${s.next}, en ${s.nextMin} min`;
};
paintTrip(); setInterval(paintTrip, 3000);

/* Autocompletar destinos (Nominatim / OpenStreetMap, limitado a Perú) */
let timer;
$('#dest').addEventListener('input', e => {
  clearTimeout(timer);
  const q = e.target.value.trim();
  if (q.length < 3) return;
  timer = setTimeout(async () => {
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=pe&accept-language=es&q=${encodeURIComponent(q)}`);
      const list = await r.json();
      $('#dest-list').innerHTML = list.map(p => `<option value="${p.display_name.split(',').slice(0, 2).join(',').replace(/"/g, '')}"></option>`).join('');
    } catch { /* sin red: se acepta el texto escrito */ }
  }, 400);
});

/* Ubicación actual real en el origen */
if ('geolocation' in navigator) navigator.geolocation.getCurrentPosition(
  pos => { $('#origin').value = `Mi ubicación (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`; announce('Ubicación actual detectada'); },
  () => announce('No pudimos obtener tu ubicación. Puedes escribir tu origen.'), { timeout: 8000 });
