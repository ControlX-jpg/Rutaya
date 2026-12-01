/* Viaje activo + historial, guardados en localStorage. La posición del bus se calcula
   a partir de la hora de inicio, así el viaje sigue aunque se recargue o se salga de la pantalla. */
import { ROUTES } from '../data/data.js';
const KEY = 'rutaya:trip', HKEY = 'rutaya:history';
export const SEC_PER_MIN = 5;            // simulación: 1 min de viaje = 5 s reales
export const STOPS = ['Av. Principal', 'Parque Central', 'Universidad', 'Destino'];

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export const getTrip = () => read(KEY, null);
export function startTrip(routeId){
  const r = ROUTES.find(x => x.id === routeId) ?? ROUTES[0];
  const t = { route: r.id, startedAt: Date.now(), totalMin: r.bus, alert: true };
  write(KEY, t); return t;
}
export const updateTrip = patch => { const t = getTrip(); if (t) write(KEY, { ...t, ...patch }); };

/* Estado derivado del tiempo transcurrido */
export function tripState(t){
  const elapsed = (Date.now() - t.startedAt) / 1000 / SEC_PER_MIN;   // minutos simulados
  const progress = Math.min(1, elapsed / t.totalMin);
  const last = STOPS.length - 1;
  const idx = progress >= 1 ? last : Math.floor(progress * last);
  const nextMin = idx >= last ? 0 : Math.max(1, Math.ceil(((idx + 1) / last - progress) * t.totalMin));
  return { progress, idx, nextMin, remaining: Math.max(0, Math.ceil(t.totalMin - elapsed)), done: progress >= 1,
           next: STOPS[Math.min(last, idx + 1)] };
}

export const getHistory = () => read(HKEY, []);
export function finishTrip(){
  const t = getTrip(); if (!t) return null;
  const s = tripState(t);
  const entry = { route: t.route, date: new Date().toISOString(),
    durationMin: Math.max(1, Math.round(Math.min(t.totalMin, (Date.now() - t.startedAt) / 1000 / SEC_PER_MIN))),
    completed: s.done };
  write(HKEY, [entry, ...getHistory()].slice(0, 30));
  try { localStorage.removeItem(KEY); } catch {}
  return entry;
}
