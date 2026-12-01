import { $, setError } from '../core/utils.js';
import { login } from '../core/auth.js';
import '../core/nav.js';

$('#login-form').addEventListener('submit', e => {
  e.preventDefault();
  const em = $('#email'), pw = $('#pass');
  const okE = setError(em, em.value && em.validity.valid ? '' : 'Ingresa un correo válido, por ejemplo nombre@correo.com.');
  const okP = setError(pw, pw.value ? '' : 'Ingresa tu contraseña.');
  if (!okE || !okP) { (okE ? pw : em).focus(); return; }
  if (login(em.value)) location.href = 'home.html';
  else { setError(em, 'No encontramos una cuenta con ese correo. Crea una cuenta nueva.'); em.focus(); }
});
