/* "Cáscara" del teléfono: barra de estado y barra de pestañas inferior. */
import { $, announce } from './utils.js';

const screen = $('.screen');
const status = document.createElement('div');
status.className = 'statusbar' + ($('.topbar-green') ? ' sb-green' : '');
status.setAttribute('aria-hidden', 'true');
status.innerHTML = '<span>9:41</span><span class="sb-r"><i></i><i></i><i></i><b></b></span>';
screen.prepend(status);

const tab = document.body.dataset.tab;
if (tab) {
  const TABS = [['inicio','home.html','home','Inicio'], ['rutas','results.html','bus','Rutas'],
                ['favoritos','favorites.html','star','Favoritos'], ['perfil','profile.html','user','Perfil']];
  const nav = document.createElement('nav');
  nav.className = 'tabbar';
  nav.setAttribute('aria-label', 'Navegación principal');
  nav.innerHTML = TABS.map(([k, href, icon, label]) =>
    `<a href="${href}"${k === tab ? ' aria-current="page"' : ''}>
       <svg class="ic" aria-hidden="true" focusable="false"><use href="assets/icons.svg#${icon}"/></svg>${label}</a>`).join('');
  screen.append(nav);

  /* Si ya estás en esa pestaña, NO recargar: solo volver arriba. */
  nav.addEventListener('click', e => {
    const a = e.target.closest('a[aria-current="page"]');
    if (!a) return;
    e.preventDefault();
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'reduce';
    $('.body').scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    announce(`Ya estás en ${a.textContent.trim()}`);
  });
}
