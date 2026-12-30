'use strict';
// Unión de las consignas con las palabras que necesitan grabación propia.
const fs = require('node:fs'), vm = require('node:vm');
const { FICHAS } = vm.runInNewContext(fs.readFileSync('js/escuela.js','utf8').split('// Fin de las fichas.')[0] + '\n;({FICHAS})');
const voces = {
  av_viaje: ['¡Una nueva misión! Sigue las pistas para que otro amigo se una al viaje.', 'A new mission! Follow the clues so another friend can join our journey.'],
  av_premio: ['¡Ganaste una insignia! Toca el álbum para elegir cuál llevar.', 'You earned a badge! Tap the album to choose one to wear.'],
  av_taller: ['Toca un dibujo para practicar. Puedes probar tantas veces como quieras.', 'Tap a picture to practice. Try as many times as you like.'],
  av_libro: ['¡Estos son tus premios! Elige uno para que viaje contigo.', 'These are your prizes! Pick one to travel with you.'],
  av_segunda: ['¡La segunda estrella! Vamos al Castillo de los Animales.', 'The second star! Let’s go to Animal Castle.'],
  av_tercera: ['¡Las tres estrellas brillan de nuevo! Podemos viajar por todas las islas.', 'All three stars are shining again! We can visit all the islands.'],
  av_sonidos: ['Escucha las palabras en inglés. Toca la que empieza con el mismo sonido.', 'Listen to the words. Tap the one that starts with the same sound.'],
  av_alto: ['¡Lo hiciste! Puedes descansar o seguir en el mapa.', 'You did it! You can take a break or keep exploring the map.'],
  av_valle: ['¡Vamos al Valle de la Música! Busca al segundo Borrón.', 'Let’s go to Music Valley! Look for the second Smudge.'],
  av_castillo: ['¡Hay seis animales en el castillo! Ayúdalos a recuperar la última estrella.', 'Six animals live in the castle! Help them find the last star.'],
  av_isla: ['¡Llegamos a una nueva isla! El camino sigue al otro lado.', 'We reached a new island! The path continues on the other side.']
};
for (const [id, f] of Object.entries(FICHAS)) {
  if (['presupuesto','pesaEn','chsh','ordenar','segmentar','describir'].includes(id)) continue;
  voces['au_'+id]=f.slice(3,5);
  voces['ay_'+id]=f.slice(5,7);
}
const extras = [
  ['ver','ver','see'],['oler','oler','smell'],['probar','saborear','taste'],['tocar','sentir una textura','feel a texture'],['oir','oír','hear'],
  ['sol','soleado','sunny'],['lluvia','lluvia','rain'],['viento','viento','wind'],['nieve','nieve','snow'],['nubes','nublado','cloudy'],
  ['africa','África','Africa'],['asia','Asia','Asia'],['norte','América del Norte','North America'],['sur','América del Sur','South America'],
  ['europa','Europa','Europe'],['australia','Australia','Australia'],['antartida','Antártida','Antarctica'],
  ['mexico','México','Mexico'],['eeuu','Estados Unidos','United States'],['canada','Canadá','Canada'],
  ['flor','flor','flower'],['hoja','hoja','leaf'],['tallo','tallo','stem'],['raiz','raíz','roots'],
  ['desierto','desierto','desert'],['oceano','océano','ocean'],['bosque','bosque','forest'],['polo','hielo polar','polar ice'],['charca','estanque','pond'],
  ['cerrar','cerrar el grifo','turn off the tap'],['basura','tirar basura al río','throw trash in the river'],['gastar','desperdiciar agua','waste water'],
  ['plantar','plantar un árbol','plant a tree'],['reusar','reutilizar una bolsa','reuse a bag'],['luces','dejar las luces encendidas','leave the lights on'],
  ['papel','reciclar papel','recycle paper'],['romper','romper plantas','break plants'],['apagar','apagar la luz al salir','turn off the light when you leave'],
  ['n1','un centavo','one cent'],['n5','cinco centavos','five cents'],['n10','diez centavos','ten cents'],['n25','veinticinco centavos','twenty-five cents'],
  ['tri','triángulo','triangle'],['rec','rectángulo','rectangle'],['cua','cuadrado','square'],['hex','hexágono','hexagon'],['ova','óvalo','oval'],['cir','círculo','circle'],['che','chevrón','chevron'],
  ['cubo','cubo','cube'],['cil','cilindro','cylinder'],['esf','esfera','sphere'],['con','cono','cone'],['pir','pirámide','pyramid'],['pri','prisma rectangular','rectangular prism'],
  ['arriba','arriba','above'],['abajo','abajo','below'],['izq','a la izquierda','to the left'],['der','a la derecha','to the right'],['dentro','dentro','inside']
];
for (const [id,es,en] of extras) voces['op_'+id] = [es+'.',en+'.'];
// Una frase breve hace que se entienda mejor el inicio y el final de la palabra.
for(const [id,es] of Object.entries({
  ver:'Ver los colores.',
  oler:'Oler una flor.',
  probar:'Saborear una fruta.',
  tocar:'Sentir una textura.',
  oir:'Oír una canción.',
  sol:'El día está soleado.',
  lluvia:'Está lloviendo.',
  viento:'Hace mucho viento.',
  nieve:'Está nevando.',
  nubes:'El cielo está nublado.',
  flor:'La flor de la planta.',
  hoja:'La hoja de la planta.',
  tallo:'El tallo de la planta.',
  raiz:'Las raíces de la planta.',
  desierto:'En el desierto.',
  oceano:'En el océano.',
  bosque:'En el bosque.',
  polo:'En el hielo polar.',
  charca:'En el estanque.',
  tri:'Un triángulo.',
  rec:'Un rectángulo.',
  cua:'Un cuadrado.',
  hex:'Un hexágono.',
  ova:'Un óvalo.',
  cir:'Un círculo.',
  che:'Un chevrón.',
  cubo:'Es un cubo.',
  cil:'Un cilindro.',
  esf:'Una esfera.',
  con:'Es un cono.',
  pir:'Una pirámide.',
  pri:'Un prisma rectangular.',
  arriba:'En la parte de arriba.',
  abajo:'En la parte de abajo.',
  izq:'A la izquierda.',
  der:'A la derecha.',
  dentro:'Está dentro.',
  africa:'El continente de África.',
  asia:'El continente de Asia.',
  europa:'El continente de Europa.',
  australia:'El continente de Australia.',
  antartida:'La Antártida.'
}))voces['op_'+id][0]=es;
const words = `bat cat hat mat rat sat bag tag rag bed red hen pen ten leg peg pig big dig sit hit pin fin lip win log dog fog pot hot top mop dot sun bun fun run cup pup bug rug hug cup bus cut tub van vet web wet jam jet yes yam box six mix kid kit zip zoo net man map fan fish duck fox moon mouse sock seal shell ship shop chip chop chat chick chin wish dish stop step spin clap flag plan frog crab drum snap desk milk lamp tent hand nest gift fast mask jump pond belt lost best sand plant stamp twist stand crust blend frost print string spring splash strip strap split scrub scrap sprint I is are little again each from may than when dogs pigs pens beds bugs bags frogs kids cats hats cups socks ducks maps bats books cakes sun star tree rain snow wind green red blue gold black hot cold`.split(' ');
for (const w of new Set(words)) voces['wd_'+w]=[null,w+'.'];
for (const ch of 'abcdefghijklmnopqrstuvwxyz') voces['abc_'+ch]=[null,(ch==='a'?'Ay':ch.toUpperCase())+'.'];
for (const [id,s] of ['I run.','We can jump.','The dog is little.','I see a red fox.','The cat can sit.','We are here.','It is hot.','The sun is up.'].entries()) voces['line_'+id]=[null,s];
// Se separa lo que lee el niño de las orientaciones para el adulto.
const LECTURAS = vm.runInNewContext(fs.readFileSync('js/biblioteca.js','utf8').split('// Fin de las lecturas.')[0]+'\n;LECTURAS');
const FAMILIA = vm.runInNewContext(fs.readFileSync('js/familia.js','utf8')+'\n;FAMILIA');
const ABC = vm.runInNewContext(fs.readFileSync('js/cuaderno.js','utf8').match(/const ABC_ATLAS=.*;/)[0]+'\n;ABC_ATLAS');
for(const [i,libro] of LECTURAS.entries()){
  voces['lib_'+i]=libro[2];
  voces['preg_'+i]=libro[3];
}
for(const [k,f] of Object.entries(FAMILIA))voces['mis_'+k]=f.slice(3,5);
for(const word of ABC)if(!voces['wd_'+word])voces['wd_'+word]=[null,word+'.'];
voces['ay_centavos'][0]='Un péni vale un centavo, un níquel cinco, un dáim diez y un cuórter veinticinco.';
for (const id of ['presupuesto','pesaEn','chsh','ordenar','segmentar','describir']) {
  voces['au_'+id]=FICHAS[id].slice(3,5);
  voces['ay_'+id]=FICHAS[id].slice(5,7);
}
for(const [k,es,en] of [['sobra','Me sobra dinero','I have extra money'],['justo','Tengo justo el precio','I have just enough'],['poco','Me falta dinero','I need more money']])voces['op_'+k]=[es+'.',en+'.'];
for(const [k,word] of Object.entries({heavy:'heavier than',light:'lighter than',equal:'as heavy as',chips:'chips',brush:'brush',swing:'swing',black:'black',clock:'clock',drums:'drums',crabs:'crabs',stars:'stars',linea:'I see a red ball',mini:'A dog sat on a mat. A cat ran to the dog. The dog had a red hat. The cat sat with the dog'}))voces['wd_'+k]=[null,word+'.'];
for(const [i,frase] of ['a red apple','a green apple','a yellow star','a black cat','a hot pot','a blue hat','a red ball','a big dog','two red apples','three stars'].entries())voces['wd_frase'+i]=[null,frase+'.'];
module.exports=voces;
if(require.main===module) process.stdout.write(JSON.stringify(voces,null,2));
