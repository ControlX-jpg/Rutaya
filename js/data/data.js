/* Datos simulados: reemplazar por fetch() a una API real. */
export const ROUTES = [
  { id:'R1', min:22, wait:5,  walkA:5, bus:14, walkB:3, stops:4, fare:'2.50' },
  { id:'T3', min:28, wait:8,  walkA:7, bus:16, walkB:5, stops:6, fare:'2.50' },
  { id:'C2', min:31, wait:12, walkA:6, bus:18, walkB:7, stops:5, fare:'2.80' }
];
export const INCIDENTS = [
  ['Retraso del autobús','clock'], ['Autobús lleno','users'],
  ['Problema con la ruta','route'], ['Otra incidencia','alert']
];
