import { $ } from '../core/utils.js';
import { currentUser, logout } from '../core/auth.js';
import { getHistory } from '../core/trip-store.js';
import '../core/nav.js';

const u = currentUser();
$('#p-name').textContent = u ? u.name : 'Invitado';
$('#p-sub').textContent  = u ? u.email : 'Inicia sesión para guardar tus datos';
$('#data-card').hidden    = !u;
$('#guest-actions').hidden = !!u;
$('#logout').hidden       = !u;
if (u) {
  $('#d-name').textContent = u.name;
  $('#d-email').textContent = u.email;
  $('#avatar').textContent = u.name.trim().split(/\s+/).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}
$('#logout').addEventListener('click', () => { logout(); location.href = 'index.html'; });

const h = getHistory();
$('#hist-empty').hidden = h.length > 0;
$('#hist').innerHTML = h.map(e => `<li class="row"><span>Ruta ${e.route} · ${new Date(e.date).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span><strong>${e.durationMin} min</strong></li>`).join('');
