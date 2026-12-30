'use strict';
// Textos originales para leer en compañía. Las pistas para el adulto son ejemplos,
// no respuestas obligatorias. Los relatos de clase no se reproducen aquí.
const LECTURAS = [
  ['🐭', ['La rima del ratón','Mouse rhyme'],
    ['Un ratón con un botón se escondió en un cajón. Llegó un gato con un plato. ¡El ratón saltó al zapato!',
     'A mouse in a house sat on a mat. In came a cat with a tall red hat. The mouse sprang up and out he ran. He hid behind a big blue can!'],
    ['¿Qué palabras riman con ratón?','Which words rhyme with cat?'],
    ['Botón y cajón. Inventa otro final con una palabra que rime.','Mat and hat. Think of a new ending with another rhyme.']],
  ['🍊',['El paquete de Lupa','Lupa’s parcel'],
    ['Lupa tocó algo redondo y rugoso. Al abrirlo oyó un crujido. ¡Olía a naranja! Dentro vio gajos y probó uno dulce.',
     'Lupa felt something round and bumpy. She heard a snap. It smelled like an orange! She saw slices inside and tasted a sweet one.'],
    ['¿Qué descubrió con cada sentido?','What did she learn with each sense?'],
    ['Señalen en orden las manos, los oídos, la nariz, los ojos y la boca.','Point in order to hands, ears, nose, eyes and mouth.']],
  ['🐌',['La carrera','The race'],
    ['Un caracol oyó un pitido y salió a correr. Se detuvo para ayudar a un amigo. Juntos cruzaron la meta al anochecer.',
     'A snail heard a whistle and raced away. He stopped to help a friend. They crossed the line together at sunset.'],
    ['¿Por qué se detuvo? ¿Qué habrías hecho tú?','Why did he stop? What would you have done?'],
    ['Para ayudar a un amigo. Cuéntalo con primero, después y al final.','To help a friend. Retell it using first, next and last.']],
  ['🌱',['La primera raíz','The first root'],
    ['En algodón húmedo, una semilla se abrió. Primero asomó una raíz. Luego un tallo subió hacia la luz y se abrieron dos hojitas.',
     'A seed in damp cotton split open. A root came out first. Then a stem grew toward the light and two little leaves opened.'],
    ['¿Qué salió antes de las hojas?','What came out before the leaves?'],
    ['Primero la raíz y después el tallo. Dibuja los tres pasos.','First the root, then the stem. Draw the three steps.']],
  ['🐓',['En la granja','On the farm'],
    ['La gallina picoteó el maíz. Una cabra mordió la hierba. El granjero vio agua en el cubo, pero los dos bebederos estaban vacíos.',
     'A hen pecked at corn. A goat nibbled grass. The farmer saw water in the bucket, but both water bowls were empty.'],
    ['¿Qué harías con el agua? ¿Por qué?','What would you do with the water? Why?'],
    ['Pueden llenar los bebederos. Los animales comen cosas distintas y ambos necesitan agua.','Fill the bowls. The animals eat different foods and both need water.']],
  ['🦬',['En las Grandes Llanuras','On the Great Plains'],
    ['En las Grandes Llanuras, muchos lakota viajaban a caballo. Los bisontes les daban alimento. Hoy hay familias lakota en Standing Rock.',
     'On the Great Plains, many Lakota people traveled on horseback. Bison provided food. Today, Lakota families live at Standing Rock.'],
    ['¿Qué dos animales aparecen en la lectura?','Which two animals are in the reading?'],
    ['Caballos y bisontes. Comparen lo que el texto dice del pasado y del presente.','Horses and bison. Compare what the text tells us about past and present.']],
  ['💬',['Una lengua viva','A living language'],
    ['Varias comunidades wampanoag se unieron en un proyecto. Su meta es que la lengua de sus antepasados se vuelva a escuchar.',
     'Several Wampanoag communities started a project together. They want the language of their ancestors to be heard again.'],
    ['¿Qué quieren recuperar juntas?','What do they want to bring back together?'],
    ['Su lengua. ¿Qué palabras se dicen de distintas maneras en tu familia?','Their language. Which words does your family say in different ways?']],
  ['🏞️',['Un río y sus caminos','A river and its paths'],
    ['Hace mucho, muchas familias lenape vivían a orillas del río Delaware y de los arroyos que llegan a él. Hoy hay comunidades lenape en muchos lugares.',
     'Long ago, many Lenape families lived along the Delaware River and the streams that flow into it. Today there are Lenape communities in many places.'],
    ['¿Qué río nombra la lectura?','Which river does the reading name?'],
    ['El Delaware. Dibuja un río grande y dos arroyos que lo alimentan.','The Delaware. Draw a large river and two small streams that feed it.']],
  ['👑',['La reina y el puente','The queen and the bridge'],
    ['La reina tenía una tabla y una cuerda. Había un hueco en el puente. Puso la tabla sobre el hueco y la ató con la cuerda.',
     'The queen had a board and a rope. There was a gap in the bridge. She put the board over the gap and tied it with the rope.'],
    ['¿Para qué usó la cuerda?','What did she use the rope for?'],
    ['Para sujetar la tabla. Inventa otro problema para el reino.','To hold the board in place. Make up another problem for the kingdom.']],
  ['🍂',['Dos fotos','Two pictures'],
    ['En una foto, el árbol tiene hojas verdes. En la otra, las hojas son amarillas y algunas están en el suelo. El tronco es el mismo.',
     'In one picture the tree has green leaves. In the other, the leaves are yellow and some are on the ground. The trunk is the same.'],
    ['¿Qué foto podría ser de otoño? ¿Qué pista viste?','Which picture might show fall? What clue did you see?'],
    ['La segunda. Los colores y las hojas caídas son pistas. ¿Todos los árboles cambian igual?','The second. Colors and fallen leaves are clues. Do all trees change in the same way?']],
  ['⛵',['Dos orillas','Two shores'],
    ['Colón cruzó el océano Atlántico en barcos. Llegó a unas islas del Caribe. Allí ya vivían familias taínas con sus propios hogares y su lengua.',
     'Columbus crossed the Atlantic Ocean in ships. He reached islands in the Caribbean. Taíno families already lived there, with homes and a language of their own.'],
    ['¿Quiénes ya vivían en las islas?','Who already lived on the islands?'],
    ['Familias taínas. Encuentren el Atlántico y el Caribe en un mapa.','Taíno families. Find the Atlantic and the Caribbean on a map.']],
  ['🗺️',['El lugar de dos nombres','A place with two names'],
    ['Unos viajeros ingleses, llamados peregrinos, llegaron en barco a la tierra de los wampanoag. El lugar que llamaron Plymouth ya tenía un nombre, Patuxet.',
     'English travelers called Pilgrims came by ship to Wampanoag land. The place they called Plymouth already had a name, Patuxet.'],
    ['¿Por qué aparecen dos nombres para un lugar?','Why are there two names for one place?'],
    ['Distintas personas usaron nombres diferentes. Busquen otros ejemplos en sus dos idiomas.','Different people used different names. Think of examples in both of your languages.']],
  ['🕯️',['Luz para el pueblo','Light for the town'],
    ['En una tienda de un pueblo colonial no había bombillas. Al caer la tarde, una artesana llevó velas de cera. El tendero encendió una.',
     'A shop in a colonial town had no light bulbs. At dusk, a craftsperson brought wax candles. The shopkeeper lit one.'],
    ['¿Qué cambió en la tienda al encender la vela?','What changed when the candle was lit?'],
    ['La vela dio luz. ¿Cómo iluminas una habitación hoy?','The candle gave light. How do you light a room today?']],
  ['♻️',['Una segunda vida','A second life'],
    ['Lupa tenía una caja vacía. En vez de tirarla, abrió una puerta y dibujó dos ventanas. Su ratón de juguete ya tenía casa.',
     'Lupa had an empty box. She made a door and drew two windows instead of throwing the box away. Her toy mouse had a new home.'],
    ['¿Qué volvió a usar Lupa?','What did Lupa reuse?'],
    ['Una caja. Digan algo que puedan reutilizar hoy y cómo lo harían.','A box. Name one thing you could reuse today and say how.']],
  ['🇺🇸',['Estrellas en la bandera','Stars on the flag'],
    ['En la biblioteca hay una foto de un presidente y una bandera de Estados Unidos. En la bandera hay cincuenta estrellas. Cada una representa un estado.',
     'In the library there is a picture of a president and a United States flag. The flag has fifty stars. Each star stands for one state.'],
    ['¿Qué representa una estrella?','What does one star stand for?'],
    ['Un estado. Dibuja un símbolo para tu familia y explica qué significa.','A state. Draw a symbol for your family and tell what it means.']]
];
// Fin de las lecturas.
function leerJuntos(esc,datos) {
  const {pueblos=false,desde,indice=pueblos?5:0}=datos;
  const grupo=pueblos?[5,6,7]:LECTURAS.map((_,i)=>i);
  const pos=Math.max(0,grupo.indexOf(indice)),i=grupo[pos],libro=LECTURAS[i];
  const mostrar=j=>ir('libros',{...datos,indice:rotar(grupo,j)});
  const volver=()=>ir(desde.escena,desde.datos);
  const clave='lib_'+i;
  const leida=!!E.viaje.lecturas[clave];
  esc.innerHTML=paisaje(1,true)+`<div class="album-titulo">${LIBRO}${t('Leemos juntos','Read together')} · ${pos+1}/${grupo.length}</div>
    <div class="libro-abierto">
    <section class="ilustracion-libro"><div aria-hidden="true">${libro[0]}</div><h1>${local(libro[1])}</h1></section>
    <section class="texto-libro"><p>${local(libro[2])}</p><strong>${local(libro[3])}</strong><p class="pista-lectura" hidden>${local(libro[4])}</p>
    <div class="lectura-botones"></div></section></div>`;
  cabecera(esc,volver,()=>mostrar(pos));
  accion(esc,'mover-mundo anterior',flecha(-1),()=>mostrar(pos-1),t('Anterior','Previous'));
  accion(esc,'mover-mundo posterior',flecha(1),()=>mostrar(pos+1),t('Siguiente','Next'));
  const botones=$('.lectura-botones',esc);
  accion(botones,'boton-casa',Arte.ico.oir+t('Escuchar','Listen'),()=>decir([clave,'preg_'+i]));
  accion(botones,'boton-casa',t('Ver guía','Show guide'),b=>{
    const texto=$('.pista-lectura',esc);texto.hidden=!texto.hidden;
    b.textContent=texto.hidden?t('Ver guía','Show guide'):t('Ocultar guía','Hide guide');
  });
  accion(esc,'meta-mapa',HECHO+(leida?t('Leído · Volver','Read · Back'):t('Lo leímos','We read it')),()=>{
    E.viaje.lecturas[clave]=(E.viaje.lecturas[clave]||0)+1;
    guardar();sfx.brillo();volver();
  });
}
ESCENAS.libros=(esc,ctx)=>leerJuntos(esc,ctx.datos);
