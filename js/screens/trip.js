import { $, announce, param } from '../core/utils.js';
import { getTrip, startTrip, updateTrip, tripState, finishTrip, STOPS } from '../core/trip-store.js';
import { ORIGIN, DEST, pin, roadRoute } from '../components/route-map.js';
import '../core/nav.js';

/* Iniciar viaje desde detalle (?ruta=R1) solo si no hay uno activo; luego se limpia la URL */
let trip = getTrip();
if (!trip && param('ruta')) trip = startTrip(param('ruta'));
if (param('ruta')) history.replaceState(null, '', 'trip.html');

if (!trip) { $('#live').hidden = true; $('#empty').hidden = false; $('#t-sub').textContent = 'Sin viaje activo'; }
else run();

async function run(){
  const stepper = $('#stepper');
  stepper.innerHTML = STOPS.map(n => `<li>${n}<small></small></li>`).join('');
  $('#t-dest').textContent = STOPS[STOPS.length - 1];

  /* Mapa real con el bus sobre el trazado */
  let map, bus, path = [], cum = [0];
  if (typeof L !== 'undefined') {
    map = L.map('map').setView(ORIGIN, 13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
    setTimeout(() => map.invalidateSize(), 0);
    path = await roadRoute(ORIGIN, DEST);
    const color = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#0b6b3a';
    map.fitBounds(L.polyline(path, { color, weight: 5, opacity: .9 }).addTo(map).getBounds(), { padding: [24, 24] });
    L.marker(DEST, { icon: pin('pin'), keyboard: false }).addTo(map);
    bus = L.marker(path[0], { icon: pin('bus'), keyboard: false }).addTo(map);
    path.forEach((p, i) => { if (i) cum.push(cum[i - 1] + L.latLng(path[i - 1]).distanceTo(p)); });
  } else $('#map').innerHTML = '<p class="map-fallback">No se pudo cargar el mapa. Sigue el avance en la lista de paradas.</p>';

  const at = f => {            // posición a lo largo del trazado según el avance (0–1)
    const target = f * cum[cum.length - 1];
    let i = cum.findIndex(c => c >= target); if (i < 1) return path[Math.max(i, 0)] ?? path[0];
    const k = (target - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1);
    return [path[i - 1][0] + (path[i][0] - path[i - 1][0]) * k, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * k];
  };

  let lastIdx = -1, arrived = false;
  const tick = () => {
    const s = tripState(getTrip() ?? trip);
    [...stepper.children].forEach((li, i) => {
      li.classList.toggle('done', i < s.idx);
      i === s.idx ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current');
      li.querySelector('small').textContent = i === s.idx ? (s.done ? '(Llegaste)' : '(Actual)') : '';
    });
    $('#t-rem').textContent = `${s.remaining} min`;
    $('#t-sub').textContent = s.done ? 'Has llegado a tu destino' : `Próxima parada: ${s.next}, en ${s.nextMin} min`;
    if (bus && path.length) bus.setLatLng(at(s.progress));
    if (s.idx !== lastIdx) {
      lastIdx = s.idx;
      if (s.done && !arrived) { arrived = true; announce('Has llegado a tu destino. Puedes finalizar el viaje.'); }
      else if (!s.done && (getTrip()?.alert ?? true)) announce(`Próxima parada: ${s.next}, en ${s.nextMin} minutos`);
    }
    if (s.done) clearInterval(timer);
  };
  const timer = setInterval(tick, 1000); tick();

  const b = $('#alert-btn');
  const paint = on => { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', `Aviso de bajada ${on ? 'activado' : 'desactivado'}`); };
  paint(trip.alert !== false);
  b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    paint(on); updateTrip({ alert: on }); announce(`Aviso de bajada ${on ? 'activado' : 'desactivado'}`);
  });

  $('#finish').addEventListener('click', () => {
    clearInterval(timer);
    const e = finishTrip();
    $('#live').hidden = true; $('#summary').hidden = false;
    $('#t-sub').textContent = 'Viaje finalizado';
    $('#sum-data').innerHTML = `<div><dt>Ruta</dt><dd>${e.route}</dd></div><div><dt>Duración</dt><dd>${e.durationMin} min</dd></div><div><dt>Estado</dt><dd>${e.completed ? 'Llegaste a tu destino' : 'Finalizado antes de llegar'}</dd></div>`;
    announce('Viaje finalizado. Resumen disponible.'); $('#t-sum').setAttribute('tabindex', '-1'); $('#t-sum').focus();
  });
}
