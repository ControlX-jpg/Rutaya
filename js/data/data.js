/* Rutas simuladas para el prototipo. Cada destino ofrece alternativas propias. */
const ROUTE_GROUPS = {
  universidad: [
    { id:'R1', min:22, wait:5, walkA:5, bus:14, walkB:3, stops:4, fare:'2.50' },
    { id:'T3', min:28, wait:8, walkA:7, bus:16, walkB:5, stops:6, fare:'2.50' },
    { id:'C2', min:31, wait:12, walkA:6, bus:18, walkB:7, stops:5, fare:'2.80' },
    { id:'U2', min:35, wait:4, walkA:9, bus:21, walkB:5, stops:8, fare:'2.50' }
  ],
  trabajo: [
    { id:'W1', min:18, wait:3, walkA:3, bus:12, walkB:3, stops:3, fare:'2.50' },
    { id:'W2', min:24, wait:6, walkA:5, bus:15, walkB:4, stops:5, fare:'2.50' },
    { id:'W3', min:29, wait:2, walkA:8, bus:17, walkB:4, stops:7, fare:'2.80' },
    { id:'W4', min:33, wait:10, walkA:4, bus:23, walkB:6, stops:9, fare:'2.50' }
  ],
  hospital: [
    { id:'H1', min:16, wait:4, walkA:2, bus:11, walkB:3, stops:2, fare:'2.50' },
    { id:'H2', min:23, wait:7, walkA:5, bus:14, walkB:4, stops:4, fare:'2.50' },
    { id:'H3', min:27, wait:5, walkA:6, bus:16, walkB:5, stops:6, fare:'2.80' },
    { id:'H4', min:34, wait:11, walkA:7, bus:20, walkB:7, stops:8, fare:'2.50' }
  ],
  mercado: [
    { id:'M1', min:14, wait:3, walkA:3, bus:8, walkB:3, stops:2, fare:'2.50' },
    { id:'M2', min:20, wait:5, walkA:4, bus:12, walkB:4, stops:4, fare:'2.50' },
    { id:'M3', min:26, wait:9, walkA:6, bus:15, walkB:5, stops:6, fare:'2.80' },
    { id:'M4', min:30, wait:2, walkA:8, bus:17, walkB:5, stops:7, fare:'2.50' }
  ],
  comercio: [
    { id:'C4', min:19, wait:4, walkA:4, bus:12, walkB:3, stops:3, fare:'2.50' },
    { id:'C5', min:25, wait:7, walkA:6, bus:15, walkB:4, stops:5, fare:'2.50' },
    { id:'C6', min:29, wait:3, walkA:5, bus:19, walkB:5, stops:7, fare:'2.80' },
    { id:'C7', min:36, wait:12, walkA:9, bus:21, walkB:6, stops:9, fare:'2.50' }
  ],
  terminal: [
    { id:'A1', min:21, wait:5, walkA:4, bus:14, walkB:3, stops:4, fare:'2.50' },
    { id:'A2', min:27, wait:8, walkA:6, bus:16, walkB:5, stops:6, fare:'2.50' },
    { id:'A3', min:32, wait:4, walkA:7, bus:20, walkB:5, stops:8, fare:'2.80' },
    { id:'A4', min:39, wait:13, walkA:10, bus:22, walkB:7, stops:10, fare:'2.50' }
  ],
  generico: [
    { id:'D1', min:20, wait:4, walkA:4, bus:13, walkB:3, stops:3, fare:'2.50' },
    { id:'D2', min:26, wait:7, walkA:6, bus:15, walkB:5, stops:5, fare:'2.50' },
    { id:'D3', min:30, wait:3, walkA:7, bus:18, walkB:5, stops:7, fare:'2.80' },
    { id:'D4', min:37, wait:10, walkA:8, bus:22, walkB:7, stops:9, fare:'2.50' }
  ]
};

export function getRoutesForDestination(destination = '') {
  const q = destination.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let group = 'generico';
  if (/universidad|universitario|campus|facultad|instituto/.test(q)) group = 'universidad';
  else if (/trabajo|oficina|empresa|centro laboral/.test(q)) group = 'trabajo';
  else if (/hospital|clinica|centro medico|posta|salud/.test(q)) group = 'hospital';
  else if (/mercado|supermercado|bodega|mall/.test(q)) group = 'mercado';
  else if (/centro comercial|shopping|tienda|real plaza|jockey|plaza san miguel/.test(q)) group = 'comercio';
  else if (/terminal|terrapuerto|estacion|aeropuerto/.test(q)) group = 'terminal';
  return ROUTE_GROUPS[group].map(route => ({ ...route, destination: destination || 'tu destino', group }));
}

export const ROUTES = Object.entries(ROUTE_GROUPS).flatMap(([group, routes]) =>
  routes.map(route => ({ ...route, group }))
);

export const INCIDENTS = [
  ['Retraso del autobús','clock'], ['Autobús lleno','users'],
  ['Problema con la ruta','route'], ['Otra incidencia','alert']
];
