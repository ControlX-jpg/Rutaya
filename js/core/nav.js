import { $, $$ } from './utils.js';
import './shell.js';

function goBack(fallback){
  if (document.referrer.startsWith(location.origin) && history.length > 1) history.back();
  else location.href = fallback;
}
$$('[data-back]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goBack(a.getAttribute('href')); }));
document.addEventListener('keydown', e => {
  const b = $('[data-back]');
  if (e.key === 'Escape' && b) goBack(b.getAttribute('href'));
});
