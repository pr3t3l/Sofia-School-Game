'use strict';

// En cada ficha: nombre corto, consigna para la locución, y estrategia de apoyo.
// Los datos de la familia y las fichas originales del colegio no van en la web.
const MATERIAS = [
  ['Números', 'Numbers'], ['Figuras y medidas', 'Shapes & measures'], ['Lectura', 'Reading'],
  ['Ciencias', 'Science'], ['Mi mundo', 'My world']
];
const FICHAS = {
  centavos: [0,'Cuatro monedas','Four coins','¿Cuántos centavos vale esta moneda?','How many cents is this coin worth?',
    'Un penny vale 1, un nickel 5, un dime 10 y un quarter 25.','A penny is worth 1, a nickel 5, a dime 10 and a quarter 25.'],
  grupos: [0,'Clasificar monedas','Sorting coins','Cuenta solo las monedas del ejemplo.','Count only the coins that match the example.',
    'Busca el mismo valor. Cuenta cada moneda una vez.','Look for the same value. Count each matching coin once.'],
  decenas: [0,'Decenas y unidades','Tens and ones','¿Cuántos cubos hay en total?','How many cubes are there in all?',
    'Una barra son diez cubos. Sigue contando los cubos sueltos.','One rod is ten cubes. Count on with the loose cubes.'],
  serie: [0,'Escaleras de números','Number stairs','¿Qué número sigue?','Which number comes next?',
    'Mira si sube o baja. Repite el mismo salto.','Check if the numbers go up or down. Repeat the same jump.'],
  compararCifras: [0,'Comparar números','Comparing numbers','¿Cuál es el número mayor?','Which number is greatest?',
    'Cuenta desde cero. El último que digas es el mayor.','Count up from zero. The last number you say is the greatest.'],
  cubos: [0,'Sumar hasta diez','Adding to ten','Junta los dos grupos. ¿Cuántos cubos hay?','Put the two groups together. How many cubes are there?',
    'Empieza con un color. Sigue contando el otro.','Start with one color. Keep counting with the other.'],
  resta: [0,'Restar hasta diez','Subtracting to ten','Quitamos los que tienen una cruz. ¿Cuántos quedan?','Take away the ones with a cross. How many are left?',
    'Cuenta hacia atrás un paso por cada cruz.','Count back one step for each cross.'],
  parejas10: [0,'Completar diez','Making ten','¿Cuántos puntos faltan para tener diez?','How many dots do we need to make ten?',
    'Hay dos filas de cinco. Cuenta los huecos.','There are two rows of five. Count the gaps.'],
  pulsos: [0,'Ritmos','Rhythms','Escucha y cuenta los golpes.','Listen and count the beats.',
    'Levanta un dedo por cada sonido.','Raise a finger for every sound.'],
  patrones: [1,'Patrones','Patterns','¿Qué figura sigue en el patrón?','Which shape comes next in the pattern?',
    'Busca el grupo que se repite y dilo de nuevo.','Find the group that repeats and say it again.'],
  figura: [1,'Figuras planas','Flat shapes','Busca la misma figura aunque haya girado.','Find the same shape, even if it turned.',
    'Mira los lados y las curvas. El color puede cambiar.','Look at the sides and curves. The color can change.'],
  lados: [1,'Lados y esquinas','Sides and corners','¿Cuántos lados rectos tiene?','How many straight sides does it have?',
    'Empieza en una esquina. Sigue el borde hasta volver al principio.','Start at one corner. Trace the edge back to the start.'],
  solidos: [1,'Cuerpos geométricos','Solid shapes','¿Qué objeto tiene esta forma?','Which object has this shape?',
    'Mira si tiene punta, caras planas o una superficie curva.','Look for a point, flat faces or a curved surface.'],
  posicion: [1,'Posiciones','Positions','¿Dónde está la pelota? Busca el mismo lugar.','Where is the ball? Find the same position.',
    'Mira dónde está la pelota con respecto a la caja.','Look at where the ball is compared to the box.'],
  longitud: [1,'Medir la longitud','Length','¿Cuántos cubos mide la cinta?','How many cubes long is the ribbon?',
    'Alinea los extremos y cuenta los cubos que cubre la cinta.','Line up the ends and count the cubes under the ribbon.'],
  peso: [1,'La balanza','The balance','¿Qué pesa más? Si pesan lo mismo, toca igual.','Which is heavier? If they weigh the same, tap equals.',
    'El lado que baja pesa más. Al mismo nivel pesan igual.','The lower side is heavier. Level sides weigh the same.'],
  capacidad: [1,'Capacidad','Capacity','¿Qué jarra necesita más vasos para llenarse?','Which jug takes more cups to fill?',
    'Los vasos son iguales. Cuenta los vasos de cada jarra.','All the cups are alike. Count the cups for each jug.'],
  grafica: [1,'Pictogramas','Picture graphs','Lee la fila que tiene la flecha. ¿Cuántos hay?','Read the row with the arrow. How many are there?',
    'Cada dibujo de esa fila vale uno.','Each picture in that row counts as one.'],
  reloj: [1,'Reloj digital','Digital clocks','Busca la misma hora en el reloj digital.','Find the same time on the digital clock.',
    'La aguja corta marca la hora. La larga apunta al doce en punto.','The short hand gives the hour. The long hand points to twelve on the hour.'],
  partes: [1,'Partes iguales','Equal parts','¿Cuántas partes iguales hay?','How many equal parts are there?',
    'Cada trozo debe tener el mismo tamaño. Cuenta los trozos.','Every piece is the same size. Count the pieces.'],
  vocal: [2,'Vocales cortas','Short vowels','Escucha la palabra en inglés. ¿Qué vocal falta?','Listen to the word. Which vowel is missing?',
    'Di la palabra despacio. Escucha el sonido del medio.','Say the word slowly. Listen for the middle sound.'],
  ultima: [2,'La última letra','Last letter','Escucha la palabra. ¿Con qué letra termina?','Listen to the word. Which letter does it end with?',
    'Di la palabra despacio y escucha el último sonido.','Say the word slowly and listen to the last sound.'],
  primera: [2,'Sonidos y letras','Sounds and letters','¿Qué letra o grupo de letras oyes al empezar?','Which letter or letters do you hear at the start?',
    'Di la palabra. Fíjate en el primer sonido.','Say the word. Notice the first sound.'],
  rimas: [2,'Rimas','Rhyming words','¿Qué palabra rima con la que escuchas?','Which word rhymes with the one you hear?',
    'Escucha desde la vocal hasta el final.','Listen from the vowel to the end.'],
  unir: [2,'Unir sonidos','Blending','Junta las partes. ¿Qué palabra se forma?','Put the parts together. What word do they make?',
    'Desliza el dedo de izquierda a derecha y lee todo seguido.','Slide your finger from left to right and read it all together.'],
  letras: [2,'Letras parecidas','Look-alike letters','Busca la misma letra.','Find the matching letter.',
    'Mira hacia dónde apunta la línea y en qué lado está la curva.','Notice where the line points and which side the curve is on.'],
  mayuscula: [2,'Mayúsculas y minúsculas','Upper and lowercase','Encuentra su letra minúscula.','Find its lowercase letter.',
    'La mayúscula y la minúscula tienen el mismo nombre.','Uppercase and lowercase letters share the same name.'],
  frecuentes: [2,'Palabras frecuentes','Sight words','Toca la palabra que escuchas.','Tap the word you hear.',
    'Mira cada letra en orden. Después lee toda la palabra.','Look at each letter in order. Then read the whole word.'],
  dictado: [2,'Dictado con opciones','Word dictation','Escucha y elige cómo se escribe la palabra.','Listen and choose how the word is spelled.',
    'Separa los sonidos y comprueba las letras de principio a fin.','Break up the sounds and check the letters from start to finish.'],
  palabras: [2,'Palabras e imágenes','Words and pictures','Lee la palabra. Busca su dibujo.','Read the word. Find its picture.',
    'Lee despacio. Di el nombre de cada dibujo.','Read slowly. Say the name of each picture.'],
  frase: [2,'Contar palabras','Counting words','¿Cuántas palabras tiene la oración?','How many words are in the sentence?',
    'Toca cada palabra una vez. Los espacios las separan.','Tap each word once. Spaces separate the words.'],
  terminaS: [2,'La ese sonora','The sound of S','¿En qué palabra la ese final suena como una zeta en inglés?','Which word ends in a buzzing Z sound?',
    'Pon la mano en la garganta. Al decir la zeta inglesa sentirás una vibración.','Place your hand on your throat. Feel the buzz when you say the Z sound.'],
  sentidos: [3,'Los cinco sentidos','Five senses','¿Qué parte del cuerpo usamos para esto?','Which part of the body do we use for this?',
    'Piensa si vas a mirar, oler, probar, tocar o escuchar.','Think about seeing, smelling, tasting, touching or hearing.'],
  vida: [3,'Seres vivos','Living things','¿Cuál es un ser vivo?','Which one is a living thing?',
    'Las plantas y los animales crecen y necesitan agua.','Plants and animals grow and need water.'],
  planta: [3,'Partes de una planta','Plant parts','¿Qué parte de la planta señala la flecha?','Which part of the plant does the arrow point to?',
    'Las raíces están bajo tierra. El tallo sostiene las hojas y la flor.','Roots are underground. The stem supports the leaves and flower.'],
  hogar: [3,'Hábitats','Habitats','Busca el hogar de este animal.','Find this animal’s home.',
    'Piensa dónde encuentra alimento, agua y refugio.','Think about where it finds food, water and shelter.'],
  cuidar: [3,'Cuidar la Tierra','Caring for Earth','Elige una forma de cuidar el planeta.','Choose a way to take care of our planet.',
    'Ahorramos agua y energía y dejamos limpios los lugares.','We save water and energy and leave places clean.'],
  clima: [3,'El tiempo','Weather','Busca el símbolo del tiempo que escuchas.','Find the weather symbol you hear.',
    'Observa el cielo. Busca nubes, lluvia, sol, nieve o viento.','Look at the sky. Look for clouds, rain, sun, snow or wind.'],
  mapa: [4,'Los continentes','Continents','¿Qué continente está iluminado?','Which continent is lit up?',
    'Busca su forma y su lugar en el mapa.','Look for its shape and position on the map.'],
  vecinos: [4,'Países vecinos','Neighboring countries','¿Qué país está resaltado en el mapa?','Which country is highlighted on the map?',
    'En este mapa, Canadá está arriba, Estados Unidos en medio y México abajo.','On this map, Canada is at the top, the United States in the middle and Mexico below.'],
  presupuesto: [0,'¿Me alcanza?','Do I have enough?','Compara tus centavos con el precio. ¿Te sobra, tienes justo o te falta dinero?','Compare your cents with the price. Do you have extra, just enough or too little money?',
    'Cuenta los centavos. Si tienes más que el precio, te sobra dinero. Si tienes menos, te falta.','Count the cents. If you have more than the price, you have extra. If you have less, you need more.'],
  pesaEn: [1,'Más o menos peso','Weight words','Compara el primer objeto con el segundo. Elige las palabras en inglés.','Compare the first object with the second one. Choose the missing words.',
    'Si el primer lado baja, pesa más. Si sube, pesa menos. Si están al mismo nivel, pesan igual.','If the first side is down, it is heavier. If it is up, it is lighter. Level means the same weight.'],
  chsh: [2,'¿CH, SH o S?','CH, SH or S?','Escucha la palabra. ¿Con qué letras empieza?','Listen to the word. Which letters does it start with?',
    'Repite el comienzo despacio. Escoge las letras del primer sonido.','Repeat the beginning slowly. Choose the letters for the first sound.'],
  ordenar: [2,'Ordenar la oración','Build a sentence','Escucha la oración. Toca las palabras en orden y añade el punto.','Listen to the sentence. Tap the words in order and add the period.',
    'Empieza por la mayúscula. Repite la oración y busca lo que sigue. El punto va al final.','Start with the capital letter. Repeat the sentence and find what comes next. Put the period last.'],
  segmentar: [2,'Contar los sonidos','Count the sounds','Escucha la palabra en inglés. ¿Cuántos sonidos tiene?','Listen to the English word. How many sounds do you hear?',
    'Di la palabra despacio y levanta un dedo por cada sonido. Dos letras pueden sonar juntas.','Say it slowly and raise a finger for each sound. Two letters can make one sound.'],
  describir: [2,'Frase y dibujo','Match a phrase','¿Qué grupo de palabras describe el dibujo?','Which phrase describes the picture?',
    'Fíjate en cada detalle. Busca el nombre y la palabra que lo describe.','Look at each detail. Find the name and the word that describes it.'],
};
// Fin de las fichas.

// Las opciones se construyen con una sola respuesta correcta antes de barajar.
// Nada que llegue desde una copia o un correo se interpreta como HTML.
const OPCIONES = {
  sobra:['Me sobra','Extra'],justo:['Justo','Just enough'],poco:['Me falta','Not enough'],
  tri:['Triángulo','Triangle'],rec:['Rectángulo','Rectangle'],cua:['Cuadrado','Square'],hex:['Hexágono','Hexagon'],ova:['Óvalo','Oval'],cir:['Círculo','Circle'],che:['Chevrón','Chevron'],
  cubo:['Cubo','Cube'],cil:['Cilindro','Cylinder'],esf:['Esfera','Sphere'],con:['Cono','Cone'],pir:['Pirámide','Pyramid'],pri:['Prisma','Prism'],
  arriba:['Arriba','Above'],abajo:['Abajo','Below'],izq:['Izquierda','Left'],der:['Derecha','Right'],dentro:['Dentro','Inside'],
  sol:['Sol','Sunny'],lluvia:['Lluvia','Rain'],viento:['Viento','Wind'],nieve:['Nieve','Snow'],nubes:['Nubes','Cloudy'],
  ver:['Ver','See'],oler:['Oler','Smell'],probar:['Saborear','Taste'],tocar:['Tocar','Touch'],oir:['Oír','Hear'],
  africa:['África','Africa'],asia:['Asia','Asia'],norte:['América del Norte','North America'],sur:['América del Sur','South America'],
  europa:['Europa','Europe'],australia:['Australia','Australia'],antartida:['Antártida','Antarctica'],
  mexico:['México','Mexico'],eeuu:['Estados Unidos','United States'],canada:['Canadá','Canada'],
  flor:['Flor','Flower'],hoja:['Hoja','Leaf'],tallo:['Tallo','Stem'],raiz:['Raíz','Roots'],
  desierto:['Desierto','Desert'],oceano:['Océano','Ocean'],bosque:['Bosque','Forest'],polo:['Hielo polar','Polar ice'],charca:['Estanque','Pond'],
  cerrar:['Cerrar el grifo','Turn off the tap'],basura:['Ensuciar el río','Litter in a river'],gastar:['Gastar agua de más','Waste water'],
  plantar:['Plantar un árbol','Plant a tree'],reusar:['Reutilizar una bolsa','Reuse a bag'],luces:['Dejar las luces prendidas','Leave lights on'],
  papel:['Reciclar papel','Recycle paper'],romper:['Romper plantas','Break plants'],apagar:['Apagar la luz al salir','Switch lights off']
};
const forma = (contenido, marco='0 0 100 100') => `<svg class="ilustra" viewBox="${marco}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${contenido}</svg>`;
const opcion = (dato, html, audio) => ({ dato: String(dato), html: html ?? String(dato), audio });
const rotar = (a, i) => a[((i % a.length) + a.length) % a.length];
function elegirTres(lista, buena, dibuja = x => opcion(x)) {
  const otras = baraja([...new Set(lista)].filter(x => x !== buena));
  return [buena, ...otras.slice(0, 2)].map(dibuja);
}
function cantidades(n, max=100, min=0, formato=String) {
  return elegirTres([n-1, n+1, n+2, n-2].filter(k => k >= min && k <= max), n, k => opcion(k, formato(k)));
}
function fichasColor(n, color, cruz = 0) {
  return `<span class="cubitos" style="--c:${color}">${Array.from({length:n},(_,j)=>`<i class="${j >= n-cruz?'tachado':''}"></i>`).join('')}</span>`;
}
const colores = ['#7253c6','#f77953','#008b8b','#e55585','#4179c3'];
function monedaReal(v, nombre=false) {
  const metal = v === 1 ? '#c88453' : '#bfcbd9', tinta = v === 1 ? '#723d22' : '#34465c';
  const d = {1:82, 5:92, 10:75, 25:105}[v];
  const perfil = v === 1 || v === 5
    ? 'M35 75Q47 65 39 56L34 42L42 28L57 26L64 38L69 45L64 47L65 55Q63 59 56 58L57 67L68 75Z'
    : 'M31 76L46 65L44 57L36 57L35 47L30 44L38 35L39 29Q54 20 64 34L63 49L57 59L61 67L69 76Z';
  return `<span class="dinero">${forma(`<circle cx="50" cy="52" r="46" fill="${tinta}"/><circle cx="50" cy="48" r="45" fill="${metal}" stroke="${tinta}" stroke-width="2.5"/>
    <circle cx="50" cy="48" r="40" stroke="#fff" stroke-width="2" fill="none" opacity=".7" ${v>=10?'stroke-dasharray="2 3"':''}/>
    <path d="${perfil}" fill="white" opacity=".6" stroke="${tinta}" stroke-width="2"/>
    <text x="50" y="21" font-size="9" text-anchor="middle" font-weight="900" fill="${tinta}">LIBERTY</text>`).replace('class="ilustra"',`class="ilustra" style="width:${d/100}em"`)}
    <b>${({1:'penny',5:'nickel',10:'dime',25:'quarter'})[v]}</b>${nombre?`<small>${v}¢</small>`:''}</span>`;
}
function numerosAula(id,i,facil) {
  const rueda = [1,5,10,25], v=rotar(rueda,i), a=1+i%5, b=1+(i*3+1+Math.floor(i/5))%5;
  const azul = '#408cdf', coral = '#e65b74';
  switch (id) {
    case 'centavos': return {
      muestra:monedaReal(v), respuesta:elegirTres(rueda,v,n=>opcion(n,n+'¢','op_n'+n)),
      clave:monedaReal(v,true)
    };
    case 'grupos': {
      const n=1+(i+Math.floor(i/4))%4, m=1+(i+1)%3, otro=rotar(rueda,i+1+Math.floor(i/16)%3);
      const monedas=baraja([...Array(n).fill(v),...Array(m).fill(otro)]);
      return { muestra:`<div class="muestra-moneda">${monedaReal(v)}</div><div class="monedero">${monedas.map(k=>monedaReal(k)).join('')}</div>`,
        respuesta:cantidades(n,7,1),clave:`${n} × ${{1:'penny',5:'nickel',10:'dime',25:'quarter'}[v]}` };
    }
    case 'decenas': {
      const u=(i*7+1)%11;
      return {muestra:`<div class="decena">${fichasColor(10,azul)}${fichasColor(u,coral)}</div>`,
        respuesta:elegirTres([u,9+u,Math.min(20,11+u)],10+u),clave:`10 + ${u} = ${10+u}`};
    }
    case 'serie': {
      const paso = facil ? 1 : rotar([1,-1,10,1,-1,10,1],i);
      const x=paso===10?(i%11)*10:paso<0?5+i%16:i%(facil?8:119);
      const n=x+2*paso;
      return {muestra:`${x} → ${x+paso} → <b>?</b>`,respuesta:elegirTres([x,x+paso,n+1,n+paso].filter(k=>k>=0&&k<=120),n),clave:`${x} → ${x+paso} → ${n}`};
    }
    case 'compararCifras': {
      const n=2+i%9;
      return {muestra:'<span class="escala-cifras">0 · 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 · 10</span>',respuesta:elegirTres([n-1,n-2,0],n),clave:`${n-2} → ${n-1} → ${n}`};
    }
    case 'cubos': return {muestra:`${fichasColor(a,azul)} + ${fichasColor(b,coral)}`,respuesta:cantidades(a+b,10),clave:`${a} + ${b} = ${a+b}`};
    case 'resta': {
      const n=2+(i*5)%(facil?4:9), fuera=1+(i+Math.floor(i/9))%Math.min(5,n);
      return {muestra:fichasColor(n,azul,fuera),respuesta:cantidades(n-fuera,10),clave:`${n} − ${fuera} = ${n-fuera}`};
    }
    case 'parejas10': {
      const n=1+(i*7)%9;
      return {muestra:`<div class="diez-huecos">${Array.from({length:10},(_,j)=>`<i class="${j<n?'lleno':''}"></i>`).join('')}</div>`,
        respuesta:cantidades(10-n,10),clave:`${n} + ${10-n} = 10`};
    }
    case 'pulsos': {
      const n=2+i%(facil?3:7);
      return {muestra:`<span class="pulso">${Arte.ico.nota}</span>`,respuesta:cantidades(n,9,1),clave:'● '.repeat(n),pulsos:n};
    }
  }
}
const planas=['tri','cir','cua','rec','ova','hex','che'];
function figuraPlana(id,i=0,giro=0) {
  const trazos={
    tri:'M50 10L94 86H6Z',cir:'M50 9a41 41 0 1 0 .1 0Z',cua:'M14 14H86V86H14Z',rec:'M6 25H94V75H6Z',
    ova:'M50 20a44 30 0 1 0 .1 0Z',hex:'M27 10H73L96 50L73 90H27L4 50Z',che:'M9 19L50 47L91 19V51L50 81L9 51Z',
    pent:'M50 6L94 39L77 91H23L6 39Z'
  };
  return forma(`<path d="${trazos[id]}" transform="rotate(${giro} 50 50)" fill="${rotar(colores,i)}" stroke="#392367" stroke-width="3"/>`);
}
function cuerpo(id) {
  return forma(`<g stroke="#352a71" stroke-width="2.5" fill="#71cee5">${{
    cubo:'<path d="M10 26L50 8L90 26V73L50 92L10 73Z"/><path fill="#4389c0" d="M50 45L90 26V73L50 92Z"/><path fill="#a0f3f4" d="M10 26L50 8L90 26L50 45Z"/>',
    esf:'<circle cx="50" cy="50" r="43" fill="url(#gLav)"/><path d="M21 37Q24 24 41 19" stroke="white" stroke-width="5" fill="none"/>',
    cil:'<path d="M17 19H83V78A33 12 0 0 1 17 78Z"/><ellipse cx="50" cy="19" rx="33" ry="12" fill="#b7f5ff"/>',
    con:'<path d="M50 7L90 78A40 14 0 0 1 10 78Z"/><path d="M50 7L90 78Q84 88 66 90Z" fill="#5184bf"/>',
    pir:'<path d="M50 9L95 74L41 91L5 67Z"/><path d="M50 9L95 74L41 91Z" fill="#4389c0"/>',
    pri:'<path d="M5 43L68 18L95 28V59L32 83L5 73Z"/><path fill="#4389c0" d="M32 52L95 28V59L32 83Z"/><path fill="#a0f3f4" d="M5 43L68 18L95 28L32 52Z"/>'
  }[id]}</g>`);
}
function posicionBola(id,color) {
  const [cx,cy]={arriba:[50,13],abajo:[50,87],izq:[13,50],der:[87,50],dentro:[50,50]}[id];
  return forma(`<rect x="27" y="28" width="46" height="44" rx="6" fill="#f8dfaa" stroke="#a95e24" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="11" fill="${color}" stroke="#432877" stroke-width="2"/>`);
}
function figurasAula(id,i) {
  const f=rotar(planas,i), n=i%6+2;
  switch(id) {
    case 'patrones': {
      const patron=[f,rotar(planas,i+1)];
      if(i%2)patron.push(i%4===1?f:rotar(planas,i+2));
      const par=x=>figuraPlana(x,planas.indexOf(x));
      return {muestra:patron.concat(patron).map(par).join('')+'?',respuesta:elegirTres(planas,f,x=>opcion(local(OPCIONES[x]),par(x),'op_'+x)),clave:patron.map(par).join('')};
    }
    case 'figura': return {muestra:figuraPlana(f,i,[0,20,45,90][i%4]),respuesta:elegirTres(planas,f,x=>opcion(local(OPCIONES[x]),figuraPlana(x,i+1),'op_'+x)),clave:local(OPCIONES[f])};
    case 'lados': {
      const [idForma,nl]=rotar([['tri',3],['rec',4],['hex',6],['cua',4],['pent',5],['che',6]],i);
      return {muestra:figuraPlana(idForma,i),respuesta:cantidades(nl,7,3),clave:'● '.repeat(nl)+' = '+nl};
    }
    case 'solidos': {
      const objetos={cubo:'🎲',cil:'🥫',esf:'🏀',con:'🍦',pir:forma('<path d="M9 81L41 18L92 81L39 93Z" fill="#edac52"/><path d="M41 18L92 81L39 93Z" fill="#bb723f"/><path d="M15 70L39 77L83 70M21 56L39 62L70 56M30 41L39 46L57 40" stroke="#ffe29d" stroke-width="4" fill="none"/>'),pri:'📕'};
      const k=rotar(Object.keys(objetos),i);
      return {muestra:cuerpo(k),respuesta:elegirTres(Object.keys(objetos),k,x=>opcion(local(OPCIONES[x]),objetos[x],'op_'+x)),clave:local(OPCIONES[k])};
    }
    case 'posicion': {
      const pos=['arriba','abajo','izq','der','dentro'], k=rotar(pos,i);
      return {muestra:posicionBola(k,'#ec4c77'),respuesta:elegirTres(pos,k,x=>opcion(local(OPCIONES[x]),posicionBola(x,'#38b5c6'),'op_'+x)),clave:local(OPCIONES[k])};
    }
    case 'longitud': return {muestra:`<div class="cinta"><div style="width:${n/8*100}%"></div>${fichasColor(8,'#49bbad')}</div>`,respuesta:cantidades(n,8,1),clave:`${n} ${t('cubos','cubes')}`};
    case 'peso': {
      const dir=rotar([1,0,-1,-1,1],i);
      const par=rotar([['🍎','🥭'],['🍋','🥝'],['🍐','🍊'],['🍈','🍉']],i);
      const balanza=forma(`<path d="M200 70L155 174H245Z" fill="#5c4bb5"/><path d="M65 ${70+dir*23}L335 ${70-dir*23}" stroke="#413177" stroke-width="10"/>
        <circle cx="200" cy="70" r="10" fill="#ffcc45"/>${par.map((x,j)=>`<g transform="translate(${65+j*270},${70+dir*(j?-23:23)})"><path d="M0 0L-54 60H54Z" stroke="#645395" fill="none" stroke-width="3"/><path d="M-59 60Q0 115 59 60Z" fill="#f9a936"/><text y="56" text-anchor="middle" font-size="44">${x}</text></g>`).join('')}`,'0 0 400 190');
      return {muestra:balanza,par,dir,respuesta:elegirTres([...par,'='],dir===0?'=':par[dir>0?0:1]),clave:dir===0?'=':par[dir>0?0:1] };
    }
    case 'capacidad': {
      const valores=baraja([n,n-1,n+1]);
      const jarra=(k,j)=>forma(`<path fill="${colores[j]}" d="M22 11H81V78Q81 91 67 91H35Q22 91 22 78Z"/><path d="M80 27C102 24 101 65 82 65" stroke="${colores[j]}" stroke-width="6" fill="none"/><path d="M28 16H75" stroke="white" stroke-width="4"/><text text-anchor="middle" x="51" y="65" font-size="42" font-weight="900" fill="white">${k}</text>`);
      const vasos=k=>Array.from({length:k},()=>'<i></i>').join('');
      return {muestra:valores.map((k,j)=>`<span class="jarra">${jarra(k,j)}<span>${vasos(k)}</span></span>`).join(''),respuesta:elegirTres(valores,n+1,k=>opcion(k,jarra(k,valores.indexOf(k)))),clave:`${n+1} ${t('vasos','cups')}`};
    }
    case 'grafica': {
      const filas=baraja([n,n-1,n+1]), j=i%3;
      return {muestra:`<div class="pictos">${filas.map((k,r)=>`<div><b>${r===j?'➜':''}</b>${['🍐','🍊','🍓'][r].repeat(k)}</div>`).join('')}</div>`,respuesta:cantidades(filas[j],9),clave:`${['🍐','🍊','🍓'][j]} × ${filas[j]}`};
    }
    case 'reloj': {
      const h=i%12+1;
      return {muestra:forma(`<circle cx="50" cy="50" r="48" fill="#fff8ce" stroke="#6a46ae" stroke-width="4"/>${Array.from({length:12},(_,j)=>`<text text-anchor="middle" x="${50+38*Math.sin(j*Math.PI/6)}" y="${54-38*Math.cos(j*Math.PI/6)}" font-size="10" font-weight="800" fill="#35236a">${j||12}</text>`).join('')}<path d="M50 50V22" stroke="#ff6b77" stroke-width="3"/><path d="M50 50V31" transform="rotate(${30*h} 50 50)" stroke="#483092" stroke-width="5"/><circle cx="50" cy="50" r="4" fill="#483092"/>`),
        respuesta:elegirTres([h%12+1, (h+10)%12+1,12],h,k=>opcion(k+':00')),clave:h+':00'};
    }
    case 'partes': {
      const k=rotar([2,4,3,2,4],i);
      return {muestra:forma(`<circle cx="50" cy="50" r="46" fill="#ffb44b" stroke="#b6522b" stroke-width="5"/>${Array.from({length:k},(_,j)=>`<path d="M50 50V5" transform="rotate(${i*25+360*j/k} 50 50)" stroke="#fff" stroke-width="4"/>`).join('')}`),respuesta:cantidades(k,5,1),clave:k+' × '+`1/${k}`};
    }
  }
}
const PALABRAS = {
  vocal:'cat bed pig log sun map pen sit pot cup hat hen lip top bug mat net pin fox cut',
  ultima:'cat dog sun map bed pig jam bus fan cup sit log web jet van box kid bat ten win',
  primera:'bat cat dog fish hat jam kid log map net pen rat sun top van web yam zip chip ship',
  frecuentes:'I is are little again each from may stop than when',
  dictado:'cat desk clap plant strap red nest frog stamp split pig milk flag blend scrub log mask drum crust strip sun hand spin frost scrap',
  unir:'cat dog fish sun bat cup frog ship hand nest milk lamp tent stand plant',
  rimas:'cat pen pig dog sun bag bed pin log bug sit cup top pot',
  palabras:'bat cat dog duck fish fox frog fan moon mouse sun sock seal chick ship sheep shark shell shoe'
};
const rimanCon = 'hat ten big frog run tag red win fog hug hit pup mop hot'.split(' ');
const ORACIONES = ['I run.','We can jump.','The dog is little.','I see a red fox.','The cat can sit.','We are here.','It is hot.','The sun is up.'];
const mezclarPalabras = (palabra,grupo)=>elegirTres(grupo,palabra,x=>opcion(x,`<span lang="en">${x}</span>`));
const letrasABC='abcdefghijklmnopqrstuvwxyz'.split('');
function lecturaAula(id,i,facil) {
  const palabras = (PALABRAS[id]||'').split(' ');
  const w=rotar(palabras,i);
  const hueco=(texto)=>`<span class="texto-ingles" lang="en">${texto}</span>`;
  const escucha=`<span class="escuchar-voz">${Arte.ico.oir}</span>`;
  const palabra=x=>`wd_${x}`;
  const abecedario=x=>opcion(x,`<span class="letra" lang="en">${x}</span>`,'abc_'+x);
  switch(id) {
    case 'vocal':case 'ultima':case 'primera': {
      const n=id==='primera'?0:id==='ultima'?w.length-1:1;
      const len=id==='primera' && /^(sh|ch)/.test(w)?2:1;
      const solucion=w.slice(n,n+len),antes=w.slice(0,n),despues=w.slice(n+len);
      const base=id==='vocal'?'aeiou'.split(''):len===2?['ch','sh','th']: 'bdflmnprstvwz'.split('');
      return {muestra:hueco(antes+'<b>_</b>'+despues),audio:palabra(w),respuesta:elegirTres(base,solucion,x=>opcion(x)),clave:hueco(`${antes}<b>${solucion}</b>${despues}`),dato:w};
    }
    case 'rimas': {
      const buena=rotar(rimanCon,i);
      const pares=['sun','map','ten','sit','fox','bat','cup','log','bug','bed','hat','fan'].filter(x=>x.slice(1)!==w.slice(1));
      return {muestra:hueco(w),audio:palabra(w),respuesta:elegirTres(pares,buena,x=>opcion(x,x,palabra(x))),leer:true,clave:`${w} · ${buena}`,dato:w};
    }
    case 'unir': {
      const corte=w.search(/[aeiou]/);
      return {muestra:hueco(`${w.slice(0,corte)} <b>+</b> ${w.slice(corte)}`),respuesta:mezclarPalabras(w,palabras),
        clave:w,solucionAudio:palabra(w),dato:w};
    }
    case 'letras': {
      const grupo=rotar(['bdpq','pqbd','nmuw','ftlj','vwyx','ijlt','aocg','BPRD','MNWV','EFLT'],i).split('');
      const letra=rotar(grupo,Math.floor(i/10)+i);
      return {muestra:hueco(letra),audio:'abc_'+letra.toLowerCase(),respuesta:elegirTres(grupo,letra),clave:letra};
    }
    case 'mayuscula': {
      const letra=rotar(letrasABC,i*7);
      return {muestra:hueco(letra.toUpperCase()),audio:'abc_'+letra,respuesta:elegirTres(letrasABC,letra,abecedario),clave:letra.toUpperCase()+' → '+letra};
    }
    case 'frecuentes': case 'dictado': {
      const banco=facil&&id==='dictado'?['cat','dog','sun','pig','bed']:palabras;
      const meta=rotar(banco,i);
      const faltas=[meta.slice(0,-1),meta.slice(1),meta[0]+meta.slice(2),meta+'s'];
      return {muestra:escucha,audio:palabra(meta),respuesta:mezclarPalabras(meta,id==='dictado'?faltas:banco),clave:meta,dato:meta};
    }
    case 'palabras': return {muestra:hueco(w),respuesta:elegirTres(palabras,w,x=>opcion(x,DIBUJOS_LECTURA[x])),clave:`${w} ${DIBUJOS_LECTURA[w]}`,solucionAudio:'rd_'+w};
    case 'frase': {
      const s=rotar(ORACIONES,i),n=s.split(' ').length;
      return {muestra:hueco(s),audio:'line_'+i%ORACIONES.length,respuesta:cantidades(n,6,1),clave:s.split(' ').join(' · '),dato:s};
    }
    case 'terminaS': {
      const si=rotar(['dogs','pigs','pens','beds','bugs','bags','frogs','kids'],i);
      const no=['cats','hats','cups','socks','ducks','maps','bats','books','cakes'];
      return {muestra:'s → /z/',respuesta:elegirTres(no,si,x=>opcion(x,x,palabra(x))),leer:true,clave:`${si} → /z/`};
    }
  }
}
const contornos={
  norte:'M14 39L38 20L84 27L95 18L156 30L135 54L112 51L103 82L89 83L91 102L77 92L64 101L89 120L79 124L54 106L39 64L17 57Z',
  sur:'M86 119L114 118L128 133L162 146L146 173L125 184L114 209L117 225L105 216L98 176L83 154L78 136Z',
  europa:'M187 49L207 42L216 24L227 34L245 28L236 62L223 68L227 81L211 70L202 82L182 78L194 65Z',
  africa:'M186 83L220 83L249 112L263 109L245 138L243 166L223 190L212 160L201 135L175 132L166 106Z',
  asia:'M246 27L315 16L349 24L395 21L418 38L385 50L365 84L337 94L345 129L321 117L303 92L289 128L275 86L256 103L237 78L238 62Z',
  australia:'M350 166L364 148L387 152L400 140L417 177L404 198L382 181L352 189Z',
  antartida:'M111 231L164 236L222 224L270 235L352 225L412 246H90Z'
};
const paises={
  canada:'M45 23L138 9L183 22L224 9L257 37L283 15L331 34L312 64L358 85L333 104L271 112L242 96L78 96Z',
  eeuu:'M78 98L242 98L271 114L307 113L275 146L282 176L266 169L256 151L215 151L194 170L165 151L117 147L93 133Z',
  mexico:'M105 141L166 154L192 174L203 201L238 203L260 185L258 208L232 225L209 223L154 202L139 167L144 193Z'
};
function cienciasAula(id,i) {
  const opcionHablada=x=>opcion(local(OPCIONES[x]),local(OPCIONES[x]),'op_'+x);
  const respuestas=(a,k)=>elegirTres(a,k,opcionHablada);
  switch(id) {
    case 'sentidos':case 'clima': {
      const iconos=id==='sentidos'?{ver:'👁️',oler:'👃',probar:'👅',tocar:'🖐️',oir:'👂'}:{sol:'☀️',lluvia:'🌧️',viento:'💨',nieve:'❄️',nubes:'☁️'};
      const k=rotar(Object.keys(iconos),i);
      return {muestra:local(OPCIONES[k]),audio:'op_'+k,respuesta:elegirTres(Object.keys(iconos),k,x=>opcion(local(OPCIONES[x]),iconos[x])),clave:iconos[k]};
    }
    case 'vida': {
      const k=rotar(['🌱','🐌','🌳','🐢','🐦','🌻','🐝','🐠','🌵','🐸'],i);
      return {muestra:'🌱 / 🐾',respuesta:elegirTres(['🪨','☀️','⚽','🚲','🕰️','🔑','🧱','🧊'],k),clave:k};
    }
    case 'planta': {
      const partes={flor:[138,36],hoja:[177,86],tallo:[128,120],raiz:[143,166]},k=rotar(Object.keys(partes),i),[x,y]=partes[k];
      const dibujo=forma(`<rect x="25" y="139" width="220" height="56" rx="12" fill="#ca8c59"/><path d="M120 140V46" stroke="#39854d" stroke-width="9"/>
        <path fill="#63bf65" d="M120 111Q70 57 40 74Q53 116 120 111M120 96Q151 53 186 68Q169 103 120 96"/>
        <path d="M120 142L78 182M120 142L114 187M120 142L150 175M135 155L169 161" stroke="#fff1cb" stroke-width="5"/>
        ${[0,1,2,3,4,5].map(j=>`<ellipse cx="120" cy="19" rx="11" ry="16" transform="rotate(${j*60} 120 37)" fill="#fd638b"/>`).join('')}
        <circle cx="120" cy="37" r="15" fill="#ffdb35"/><path d="M${x+51} ${y}h-44m14 -13l-14 13 14 13" stroke="#4a2499" stroke-width="8" fill="none"/>`,'0 0 270 200');
      return {muestra:dibujo,respuesta:respuestas(Object.keys(partes),k),leer:true,clave:local(OPCIONES[k])};
    }
    case 'hogar': {
      const [animal,k]=rotar([['🐪','desierto'],['🐳','oceano'],['🐸','charca'],['🐿️','bosque'],['🐧','polo'],['🐬','oceano'],['🦉','bosque']],i);
      const iconos={desierto:'🏜️',oceano:'🌊',bosque:'🌲',polo:'🧊',charca:'🪷'};
      const no={desierto:['oceano','polo'],oceano:['bosque','desierto'],bosque:['oceano','polo'],polo:['bosque','desierto'],charca:['oceano','polo']};
      return {muestra:animal,respuesta:elegirTres(no[k],k,x=>opcion(local(OPCIONES[x]),iconos[x]+'<small>'+local(OPCIONES[x])+'</small>','op_'+x)),leer:true,clave:animal+' → '+iconos[k],dato:animal};
    }
    case 'cuidar': {
      const k=rotar(['cerrar','plantar','papel','apagar','reusar'],i);
      return {muestra:'🌍',respuesta:respuestas(['basura','gastar','luces','romper'],k),leer:true,clave:local(OPCIONES[k])};
    }
    case 'mapa':case 'vecinos': {
      const mapa=id==='mapa'?contornos:paises, k=rotar(Object.keys(mapa),i);
      const imagen=forma(`<rect width="440" height="255" rx="23" fill="#aaebff"/>${Object.entries(mapa).map(([nombre,d])=>`<path d="${d}" stroke="${nombre===k?'#6c2a56':'#387a67'}" stroke-width="3" fill="${nombre===k?'#ff8d62':'#78c983'}"/>`).join('')}`,'0 0 440 255');
      return {muestra:imagen,respuesta:respuestas(Object.keys(mapa),k),leer:true,clave:local(OPCIONES[k])};
    }
  }
}
function ejercicio(id,i,facil) {
  if(['presupuesto','pesaEn','chsh','ordenar','segmentar','describir'].includes(id))return ejercicioTarea(id,i,facil);
  return [numerosAula,figurasAula,lecturaAula,cienciasAula,cienciasAula][FICHAS[id][0]](id,i,facil);
}
const REQUISITOS={
  presupuesto:['Contar hasta 20','Cuatro monedas'],pesaEn:['La balanza'],chsh:['Reconocer el sonido inicial'],
  ordenar:['Contar palabras'],segmentar:['Reconocer el sonido inicial'],describir:['Palabras e imágenes'],
  grupos:['Cuatro monedas','Contar hasta 10'],decenas:['Contar hasta 20'],serie:['El número que falta'],
  compararCifras:['Más y menos hasta 10'],cubos:['Juntar hasta 5'],resta:['Contar hasta 10'],
  parejas10:['Cinco y algo más'],pulsos:['Contar hasta 10'],lados:['Figuras planas','Contar hasta 10'],
  longitud:['Contar hasta 10'],capacidad:['Más y menos hasta 10'],grafica:['Contar hasta 10'],
  primera:['Reconocer el sonido inicial'],dictado:['Vocales cortas','Sonidos y letras'],
  unir:['Reconocer el sonido inicial'],terminaS:['La última letra'],mayuscula:['Letras parecidas'],
  planta:['Seres vivos'],hogar:['Seres vivos'],vecinos:['Los continentes']
};
function tipoDeError(id,bien,intento){
  if (['centavos','grupos'].includes(id))return id==='centavos'?'otro valor de moneda':'otro grupo de monedas';
  if (/^\d+$/.test(bien)&&/^\d+$/.test(intento)) {
    if(Math.abs(Number(bien)-Number(intento))===1)return 'se pasa o le falta uno';
    if(id==='decenas'&&Number(bien)-Number(intento)===10)return 'olvida la decena';
    return Number(bien)>Number(intento)?'eligió una cantidad menor':'eligió una cantidad mayor';
  }
  if (['vocal','ultima','primera','letras','mayuscula'].includes(id))return 'otra letra o sonido';
  if (FICHAS[id][0]===2)return 'otra palabra';
  return 'otra opción';
}
async function rondaAula(c) {
  const id=c.plan.tipo, f=FICHAS[id], d=f[1], ensayando=c.modo!=='sola';
  // La siguiente visita retoma la secuencia del tema, sin depender del reloj.
  const i=c.fijo?.i ?? ((E.destrezas[d]?.intentos || 0) + 3);
  const reto=ejercicio(id,i,c.facil || ensayando || c.plan.mira);
  const buena=reto.respuesta[0];
  const botones=baraja(reto.respuesta.map((b,j)=>({...b,ok:j===0})));
  c.peld=ensayando?'A':f[0]===2?'C':'B';
  c.zona.innerHTML=`<div class="aula"><h2>${local(f.slice(3,5))}</h2><div class="problema">${reto.muestra}</div><div class="ayuda-aula"></div></div>`;
  const ayuda=$('.ayuda-aula',c.zona);
  if(id==='presupuesto'){
    let cuenta=0;
    for(const centavo of c.zona.querySelectorAll('.bolsillo button')){
      centavo.addEventListener('click',()=>{
        if(c.enPizarra||c.modo==='mira'||!c.libre?.()||centavo.disabled)return;
        centavo.disabled=true;
        $('i',centavo).textContent=String(++cuenta); sfx.moneda();decir('num'+cuenta,c.lupa);
      });
    }
  }
  let intento='';
  async function latidos() {
    const pulso=$('.pulso',c.zona);
    for(let j=0;j<reto.pulsos;j++) {
      if(!c.ctx.vivo())return;
      await alVolver();
      if(!c.ctx.vivo())return;
      pulso.classList.add('suena');
      if(AC) tono(j%2 ? 300 : 400,AC.currentTime,.27,'triangle',.34);
      await espera(280); pulso.classList.remove('suena'); await espera(220);
    }
  }
  async function presentar(todos) {
    if(!c.ctx.vivo())return;
    await decir('au_'+id,c.lupa);
    if(reto.audio)await decir(reto.audio,c.lupa);
    if(reto.pulsos)await latidos();
    if(reto.leer) for(const b of todos) {
      if(!c.ctx.vivo()||b.disabled)continue;
      b.classList.add('rd-sonando'); await decir(b._b.audio,c.lupa); b.classList.remove('rd-sonando');
    }
  }
  async function demostrar(todos,mostrar) {
    const bien=todos.find(x=>x._b.ok);
    ayuda.textContent=local(f.slice(5,7));
    const visual=metodoDe(id)==='ejemplo';
    if(visual&&mostrar) bien.classList.add('rd-sonando');
    const piezas=$$('.cubitos i:not(.tachado),.diez-huecos i:not(.lleno),.bolsillo button,.monedero .dinero,.jarra,.problema > .ilustra',c.zona);
    if(visual&&piezas.length>1) {
      for(const pieza of piezas) {
        pieza.classList.add('muestra-paso'); await espera(piezas.length>10?110:210);
        if(!c.ctx.vivo())return;
        pieza.classList.remove('muestra-paso');
      }
    }
    await decir('ay_'+id,c.lupa);
    if(!c.ctx.vivo())return;
    if(mostrar) {
      ayuda.innerHTML=`<span class="solucion">${reto.clave}</span>`;
      bien.classList.add('rd-sonando');
      if(reto.solucionAudio||buena.audio)await decir(reto.solucionAudio||buena.audio,c.lupa);
      await espera(1000); bien.classList.remove('rd-sonando');
    }
  }
  const primera=await preguntar(c,{ botones,clase:'respuestas-aula',presentar,
    demo:bs=>demostrar(bs,true),guiar:(_,bs)=>demostrar(bs,c.modo!=='juntas'||c.luz>=2),pista:(_,bs)=>demostrar(bs,false),
    alFallar:b=>{intento=b.dato;},alAcertar:()=>{ayuda.innerHTML=`<span class="solucion">${reto.clave}</span>`;},
    dicho:reto.solucionAudio||buena.audio });
  apuntar(c,d,primera,primera?null:tipoDeError(id,buena.dato,intento),reto.dato||buena.dato,intento);
  return primera;
}
METODOS.ejemplo={es:'ver un ejemplo resuelto',en:'a worked example',fam:'cosas'};
METODOS.escuchar={es:'escuchar la estrategia',en:'listening to the strategy',fam:'sonido'};
for(const [id,f] of Object.entries(FICHAS)) {
  const d=f[1];
  TEMAS[id]={destreza:d,metodos:['ejemplo','escuchar'],mira:{i:0},juntas:[{i:1},{i:2}]};
  DESTREZAS[d]={en:f[2],antes:REQUISITOS[id]||[],taller:id,plan:{tipo:id,conf:{}},casa:f.slice(5,7)};
  RONDAS[id]=rondaAula;
}

// Actividades de aplicación. Los ejemplos cambian al regresar a una destreza.
const FRASES_FOTO=[
  ['🍎','a red apple'],['🍏','a green apple'],['⭐','a yellow star'],['🐈‍⬛','a black cat'],
  ['🍲','a hot pot'],['🧢','a blue hat'],['🔴','a red ball'],['🐕','a big dog'],['🍎🍎','two red apples'],['⭐⭐⭐','three stars']
];
const CINCO_SONIDOS=[['🌱','plant','p · l · a · n · t'],['🦀🦀','crabs','c · r · a · b · s'],['🥁🥁','drums','d · r · u · m · s'],['✉️','stamp','s · t · a · m · p']];
const RELATO='A dog sat on a mat. A cat ran to the dog. The dog had a red hat. The cat sat with the dog.';
const LECTURA_ORDEN=[...ORACIONES,'I see a red ball.'];
function ejercicioTarea(id,i,facil) {
  if(id==='presupuesto'){
    const total=facil?4+i%5:rotar([9,6,11,12,15,7,10,8,14,13,16],i);
    const precio=total+rotar([0,-1,2,-3,0,1,0,-2,3],i),objeto=rotar(['✏️','📚','🚗','🧸','🥪','🍿'],i);
    const k=total===precio?'justo':total>precio?'sobra':'poco';
    const muestra=`<div class="presupuesto"><div class="bolsillo">${Array.from({length:total},(_,j)=>`<button type="button" aria-label="${t('Centavo','Penny')} ${j+1}">${Arte.moneda(1,false)}<i></i></button>`).join('')}</div><div class="producto">${objeto}<b>${precio}¢</b></div></div>`;
    const marcas={sobra:'🪙 ➕',justo:'🪙 🟰',poco:'🪙 ➖'};
    return {muestra,respuesta:elegirTres(['poco','justo','sobra'],k,x=>opcion(local(OPCIONES[x]),`<span class="precio-icono">${marcas[x]}</span><small>${local(OPCIONES[x])}</small>`,'op_'+x)),
      leer:true,clave:`${total}¢ · ${precio}¢ → ${local(OPCIONES[k])}`,dato:`${total}¢ / ${precio}¢`};
  }
  if(id==='pesaEn'){
    const {muestra,par,dir}=figurasAula('peso',i);
    const pesos={heavy:'heavier than',light:'lighter than',equal:'as heavy as'};
    const k=dir===0?'equal':dir>0?'heavy':'light';
    return {muestra:`<div class="balanza-en">${muestra}<span lang="en">${par[0]} is ___ ${par[1]}</span></div>`,
      respuesta:elegirTres(Object.keys(pesos),k,x=>opcion(pesos[x],`<span lang="en">${pesos[x]}</span>`,'wd_'+x)),leer:true,
      clave:`${par[0]} is ${pesos[k]} ${par[1]}`};
  }
  if(id==='chsh'){
    const w=rotar(['cheese','ship','sun','chick','shop','chair','shoe','seal','chips','shark','shirt','sock','chicken','shell','sheep','chain'],i);
    const k=/^s[^h]/.test(w)?'s':w.slice(0,2);
    return {muestra:DIBUJOS_LECTURA[w]||({chips:'🍟',shop:'🏪'})[w],audio:(DIBUJOS_LECTURA[w]?'rd_':'wd_')+w,
      respuesta:elegirTres(['ch','sh','s'],k),clave:`<span lang="en"><b>${k}</b>${w.slice(k.length)}</span>`,dato:w};
  }
  if(id==='segmentar'){
    const palabras=[['🐟','fish','f · i · sh'],['🚢','ship','sh · i · p'],['🐸','frog','f · r · o · g'],['🥁','drum','d · r · u · m'],
      ['🖐️','hand','h · a · n · d'],['🐱','cat','c · a · t'],['🥛','milk','m · i · l · k'],['👏','clap','c · l · a · p'],...CINCO_SONIDOS];
    const [pic,w,separada]=rotar(facil?palabras.slice(0,6):palabras,i);
    const n=separada.split(' · ').length;
    return {muestra:pic,audio:'wd_'+w,respuesta:cantidades(n,5,2),clave:`${separada} = ${n}`,dato:w};
  }
  if(id==='describir'){
    const n=i%FRASES_FOTO.length,[pic,nombre]=FRASES_FOTO[n];
    return {muestra:pic,respuesta:elegirTres(FRASES_FOTO.map((_,j)=>j),n,j=>opcion(FRASES_FOTO[j][1],`<span lang="en">${FRASES_FOTO[j][1]}</span>`,'wd_frase'+j)),
      leer:true,clave:nombre};
  }
  if(id==='ordenar'){
    const n=i%LECTURA_ORDEN.length,frase=LECTURA_ORDEN[n];
    const partes=frase.slice(0,-1).split(' ').concat('.');
    return {muestra:'___',audio:n<ORACIONES.length?'line_'+n:'wd_linea',respuesta:partes.map(x=>opcion(x)),clave:frase};
  }
}
async function ordenarFrase(c){
  const id='ordenar',f=FICHAS[id],d=f[1],i=c.fijo?.i??((E.destrezas[d]?.intentos||0)+3);
  const reto=ejercicioTarea(id,i),palabras=reto.respuesta.map(b=>b.dato);
  c.peld='C';let limpia=true,respuesta='',pendientes=baraja(palabras);
  c.zona.innerHTML=`<div class="aula"><h2>${local(f.slice(3,5))}</h2><div class="problema oracion-juego" lang="en">${palabras.map(()=>'<i>…</i>').join('')}</div><div class="ayuda-aula"></div></div>`;
  const marcas=$$('.oracion-juego i',c.zona),ayuda=$('.ayuda-aula',c.zona);
  for(let j=0;j<palabras.length;j++){
    const x=palabras[j],ultimo=j===palabras.length-1;
    const explicar=async bs=>{
      ayuda.textContent=local(f.slice(5,7));
      if(!j||c.modo==='sola')await decir(['ay_ordenar',reto.audio],c.lupa);
      if(!c.ctx.vivo())return;
      const bien=bs.find(b=>b._b.ok);bien.classList.add('rd-sonando');await espera(440);bien.classList.remove('rd-sonando');
    };
    let presentado=false;
    const bien=await preguntar(c,{
      clase:'ordenar-palabras',parcial:!ultimo,
      botones:pendientes.map(w=>({dato:w,ok:w===x,html:`<span lang="en">${w}</span>`})),
      presentar:async()=>{if(!j&&!presentado)await decir(['au_ordenar',reto.audio],c.lupa);else if(presentado)await decir(reto.audio,c.lupa);presentado=true;},
      demo:explicar,guiar:(_,bs)=>explicar(bs),pista:async()=>{ayuda.textContent=local(f.slice(5,7));await decir('ay_ordenar',c.lupa);},
      alAcertar:()=>{marcas[j].textContent=x;marcas[j].classList.add('llena');if(ultimo)ayuda.textContent=reto.clave;},
      alFallar:b=>{if(!respuesta)respuesta=b.dato;},dicho:ultimo?reto.audio:null
    });
    if(!c.ctx.vivo())return;
    limpia=limpia&&bien;pendientes=pendientes.filter(w=>w!==x);
  }
  apuntar(c,d,limpia,limpia?null:'orden de las palabras',reto.clave,respuesta);
  return limpia;
}
RONDAS.ordenar=ordenarFrase;
