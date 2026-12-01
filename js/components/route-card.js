import { icon } from './icon.js';

export function routeItem(r, { best = false } = {}){
  const li = document.createElement('li');
  li.innerHTML = `
    <a class="route${best ? ' best' : ''}" href="detail.html?ruta=${r.id}${r.destination ? `&destino=${encodeURIComponent(r.destination)}` : ''}"
       aria-label="Ruta ${r.id}, ${r.min} minutos, sale en ${r.wait} minutos${best ? ', mejor opción' : ''}">
      ${best ? '<span class="chip" aria-hidden="true">Mejor opción</span>' : ''}
      <span class="route-head" aria-hidden="true">
        <span class="badge c-${r.id}">${icon('bus')}${r.id}</span>
        <span><span class="route-time">${r.min} min</span><br><small>En ${r.wait} min</small></span>${icon('chevron')}
      </span>
      <span class="route-meta" aria-hidden="true">
        <span>${icon('walk')}${r.walkA} min</span><span>${icon('bus')}Bus ${r.bus} min</span><span>${icon('walk')}${r.walkB} min</span>
      </span>
    </a>`;
  return li;
}
