import { $, $$, announce } from '../core/utils.js';
import { load, save, apply, DEFAULTS } from '../core/settings.js';
import '../core/nav.js';

const prefs = load();
function sync(){
  $$('input[name="text"]').forEach(i => (i.checked = i.value === prefs.text));
  $$('input[name="theme"]').forEach(i => (i.checked = i.value === prefs.theme));
  $('#motion').checked = prefs.motion;
}
document.addEventListener('change', e => {
  const t = e.target;
  if (t.name === 'text' || t.name === 'theme') prefs[t.name] = t.value;
  else if (t.id === 'motion') prefs.motion = t.checked;
  else return;
  save(prefs); apply(prefs);
  announce('Ajuste aplicado');
});
$('#reset').addEventListener('click', () => {
  Object.assign(prefs, DEFAULTS);
  save(prefs); apply(prefs); sync();
  announce('Ajustes restablecidos');
});
sync();
