const KEY = 'rutaya:prefs';
export const DEFAULTS = { text: 'md', theme: 'default', motion: false };

export function load(){ try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return { ...DEFAULTS }; } }
export function save(p){ try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} }
export function apply(p){
  const h = document.documentElement;
  const path = (location.pathname || '').toLowerCase();
  const fixedText = /(^|\/)(index|login|register)\.html$/.test(path) || path === '/' || path === '';
  if (fixedText) {
    h.dataset.textFixed = '';
    delete h.dataset.text;
  } else {
    delete h.dataset.textFixed;
    h.dataset.text = ['md','lg','xl'].includes(p.text) ? p.text : 'md';
  }
  h.dataset.theme = p.theme || 'default';
  h.dataset.motion = p.motion ? 'reduce' : '';
}