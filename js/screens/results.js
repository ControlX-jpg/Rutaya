import { $, announce, param } from '../core/utils.js';
import { ROUTES } from '../data/data.js';
import { routeItem } from '../components/route-card.js';
import '../core/nav.js';

let mode = 'fast';
$('#sum-dest').textContent = param('destino') || 'Universidad';
$('#count').textContent = `${ROUTES.length} rutas encontradas`;

function render(){
  const list = [...ROUTES].sort((a, b) => mode === 'fast' ? a.min - b.min : a.wait - b.wait);
  $('#results-list').replaceChildren(...list.map((r, i) => routeItem(r, { best: i === 0 })));
}
$('#sort').addEventListener('click', () => {
  mode = mode === 'fast' ? 'soon' : 'fast';
  const t = mode === 'fast' ? 'Más rápidas' : 'Salen antes';
  $('#sort-label').textContent = t;
  render();
  announce(`Orden: ${t}`);
});
render();
