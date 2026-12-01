/* Mapa real con Leaflet + OpenStreetMap (la librería "L" se carga desde home.html). */
import { $, announce } from '../core/utils.js';

export const ORIGIN = [-12.0453, -77.0311];   // Centro de Lima (ejemplo)
export const DEST   = [-12.0560, -77.0845];   // Universidad (ejemplo)

export const pin = name => L.divIcon({
  className: 'pin', iconSize: [36, 36], iconAnchor: [18, 18],
  html: `<svg class="ic" aria-hidden="true" focusable="false"><use href="assets/icons.svg#${name}"/></svg>`
});

/* Trazado por calles con OSRM; si falla, línea recta entre los puntos. */
export async function roadRoute(a, b){
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    const json = await res.json();
    return json.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng]);
  } catch { return [a, b]; }
}

export async function initRouteMap(id = 'map'){
  const el = $('#' + id);
  if (typeof L === 'undefined') {
    el.innerHTML = '<p class="map-fallback">No se pudo cargar el mapa. Revisa tu conexión a internet.</p>';
    return;
  }
  const map = L.map(el).setView(ORIGIN, 13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  setTimeout(() => map.invalidateSize(), 0);

  L.marker(ORIGIN, { icon: pin('bus'), keyboard: false }).addTo(map);
  L.marker(DEST,   { icon: pin('pin'), keyboard: false }).addTo(map);

  const color = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#0b6b3a';
  const line = L.polyline(await roadRoute(ORIGIN, DEST), { color, weight: 5, opacity: .9 }).addTo(map);
  map.fitBounds(line.getBounds(), { padding: [24, 24] });

  let me;
  $('#locate').addEventListener('click', () => { announce('Buscando tu ubicación…'); map.locate({ setView: true, maxZoom: 16 }); });
  map.on('locationfound', e => {
    me?.remove();
    me = L.circleMarker(e.latlng, { radius: 8, color: '#fff', weight: 3, fillColor: '#1d4ed8', fillOpacity: 1 }).addTo(map);
    announce('Mapa centrado en tu ubicación');
  });
  map.on('locationerror', () => announce('No pudimos obtener tu ubicación. Revisa los permisos del navegador.'));
}
