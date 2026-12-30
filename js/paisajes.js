'use strict';
// Cada amigo es una ilustración vectorial. La insignia lleva el número de
// la parada y cambia de combinación en las expediciones siguientes.
const AMIGOS = [
  ['Conejo','Rabbit','#faf3ff','largo','#e4baf9'],['Zorro','Fox','#ff934d','punta','#a84a3c'],
  ['Cachorro','Puppy','#ffd18e','caido','#9c5340'],['Oso','Bear','#b8754c','redondo','#683844'],
  ['Gatito','Kitten','#a68cef','punta','#7656a6'],['Rana','Frog','#88d854','rana','#49885a'],
  ['Pato','Duck','#ffcd35','pico','#f87920'],['Panda','Panda','#fffbeb','redondo','#383154'],
  ['Koala','Koala','#9dbfe2','redondo','#7591bf'],['Mapache','Raccoon','#a3a4cf','punta','#393159'],
  ['Búho','Owl','#cd7547','buho','#693567'],['Ratón','Mouse','#bdadd4','raton','#e68dac'],
  ['Pollito','Chick','#ffea73','pico','#f49840'],['Pingüino','Penguin','#395588','pico','#5772ad'],
  ['Ardilla','Squirrel','#df7848','punta','#894944'],['Panda rojo','Red panda','#ed6843','redondo','#873349'],
  ['Liebre','Hare','#c58b70','largo','#ffdcc0'],['Oso polar','Polar bear','#eaf9ff','redondo','#a9cced'],
  ['Búho de nieve','Snowy owl','#e3f4fd','buho','#6a87b0'],['León','Lion','#fcc262','melena','#c45d38']
];
const COLORES_PIN=['#42cdbc','#ff7f9a','#8b78e7','#ffad4a','#52b8f0','#e97acf'];
const tipoPin=n=>(n-1)%AMIGOS.length;
function nombrePin(n) {
  return local(AMIGOS[tipoPin(n)]);
}
function medalla(n,marco=true) {
  const k=tipoPin(n),[,,base,tipo,acento]=AMIGOS[k];
  const vuelta=Math.floor((n-1)/AMIGOS.length);
  const fondo=COLORES_PIN[(n+vuelta*3)%COLORES_PIN.length];
  const oscuro='#35204e', ojo=tipo==='rana'?49:65;
  const oreja={
    largo:`<ellipse cx="39" cy="35" rx="12" ry="27" fill="${base}" transform="rotate(-17 39 35)"/><ellipse cx="38" cy="32" rx="5" ry="18" fill="#ff9fb0" transform="rotate(-17 38 32)" stroke="none"/>`,
    redondo:`<circle cx="32" cy="43" r="${k===8?18:13}" fill="${acento}"/><circle cx="32" cy="43" r="7" fill="#ffccbe" stroke="none"/>`,
    raton:`<circle cx="32" cy="39" r="20" fill="${base}"/><circle cx="32" cy="39" r="13" fill="${acento}" stroke="none"/>`,
    punta:`<path d="M26 57 Q21 18 29 23 L57 40Z" fill="${base}"/><path d="M31 46L30 31L44 40Z" fill="#ffbbcc" stroke="none"/>`,
    buho:`<path d="M29 60L22 25Q35 35 58 36Z" fill="${acento}"/>`,
    caido:`<path d="M45 43Q28 24 14 60Q5 89 28 82L43 63Z" fill="${acento}"/>`,
    rana:`<circle cx="42" cy="48" r="17" fill="${base}"/>`
  }[tipo]||'';
  const par=x=>x+`<g transform="translate(120 0) scale(-1 1)">${x}</g>`;
  const antifaz=k===7||k===9||k===15;
  return `<svg viewBox="0 0 120 120" class="pin" aria-hidden="true">
    ${marco?`<circle cx="60" cy="63" r="55" fill="#9b542f"/><circle cx="60" cy="59" r="55" fill="url(#gOro)" stroke="#fff3b9" stroke-width="3"/>
    <circle cx="60" cy="59" r="46" fill="${fondo}" stroke="#de762f" stroke-width="2"/>
    <path d="M22 53Q27 20 57 20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".53"/>`:''}
    <g stroke="${oscuro}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    ${tipo==='melena'?Array.from({length:12},(_,j)=>`<circle cx="60" cy="32" r="16" fill="${acento}" stroke="none" transform="rotate(${30*j} 60 65)"/>`).join(''):''}
    ${par(oreja)}
    <path d="M24 68C24 46 39 34 60 34S96 46 96 68Q96 94 60 94T24 68Z" fill="${base}"/>
    ${tipo==='pico'&&k!==13?`<path d="M54 35Q45 22 61 30Q68 18 71 36" fill="${base}"/>`:''}
    ${par(`<ellipse cx="43" cy="71" rx="16" ry="17" fill="#fffcf3" opacity="${k===13||tipo==='buho'?1:.4}" stroke="none"/>
       ${antifaz?`<ellipse cx="43" cy="65" rx="13" ry="14" transform="rotate(30 43 65)" stroke="none" fill="${acento}"/>`:''}
       ${tipo==='buho'||tipo==='rana'?`<circle cx="43" cy="${ojo}" r="13" fill="#fff"/>`:''}
       <ellipse cx="43" cy="${ojo}" rx="5.5" ry="7" stroke="none" fill="#211634"/>
       <circle cx="41.5" cy="${ojo-3}" r="2.4" fill="white" stroke="none"/>
       <ellipse cx="35" cy="76" rx="5.7" ry="3.8" fill="#ff8599" stroke="none" opacity=".85"/>`)}
    ${tipo==='pico'||tipo==='buho'?`<path d="M49 74Q60 64 71 74L60 83Z" fill="#ff992c"/>`:tipo==='rana'?'<path d="M48 72Q60 86 72 72" fill="none"/>':
      `<ellipse cx="60" cy="78" rx="15" ry="11" fill="#fff8eb" stroke="none"/><path d="M55 73Q60 70 65 73L60 77Z" fill="${oscuro}"/><path d="M52 80Q55 84 60 78Q65 84 68 80" fill="none"/>`}
    ${marco&&vuelta>0?par('<path d="M22 88L8 109L22 107L28 119L42 99Z" fill="'+fondo+'" stroke="'+oscuro+'" stroke-width="2"/>'):''}
    ${marco?`<path d="${estrellaPath(60,102,10)}" fill="#ffe75d" stroke="#b46525" stroke-width="1.5"/>`:''}
    </g></svg>`;
}
function compañero() {
  const n=E.viaje.pin;
  return n?`<div class="compa" aria-label="${nombrePin(n)}">${medalla(n)}</div>`:'';
}
const LIBRO=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M9 22Q30 12 50 26Q70 12 91 22V84Q70 74 50 87Q30 74 9 84Z" fill="#fff" stroke="#392065" stroke-width="5"/><path d="M50 26V85" stroke="#896ccf" stroke-width="5"/><path d="M20 39L38 41M20 52L38 54M20 65L38 67" stroke="#56b7ae" stroke-width="6" stroke-linecap="round"/><path d="${estrellaPath(71,49,18)}" fill="#faab18"/></svg>`;
const COFRE=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 46Q8 19 28 19H72Q92 19 92 46V77Q92 85 84 85H16Q8 85 8 77Z" fill="#dd7551" stroke="#48254e" stroke-width="6"/><path d="M10 47H90M24 22V82M76 22V82" stroke="#ffd55a" stroke-width="9"/><rect x="39" y="42" width="22" height="24" rx="6" fill="#ffea80" stroke="#48254e" stroke-width="4"/><circle cx="50" cy="52" r="4" fill="#48254e"/></svg>`;
const HECHO=`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M12 30L25 43L49 16" fill="none" stroke="white" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function castillo(x,y,tam=1) {
  const torre=(a,b,color)=>`<g transform="translate(${a} ${b})"><rect x="-34" y="0" width="68" height="136" rx="8" fill="#ffdfbf"/>
    <path d="M0 0H34V134H0Z" fill="#efb4ad"/><path d="M0 -80V-117L38 -107L0 -95" fill="#ff657d" stroke="#ac4b75" stroke-width="4"/>
    <path d="M-45 4L0 -90L45 4Z" fill="${color}"/><path d="M-45 4H0V-90" fill="#fff" opacity=".17"/>
    <path d="M-11 53V32a11 11 0 0 1 22 0V53Z" fill="#674889" stroke="#fff4dc" stroke-width="5"/><rect x="-45" y="2" width="90" height="10" rx="5" fill="#ffcf56"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${tam})">
    <ellipse cy="113" rx="204" ry="37" fill="#655280" opacity=".28"/>
    ${torre(0,-104,'#9669cf')}${torre(-94,-38,'#f5527e')}${torre(94,-38,'#f5527e')}
    <path d="M-158 121V27H-126V46H-98V27H-65V46H-35V27H-15V46H15V27H35V46H65V27H98V46H126V27H158V121Z" fill="#fff1d2"/>
    <path d="M-158 111H158" stroke="#f4bf9f" stroke-width="19"/>
    <path d="M-34 124V87a34 34 0 0 1 68 0V124Z" fill="#684272" stroke="#e79166" stroke-width="8"/>
    <path d="${estrellaPath(0,89,19)}" fill="#ffdf5e"/></g>`;
}
function paisaje(p,portada=false) {
  const tema=portada?0:(p+5)%6;
  const [alto,medio,bajo,lejos,cerca,pasto]=[
    ['#151040','#523995','#fa8d98','#6044a4','#3b2d87','#291d60'],
    ['#7769dc','#ffabc0','#ffe4a8','#a17ac0','#6881b9','#477592'],
    ['#4292dd','#87e0f3','#ffedbc','#5aacc2','#278cac','#55b995'],
    ['#155575','#45b9ae','#fcf490','#36978e','#20697d','#205a63'],
    ['#7865df','#9fc9ff','#fff3d1','#a179ce','#645fb8','#5955a1'],
    ['#e16b9b','#ffd195','#fff1e3','#eb969e','#b973ae','#9e65a4']
  ][tema];
  const cielo=Array.from({length:46},(_,i)=>`<path class="titila" style="animation-delay:-${i%5*.67}s" fill="#fff7cb" d="${estrellaPath((103+i*197)%1600,(79+i*139)%495,2+i%6)}"/>`).join('');
  const pino=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="58" ry="10" opacity=".18"/><rect x="-8" y="-50" width="16" height="50" rx="6" fill="#824763"/><path d="M0 -187L-41 -102H-26L-56 -59H-41L-72 -21Q0 1 72 -21L41 -59H56L26 -102H41Z" fill="${cerca}"/><path d="M0 -187L-41 -102H-26L-56 -59H-41L-72 -21L0 -10Z" fill="#fff" opacity=".14"/></g>`;
  return `<svg viewBox="0 0 1600 900" class="fondo" aria-hidden="true"><defs><linearGradient id="cielo-mundo" x2="0" y2="1">
    <stop stop-color="${alto}"/><stop offset=".55" stop-color="${medio}"/><stop offset="1" stop-color="${bajo}"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#cielo-mundo)"/>${cielo}
    <g opacity="${tema===0&&!portada&&p>1?0:1}" transform="translate(${portada?1310:260},${portada?202:253})"><circle r="129" fill="#fff3be" opacity=".1"/><circle r="104" fill="#fff3be" opacity=".22"/><circle r="77" fill="#ffedb8"/>
    <path d="M-57 -23Q-55 -44 -24 -56" stroke="#fff" opacity=".68" stroke-linecap="round" stroke-width="10" fill="none"/></g>
    <path fill="${lejos}" d="M0 467L201 276L366 466L608 314L804 458L995 343L1050 419L1280 257L1600 480V900H0Z"/>
    <path fill="#fff" opacity=".44" d="M152 323L201 276L258 342L211 320L192 346L179 313Z M1198 315L1280 257L1371 321L1303 307L1277 331L1251 301Z"/>
    <path fill="${cerca}" d="M0 450Q228 367 564 552T1108 514Q1380 373 1600 452V900H0Z"/>
    <path fill="${pasto}" d="M0 607Q364 454 720 581T1600 513V900H0Z"/>
    <path fill="#170d41" opacity=".14" d="M0 768Q400 622 795 742T1600 705V900H0Z"/>
    ${p===1&&!portada?`<g fill="#fff7cc" font-size="90" opacity=".7"><text x="108" y="425">♫</text><text x="584" y="338">♪</text><text x="1040" y="260">♬</text></g>`:''}
    ${portada?castillo(148,404,.65)+[[30,635,1.7],[141,652,1],[1480,492,.58],[1550,527,.83],[1568,725,1.1],[76,741,.73]].map(q=>pino(...q)).join(''):paraje(tema,pino,p===1)}
    ${!portada&&p>=2&&[0,2].includes(tema)?'':Array.from({length:33},(_,i)=>`<g transform="translate(${(i*167+39)%1600} ${560+(i*53)%270})" opacity=".64"><path d="M-8 1Q0 -3 0 -10Q6 -3 8 1" fill="#92edc4"/><circle r="${i%5+2}" cy="-12" fill="${['#ffb6b9','#fff9b0','#9eefff'][i%3]}"/></g>`).join('')}
    </svg>`;
}

// Los paisajes se dibujan a la misma resolución que el camino. Las luces
// respetan la preferencia de movimiento reducido de la tableta.
function paraje(tema,pino,castilloMusical) {
  const grupo=(x,y,s,arte)=>`<g transform="translate(${x} ${y}) scale(${s})">${arte}</g>`;
  const n=(longitud,fn)=>Array.from({length:longitud},(_,i)=>fn(i)).join('');
  const bosque=[[30,635,1.7],[141,652,1],[1480,492,.58],[1550,527,.83],[1568,725,1.1],[76,741,.73]].map(q=>pino(...q)).join('');
  const nube=`<path d="M-112 0a39 39 0 0 1 39-39q20-74 99-48q34 12 44 41a35 35 0 0 1 33 20C147-30 162 40 102 40H-64Q-111 40-112 0" fill="#fff3f4"/>
    <path d="M-112 0Q-70 38-34-5Q5 24 42 0Q61 22 134 7Q131 40 100 40H-64Q-111 40-112 0" fill="#edc2e4"/>`;
  const faro=`<ellipse cy="8" rx="165" ry="24" fill="#286fb4"/><path d="M-168 0Q-127-49-56-44Q-13-67 68-40Q160-32 165 1Q26 33-168 0" fill="#ffdc88"/>
    <path d="M-153-13Q-126-44-60-45Q-20-68 67-41Q114-38 151-13Q8 8-153-13" fill="#4ec292"/>
    <path d="M-51-24L-32-160H32L54-24Z" fill="#fff7e6"/>
    <path d="M-42-92L-36-132H36L44-92Z M-51-24L-45-58H46L54-24Z" fill="#f0616f"/>
    <path d="M-32-24V-54Q-16-80 0-54V-24" fill="#443678"/>
    <path d="M-28-166V-207H28V-166Z" fill="#fff8ac" stroke="#554482" stroke-width="9"/>
    <path d="M-51-156H51M-48-209H48M0-233V-262" stroke="#554482" stroke-width="12" stroke-linecap="round"/>
    <path d="M-44-215Q0-283 44-215Z" fill="#fb6678"/><circle cy="-184" r="32" fill="#fff7a6" opacity=".42"/>
    <path d="M30-192L222-249V-152L30-174Z" fill="#fffbd4" opacity=".33"/>`;
  const agua=(luna=false)=>`<path d="M0 539Q360 506 706 546T1600 522V900H0Z" fill="${luna?'#433a95':'#2ba5c7'}"/>
    <path d="M0 680Q410 595 768 679T1600 627V900H0Z" fill="${luna?'#28286c':'#2886b9'}"/>
    ${n(32,i=>`<path d="M${i*373%1600} ${555+i*101%316} q12 8 24 0t26 0" fill="none" stroke="${luna?'#999bef':'#aff4ed'}" stroke-width="${i%3+3}" opacity=".55" stroke-linecap="round"/>`)}`;
  const concha=`<path d="M-25 2Q-72-16-54-44Q-49-55-34-51Q-14-79 0-62Q18-79 34-51Q58-51 58-28Q58-14 24 2" fill="#ffb6c7" stroke="#e778a0" stroke-width="4"/>
    <path d="M-37-46L-15 0M0-60V-4M35-46L16 0" stroke="#ed8fab" stroke-width="7" fill="none"/><ellipse rx="46" ry="18" fill="#f789a9"/><ellipse rx="35" ry="10" fill="#ac4e86"/>
    <circle cy="-16" r="24" fill="#fff5d0"/><circle cx="-4" cy="-20" r="19" fill="#fff"/><path d="M12-25L18-42L23-26L37-19L22-16L18-1L14-16L1-20Z" fill="#fff"/>`;
  const gema=(x,y,s,a,b,rot=0)=>grupo(x,y,s,`<g transform="rotate(${rot})">
    <path d="M-46 0V-128L0-218L46-128V0Z" fill="${a}" stroke="#f6e9ff" stroke-width="4"/>
    <path d="M-46-128L0-218L-15-116ZM-46 0V-128L-15-116V0" fill="#fff" opacity=".46"/>
    <path d="M46 0V-128L0-218L18-121V0" fill="${b}"/>
    <path d="M-45-128L-14-113L18-121L45-128M-14-113V0" stroke="#fff" stroke-width="4" opacity=".54" fill="none"/>
    <path d="M10-155L15-185L20-155L39-148L20-142L15-117L10-142L-9-148Z" fill="white"/></g>`);
  const flor=(color,centro)=>`<path d="M0 57Q-38 48-43 26Q-18 20-3 46Q0 20 0 8Q6 20 3 46Q18 20 43 26Q38 48 0 57" fill="#52b995"/>
    ${n(6,i=>`<ellipse rx="13" ry="18" cy="-21" transform="rotate(${i*60})" fill="${color}"/>`)}<circle r="17" fill="${centro}"/><circle r="5" cx="-4" cy="-6" fill="#fff3bc"/>`;
  const arbol=`<ellipse cy="4" rx="180" ry="27" fill="#18465e" opacity=".4"/><path d="M-101 0Q-24-33-43-158L-98-217L-28-185L14-278L63-250L50-160L102-206L61-100Q46-39 102 0Z" fill="#904663"/>
    <path d="M-22-148Q18-31-50-9L-9-64L-22-148" fill="#713455"/><path d="M-36 0V-53a36 36 0 0 1 72 0V0Z" fill="#ffdb76" stroke="#692e55" stroke-width="9"/>
    <path d="M-20-9V-47M1-9V-58M21-9V-47" stroke="#fc9761" stroke-width="6"/>
    ${[[-113,-155,65],[92,-183,83],[-69,-235,81],[16,-261,92],[17,-179,77]].map(([x,y,r],j)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${j%2?'#266c71':'#1f6263'}"/><circle cx="${x-9}" cy="${y-23}" r="${r*.79}" fill="${j%2?'#389c82':'#4aac84'}"/>`).join('')}
    ${n(20,i=>`<circle cx="${Math.sin(i*43)*125}" cy="${-157-i*41%109}" r="5" fill="#bbec94" opacity=".8"/>`)}`;
  const lago=[[25,635,.84],[269,686,1],[441,768,.68],[1238,662,.84],[1512,623,1.5]];
  if(castilloMusical||tema===1)return castillo(1300,300,.78)+bosque;
  if(tema===2)return agua()+grupo(1315,365,.91,faro)+grupo(1250,688,1,concha)+grupo(175,738,.63,concha)+grupo(535,673,.53,concha)+
    n(4,i=>grupo(677+i*100,215-(i*61)%73,.43+i*.09,'<path d="M-51-22Q-12-26 0 0Q12-26 50-22" stroke="#fff" fill="none" stroke-width="9" stroke-linecap="round"/>'));
  if(tema===3)return bosque+grupo(1306,387,.74,arbol)+grupo(1539,702,1.09,arbol)+grupo(-15,646,.9,arbol)+n(36,i=>grupo(40+i*181%1550,268+i*167%464,.36+i%5*.12,`<g class="titila" style="animation-delay:-${(i%7)*.47}s"><circle r="31" fill="#f9ff95" opacity=".14"/><circle r="15" fill="#fbffa3" opacity=".33"/><circle r="7" fill="#fffeca"/></g>`));
  if(tema===4)return [[1290,376,1.02],[149,703,.52],[1500,719,.85],[518,628,.36],[890,701,.43]].map(([x,y,s])=>grupo(x,y,s,`<ellipse rx="157" ry="21" fill="#3f458f"/>${gema(-50,0,.78,'#b396fc','#8655e4',-27)}${gema(45,0,.77,'#f897d3','#b450bf',27)}${gema(0,2,1.11,'#87e9ff','#4899e6')}`)).join('');
  if(tema===5)return n(9,i=>`<path d="M1033 325a244 179 0 0 1 488 0" transform="translate(0 ${i*10})" stroke="${['#ff7678','#ffa057','#ffe589','#ffefc7','#78dcaa','#6bcfff','#9b91fa','#c9a0ed','#f8c3f2'][i]}" stroke-width="11" fill="none"/>`)+[[1090,355,.85],[1479,336,.95],[228,734,1.35],[1315,690,1.41],[805,660,.98]].map(([x,y,s])=>grupo(x,y,s,nube+grupo(21,-87,1.26,flor('#f96c93','#ffd469'))+grupo(-61,-58,.73,flor('#fff','#ffb84d')))).join('');
  return agua(true)+grupo(1308,264,.92,`<path d="M37-114A124 124 0 1 0 119 43A106 106 0 0 1 37-114Z" fill="#ffebac"/>
    <path d="${estrellaPath(62,-35,37)}" fill="#fff5be"/><path d="${estrellaPath(113,-89,16)}" fill="#fff"/>`)+lago.map(([x,y,s])=>grupo(x,y,s,`<path d="M69 22A86 26 0 1 1 79-10L19 8Z" fill="#428e94"/>${grupo(-15,-26,.83,flor('#e7b4ff','#ffd785'))}`)).join('');
}
