import { $ } from '../core/utils.js';
import { INCIDENTS } from '../data/data.js';
import { icon } from '../components/icon.js';
import '../core/nav.js';

$('#options').append(...INCIDENTS.map(([text, ic]) => {
  const l = document.createElement('label');
  l.className = 'choice';
  l.innerHTML = `${icon(ic)}<span>${text}</span><input type="radio" name="type" value="${text}">`;
  return l;
}));
$('#desc').addEventListener('input', e => { $('#count').textContent = e.target.value.length; });
$('#photo').addEventListener('change', e => { $('#photo-name').textContent = e.target.files[0] ? `Foto: ${e.target.files[0].name}` : ''; });

$('#report-form').addEventListener('submit', e => {
  e.preventDefault();
  const err = $('#type-err'), chosen = $('input[name="type"]:checked');
  err.hidden = !!chosen;
  err.textContent = chosen ? '' : 'Selecciona qué ha ocurrido.';
  if (!chosen) { $('input[name="type"]').focus(); return; }
  location.href = 'home.html?reporte=ok';
});
