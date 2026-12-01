const KEY = 'rutaya:favs';
export function getFavs(){
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) { setFavs(['R1', 'T3']); return ['R1', 'T3']; }   // datos de ejemplo
    return JSON.parse(raw);
  } catch { return []; }
}
export function setFavs(list){ try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} }
export function toggleFav(id){
  const f = getFavs(), i = f.indexOf(id);
  i < 0 ? f.push(id) : f.splice(i, 1);
  setFavs(f);
  return i >= 0 ? false : true;
}
