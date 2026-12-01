const KEY = 'rutaya:prefs';
export const DEFAULTS = { text: 'md', theme: 'default', motion: false };

export function load(){ try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return { ...DEFAULTS }; } }
export function save(p){ try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} }
export function apply(p){
  const h = document.documentElement;
  h.dataset.text = p.text; h.dataset.theme = p.theme; h.dataset.motion = p.motion ? 'reduce' : '';
}
