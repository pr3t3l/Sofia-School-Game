'use strict';
// Los 14 casos originales conservan sus identificadores. A partir de aquí basta
// un contador para reconstruir todos los mapas y premios, incluso sin conexión.
const BASE = 14, TRAMO = 6;
const t = (es, en) => E.idioma === 'en' ? en : es;
const local = par => par[E.idioma === 'en' ? 1 : 0];
const clasicas = Object.keys(DESTREZAS);
const paginaDe = n => n <= 11 ? 0 : n <= BASE ? 1 : 2 + Math.floor((n - BASE - 1) / TRAMO);
const inicioDe = p => p === 0 ? 1 : p === 1 ? 12 : BASE + 1 + (p - 2) * TRAMO;
function siguiente(s) {
  // Si una partida antigua ya llegó a la torre, no la devolvemos al inicio.
  if (s.casos[7]?.hecho) {
    const i = CASOS_LECTURA.findIndex(c => !s.casos[c.id]?.hecho);
    return i < 0 ? BASE + 1 + s.viaje.extra : 12 + i;
  }
  return CASOS_CIUDAD.findIndex(c => !s.casos[c.id]?.hecho) + 1;
}
function superado(n, s = E) {
  if (!Number.isSafeInteger(n) || n < 1) return false;
  return n > BASE ? n <= BASE + s.viaje.extra : !!s.casos[CASOS[n - 1]?.id]?.hecho;
}
function cantidadPremios() {
  return E.viaje.extra + CASOS.filter(c => casoHecho(c.id)).length;
}
function estrellasGanadas(s) {
  if (s.viaje.extra >= TRAMO) return 3;
  if (CASOS_LECTURA.every(c => s.casos[c.id]?.hecho) && s.casos[7]?.hecho) return 2;
  return s.casos[7]?.hecho ? 1 : 0;
}
function mundo(p) {
  if (p === 0) return t('Ciudad de las Pistas', 'Clue City');
  if (p === 1) return t('Valle de la Música', 'Music Valley');
  return local([
    ['Castillo de los Animales', 'Animal Castle'], ['Isla de las Perlas', 'Pearl Island'],
    ['Bosque de Luciérnagas', 'Firefly Forest'], ['Montañas de Cristal', 'Crystal Peaks'],
    ['Jardín de las Nubes', 'Cloud Garden'], ['Laguna de la Luna', 'Moon Lagoon']
  ][(p - 2) % 6]);
}
function mundoAbierto(p) {
  return p >= 0 && (p <= paginaDe(siguiente(E)) || E.todoAbierto && p <= 1);
}
function disponible(n) {
  if (n <= 0 || !Number.isSafeInteger(n) || !mundoAbierto(paginaDe(n))) return false;
  if (n > BASE) return n <= BASE + 1 + E.viaje.extra;
  return E.todoAbierto || superado(n) || n === inicioDe(paginaDe(n)) || superado(n - 1);
}
function tituloNivel(n) {
  if (n <= BASE) return local([
    ['La panadería', 'The bakery'], ['Puertas al revés', 'Backwards doors'], ['El picnic', 'The picnic'],
    ['Dos bandejas', 'Two trays'], ['El jardín de las sumas', 'Addition garden'], ['Sigue las huellas', 'Follow the tracks'],
    ['Cruza el río', 'Cross the river'], ['Cinco dedos y más', 'Five fingers and more'],
    ['La moneda de cinco', 'The nickel'], ['El mercado', 'The market'], ['La torre del reloj', 'The clock tower'],
    ...CASOS_LECTURA.map(c => c.titulo)
  ][n - 1]);
  const index=n-15;
  const aventuras=[
    [['El puente levadizo','The drawbridge'],['Las llaves del patio','Courtyard keys'],['El pasadizo secreto','The secret passage'],['Un banquete real','A royal feast'],['El vuelo del búho','The owl takes flight'],['La fiesta del castillo','The castle party']],
    [['¡Tierra a la vista!','Land ahoy!'],['El mapa del tesoro','A treasure map'],['Huellas en la arena','Sandy footprints'],['La canción del mar','Song of the sea'],['La perla escondida','The hidden pearl'],['Encendemos el faro','Light the beacon']],
    [['Bajo las ramas','Under the branches'],['El tronco hueco','A hollow log'],['Un río de luces','A river of lights'],['El rastro del zorro','The fox’s trail'],['La puerta del árbol','The tree door'],['El baile de las luces','The dance of lights']],
    [['El valle violeta','Violet Valley'],['La cueva azul','The blue cave'],['Un sonido de cristal','The crystal chime'],['La colina del eco','Echo Hill'],['El camino de hielo','The icy trail'],['La joya de la cima','The summit jewel']],
    [['La semilla viajera','A traveling seed'],['El jardín en el cielo','The sky garden'],['Un pétalo de sol','A sunny petal'],['Los colores perdidos','Lost colors'],['El salto de la rana','A frog’s leap'],['El arcoíris','The rainbow']],
    [['El muelle de noche','The dock at night'],['La barca de papel','The paper boat'],['Flores en el agua','Floating flowers'],['Un reflejo plateado','A silver reflection'],['La orilla secreta','The secret shore'],['La fiesta de la luna','Moonlight festival']]
  ];
  return n===20?t('La tercera estrella','The third star'):local(aventuras[Math.floor(index/TRAMO)%aventuras.length][index%TRAMO]);
}
// La rotación garantizada y el refuerzo son independientes. Una dificultad
// persistente no puede expulsar para siempre una actividad de la rotación.
function pistaDe(destreza, nivel, mira = false) {
  const base = DESTREZAS[destreza].plan;
  const conf = { ...base.conf };
  if (base.tipo === 'cincomas') conf.peld='A';
  return { ...base, conf, destreza, nivel, mira };
}
function ordenDeViaje(lista,primero) {
  return [...new Set([...primero.filter(n=>lista.includes(n)),...lista])];
}
function planesDeViaje(n) {
  const indice = n - BASE - 1;
  // También vuelve a enseñar manos y monedas a quien pasó la torre en una versión más antigua.
  const rueda = ordenDeViaje(clasicas, ['Cinco y algo más', 'La moneda de cinco', 'Pagar con monedas', 'Reconocer el sonido inicial']);
  const lista = [];
  for (let k = 0; k < 2; k++) {
    const d = rueda[(2 * indice + k) % rueda.length];
    const p = pistaDe(d, (indice + k + Math.floor(indice / rueda.length)) % 5);
    lista.push(p);
  }
  const ampliacion = ordenDeViaje(Object.keys(DESTREZAS).filter(d => DESTREZAS[d].taller),
    ['frecuentes','figura','presupuesto','chsh','grupos','dictado','pesaEn','ordenar','planta','vocal','segmentar','describir','mapa','patrones','centavos','rimas','vida','serie',
      'solidos','letras','decenas','ultima','peso','vecinos','resta','mayuscula','reloj','sentidos','compararCifras','frase',
      'posicion','hogar','cubos','terminaS','longitud','palabras','pulsos','clima','partes','unir','grafica','cuidar'].map(k=>FICHAS[k][1]));
  for (let k = 0; k < 2 && ampliacion.length; k++) {
    const d = ampliacion[(2 * indice + k) % ampliacion.length];
    lista.splice(1 + 2 * k, 0, pistaDe(d, indice % 5));
  }
  const plan = casoDelDia();
  const elegido = plan.flojas.find(d => !lista.some(p => p.destreza === d)) ||
    plan.flojas[0] || plan.planes.find(p => !lista.some(x => x.destreza === p.destreza))?.destreza || rueda[0];
  lista.push(pistaDe(elegido, plan.flojas.length ? 0 : 2, !!plan.flojas.length));
  // En un nivel de refuerzo también se enseña la pista difícil si ya salió en la rueda.
  for (const p of lista) {
    if (plan.flojas.includes(p.destreza)) {
      p.nivel = 0;
      p.mira = lista.find(x => x.destreza === p.destreza) === p;
    }
  }
  return lista;
}
function casoViaje(n) {
  const paso = E.viaje.paso;
  const planes = paso?.nivel === n && paso.planes ? paso.planes.map(p => pistaDe(p.destreza, p.nivel, p.mira)) : planesDeViaje(n);
  return { id: n, viaje: true, tipo: 'mezcla', lugar: ['rio', 'parque', 'calle', 'mercado', 'jardin', 'parque'][(n - 15) % 6],
    intro: ['av_viaje'], fin: 'el4', planes, rondas: planes.length };
}
function iniciarPaso(caso, nivel) {
  if (!nivel || superado(nivel) || nivel !== siguiente(E)) return null;
  if (E.viaje.paso?.nivel !== nivel) {
    E.viaje.paso = { nivel, hechos: [], planes: caso.planes?.map(({ destreza, nivel, mira }) => ({ destreza, nivel, mira })) };
    guardar();
  }
  return E.viaje.paso;
}
function cerrarNivel(caso, nivel) {
  if (caso.id === 'dia') E.dia = { fecha: hoy(), veces: (E.dia.veces || 0) + 1 };
  else if (caso.taller) E.viaje.taller[caso.taller] = (E.viaje.taller[caso.taller] || 0) + 1;
  else if (caso.viaje) {
    if (nivel === BASE + 1 + E.viaje.extra) E.viaje.extra++;
  } else {
    E.casos[caso.id].hecho = true;
    E.casos[caso.id].veces++;
  }
  if (E.viaje.paso && (E.viaje.paso.nivel === nivel || E.viaje.paso.nivel !== siguiente(E))) E.viaje.paso = null;
  E.estrellas = Math.max(E.estrellas, estrellasGanadas(E));
  if (nivel && !E.viaje.pin) E.viaje.pin = nivel;
  J.casosSesion++;
  anotarSesion();
}
