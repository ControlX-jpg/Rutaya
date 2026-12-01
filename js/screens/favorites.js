import { $, announce } from '../core/utils.js';
import { ROUTES } from '../data/data.js';
import { getFavs, toggleFav } from '../core/storage.js';
import { routeItem } from '../components/route-card.js';
import { icon } from '../components/icon.js';
import '../core/nav.js';

function render(){
  const favs = ROUTES.filter(r => getFavs().includes(r.id));
  $('#fav-empty').hidden = favs.length > 0;
  $('#fav-list').replaceChildren(...favs.map(r => {
    const li = routeItem(r);
    li.classList.add('fav');
    li.insertAdjacentHTML('beforeend',
      `<button type="button" class="icon-btn" aria-pressed="true" data-id="${r.id}" aria-label="Quitar ruta ${r.id} de favoritos">${icon('star')}</button>`);
    return li;
  }));
}
$('#fav-list').addEventListener('click', e => {
  const b = e.target.closest('button[data-id]');
  if (!b) return;
  toggleFav(b.dataset.id);
  announce(`Ruta ${b.dataset.id} quitada de favoritos`);
  render();
  ($('#fav-list button') ?? $('#fav-empty a')).focus();   // el foco no se pierde
});
render();
