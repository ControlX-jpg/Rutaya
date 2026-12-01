/* Autenticación DE DEMOSTRACIÓN (solo navegador). No guarda contraseñas.
   Para producción: reemplazar por un backend real (sesiones/JWT, hash de contraseña). */
const USER = 'rutaya:user', SESSION = 'rutaya:session';

export function getUser(){ try { return JSON.parse(localStorage.getItem(USER)); } catch { return null; } }
export function currentUser(){ try { return localStorage.getItem(SESSION) === '1' ? getUser() : null; } catch { return null; } }
export function register({ name, email }){
  try { localStorage.setItem(USER, JSON.stringify({ name, email })); localStorage.setItem(SESSION, '1'); } catch {}
}
export function login(email){
  const u = getUser();
  if (!u || u.email.toLowerCase() !== email.trim().toLowerCase()) return false;
  try { localStorage.setItem(SESSION, '1'); } catch {}
  return true;
}
export function logout(){ try { localStorage.removeItem(SESSION); } catch {} }
