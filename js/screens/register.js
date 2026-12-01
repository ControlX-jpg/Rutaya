import { $, setError } from '../core/utils.js';
import { register } from '../core/auth.js';
import '../core/nav.js';

$('#register-form').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#name'), em = $('#email'), pw = $('#pass');
  const ok = [
    setError(n,  n.value.trim().length >= 2 ? '' : 'Escribe tu nombre.'),
    setError(em, em.value && em.validity.valid ? '' : 'Ingresa un correo válido, por ejemplo nombre@correo.com.'),
    setError(pw, pw.value.length >= 6 ? '' : 'La contraseña debe tener al menos 6 caracteres.')
  ];
  const firstBad = [n, em, pw][ok.indexOf(false)];
  if (firstBad) { firstBad.focus(); return; }
  register({ name: n.value.trim(), email: em.value.trim() });
  location.href = 'home.html?registro=ok';
});
