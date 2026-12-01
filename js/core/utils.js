export const $  = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const param = n => new URLSearchParams(location.search).get(n);
export function announce(msg){ const a = $('#announcer'); if (a) a.textContent = msg; }
export function setError(input, msg){
  const out = $('#' + input.getAttribute('aria-describedby'));
  out.textContent = msg; out.hidden = !msg;
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  return !msg;
}
