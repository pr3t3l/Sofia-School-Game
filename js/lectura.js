'use strict';

// Palabras completas en inglés, incluso cuando la interfaz está en español.
const DIBUJOS_LECTURA = {
  bat: '🦇', bed: '🛏️', bus: '🚌', cat: '🐱', dog: '🐶', duck: '🦆',
  fish: '🐟', fox: '🦊', frog: '🐸', fan: '🪭', moon: '🌙', mouse: '🐭',
  sun: '☀️', sock: '🧦', seal: '🦭', chicken: '🐔', cheese: '🧀',
  cherry: '🍒', chair: '🪑', ship: '🚢', sheep: '🐑', shark: '🦈',
  shell: '🐚', shoe: '👟', chain: '⛓️', chick: '🐤', shirt: '👕',
};

// Cada fila es [palabra modelo, pareja, dos contrastes]. Los dos primeros
// ejemplos son evaluados solo después de la demostración y la práctica guiada.
const SERIES_LECTURA = {
  inicial: [
    ['bat', 'bed', 'cat', 'sun'], ['dog', 'duck', 'fish', 'bus'],
    ['sun', 'sock', 'dog', 'mouse'], ['moon', 'mouse', 'cat', 'fish'],
    ['fish', 'fox', 'duck', 'seal'], ['frog', 'fan', 'bed', 'moon'],
    ['bus', 'bat', 'fox', 'dog'], ['seal', 'sun', 'bed', 'duck'],
  ],
  sonidoCh: [
    ['chicken', 'cheese', 'sheep', 'cat'], ['cherry', 'chair', 'ship', 'sun'],
    ['chair', 'chain', 'shark', 'duck'], ['cheese', 'cherry', 'shell', 'cat'],
    ['chain', 'chick', 'ship', 'sock'], ['chick', 'chicken', 'sheep', 'fish'],
    ['cheese', 'chair', 'shoe', 'bus'], ['cherry', 'chain', 'shirt', 'fox'],
  ],
  sonidoSh: [
    ['ship', 'sheep', 'chicken', 'sun'], ['shark', 'shell', 'cheese', 'seal'],
    ['shoe', 'shirt', 'chair', 'sock'], ['sheep', 'shark', 'cherry', 'sun'],
    ['shirt', 'shell', 'chain', 'fish'], ['shell', 'ship', 'chick', 'sock'],
    ['shirt', 'shoe', 'cheese', 'seal'], ['shark', 'sheep', 'chicken', 'cat'],
  ],
};

const CASOS_LECTURA = [
  { id: 12, tipo: 'inicial', titulo: ['El claro de los ecos', 'Echo Clearing'], lugar: 'parque' },
  { id: 13, tipo: 'sonidoCh', titulo: ['El puente de CH', 'CH Bridge'], lugar: 'rio' },
  { id: 14, tipo: 'sonidoSh', titulo: ['El jardín de SH', 'SH Garden'], lugar: 'jardin' },
].map(c => ({ ...c, conf: {}, intro: ['av_sonidos'], fin: 'el4', rondas: 5 }));

function rondaLectura(c) {
  const tipo = c.plan.tipo, filas = SERIES_LECTURA[tipo], tema = TEMAS[tipo];
  const indice = c.fijo ? c.fijo.i : 3 + (c.r + (c.caso.tipo === 'mezcla' ? (E.destrezas[tema.destreza]?.intentos || 0) : (E.casos[tema.caso]?.veces || 0))) % (filas.length - 3);
  const [modelo, pareja, ...otros] = filas[indice];
  const palabras = baraja([pareja, ...otros]);
  const inicio = tipo === 'inicial' ? 1 : 2;
  const en = E.idioma === 'en';
  const texto = palabra => `<mark>${palabra.slice(0, inicio)}</mark>${palabra.slice(inicio)}`;
  const tarjeta = palabra => `<span class="rd-dibujo" role="img" aria-label="${palabra}">${DIBUJOS_LECTURA[palabra]}</span>`;
  const met = metodoDe(tipo);
  c.peld = c.modo === 'sola' ? 'B' : (met === 'letras' ? 'C' : 'B');
  c.zona.innerHTML = `<p class="rd-pregunta">${en ? 'Which word starts with the same sound?' : '¿Qué palabra empieza con el mismo sonido?'}</p>
    <div class="rd-modelo">${tarjeta(modelo)}<span class="rd-palabra"></span></div>`;

  const mostrar = async (_, botones) => {
    const buena = botones.find(b => b._b.ok);
    if (met === 'letras' || c.modo === 'sola') {
      $('.rd-palabra', c.zona).innerHTML = texto(modelo);
      for (const b of botones) {
        if (!$('.rd-palabra', b)) b.insertAdjacentHTML('beforeend', `<span class="rd-palabra">${texto(b._b.dato)}</span>`);
      }
    }
    const resaltar = async () => {
      buena.classList.add('luz');
      await decir(['rd_' + modelo, 'rd_' + pareja], c.lupa);
      buena.classList.remove('luz');
    };
    if (c.modo === 'mira' || c.ay === 3) await resaltar();
    else await decir(['rd_' + modelo, 'rd_' + pareja], c.lupa);
  };
  let error = '';
  let respuesta = pareja;
  return preguntar(c, {
    presentar: async botones => {
      const tarjetas = [$('.rd-modelo', c.zona), ...botones];
      const nombres = [modelo, ...palabras];
      for (let i = 0; i < tarjetas.length; i++) {
        if (!c.ctx.vivo()) return;
        tarjetas[i].classList.add('rd-sonando');
        await decir('rd_' + nombres[i], c.lupa);
        tarjetas[i].classList.remove('rd-sonando');
      }
    },
    dicho: 'rd_' + pareja, clase: 'rd-opciones',
    botones: palabras.map(w => ({ html: tarjeta(w), dato: w, ok: w === pareja })),
    demo: botones => mostrar(null, botones), guiar: mostrar, pista: mostrar,
    alFallar: b => {
      respuesta = b.dato;
      error = inicio === 2 && /^(ch|sh)/.test(b.dato) ? 'confunde ch y sh' : 'elige otro sonido inicial';
    },
  }).then(primera => {
    apuntar(c, tema.destreza, primera, error, modelo, respuesta);
    return primera;
  });
}

for (const { tipo, id } of CASOS_LECTURA) {
  const datos = {
    inicial: ['Reconocer el sonido inicial', 'Matching beginning sounds', [], 'Busquen dos objetos cuyos nombres en inglés empiecen igual.', 'Find two objects whose English names start with the same sound.'],
    sonidoCh: ['Reconocer CH al inicio', 'Recognizing initial CH', ['Reconocer el sonido inicial'], 'Digan chicken y cheese. Escuchen el principio de las dos palabras.', 'Say chicken and cheese. Listen to the beginning of both words.'],
    sonidoSh: ['Reconocer SH al inicio', 'Recognizing initial SH', ['Reconocer el sonido inicial'], 'Digan ship y sheep. Comparen cómo empiezan con cheese.', 'Say ship and sheep. Compare how they start with cheese.'],
  }[tipo];
  const [destreza, en, antes, casaEs, casaEn] = datos;
  TEMAS[tipo] = { destreza, caso: id, metodos: tipo === 'inicial' ? ['escucha', 'letras'] : ['letras', 'escucha'],
    mira: { i: 0 }, juntas: [{ i: 1 }, { i: 2 }] };
  DESTREZAS[destreza] = { en, antes, caso: id, plan: { tipo, conf: {} }, casa: [casaEs, casaEn] };
  RONDAS[tipo] = rondaLectura;
}
