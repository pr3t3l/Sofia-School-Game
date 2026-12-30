'use strict';
const iconosClase = [
  '🍪','🔢','🦴','🍰','➕','🧮','🐾','🪨','🖐️','🪙','🛍️','🔉','🐥','🐚'
];
function iconoDelCamino(d) {
  const tipo=DESTREZAS[d].plan.tipo;
  if(tipo==='cincomas')return Arte.mano(5)+Arte.mano(2,true);
  if(tipo==='cambio')return Arte.moneda(5,true);
  if(tipo==='monedas')return Arte.moneda(5,false)+Arte.moneda(1,false);
  return iconosClase[clasicas.indexOf(d)];
}
const ilustracionClase = {
  presupuesto:'🛒',pesaEn:'⚖️',chsh:'🧀',ordenar:'💬',segmentar:'🔊',describir:'🍎',
  centavos:'🪙',grupos:'💰',decenas:'🧮',serie:'🪜',compararCifras:'🔢',cubos:'🧊',resta:'➖',parejas10:'🔟',pulsos:'🥁',
  patrones:'🔶',figura:'🔺',lados:'⬡',solidos:'🎲',posicion:'⚽',longitud:'📏',peso:'⚖️',capacidad:'🥛',grafica:'📊',reloj:'🕙',partes:'🍕',
  vocal:'🍎',ultima:'🔤',primera:'📣',rimas:'🎵',unir:'🧩',letras:'🔡',mayuscula:'🔠',frecuentes:'📗',dictado:'✏️',palabras:'🖼️',frase:'📖',terminaS:'🐝',
  sentidos:'👂',vida:'🌱',planta:'🌻',hogar:'🐳',cuidar:'♻️',clima:'⛅',mapa:'🌎',vecinos:'🗺️'
};
const iconosCasa = ['✍️','🧱','🔢','🪙','🏗️','🐇','👏','🔷','🎲','📏','💧','🧸','🌀','🔡','👂','✏️','📝','🎶','🐌','📚','🍓','🌱','🌵','🦫','🌤️','🧲','⛺','🧭','🌍','📖','🕰️','🛒','🤝','🎨','🏛️','📝','📚','🖐️','🧥','🖍️'];
function casoTaller(d) {
  if(!Object.hasOwn(DESTREZAS,d))return null;
  const def=DESTREZAS[d];
  const plan=def.plan;
  const base=CASOS.find(k=>k.id===def.caso);
  return {id:'taller',taller:d,lugar:base?.lugar||'parque',intro:base?.intro||[],fin:'dia_f',
    tipo:plan.tipo,conf:{...plan.conf},rondas:5};
}
function cabecera(esc,salir,idioma) {
  $('#capa').appendChild(botonIco('casa','esq-si',salir));
  $('#capa').appendChild(botonIdioma(null,idioma));
}
ESCENAS.taller=(esc,ctx)=>{
  const {volver='mapa',pagina,grupo=0,lote=0,hecha}=ctx.datos;
  const casa=grupo===6,original=grupo===0;
  const titulo=casa?t('En familia','Together'):original?t('Del camino','On the trail'):local(MATERIAS[grupo-1]);
  const lista=casa?Object.keys(FAMILIA):original?ordenDeViaje(clasicas,['Cinco y algo más','La moneda de cinco','Pagar con monedas','Reconocer el sonido inicial']):Object.keys(FICHAS).filter(k=>FICHAS[k][0]===grupo-1);
  const paginas=Math.ceil(lista.length/8);
  const irGrupo=(g,j=0)=>ir('taller',{volver,pagina,grupo:g,lote:j});
  const regreso={volver,pagina,grupo,lote};
  const volverMapa=()=>ir(volver,{pagina});
  esc.innerHTML=paisaje(0,true)+`<div class="taller-titulo">${LIBRO}<h1>${t('Practicar','Practice')}</h1></div><div class="materias"></div>
    <div class="aula-panel"><h2>${titulo} <span>${lote+1} / ${paginas}</span></h2><div class="lista-fichas"></div></div>`;
  cabecera(esc,volverMapa,()=>irGrupo(grupo,lote));
  const materias=$('.materias',esc);
  [t('Del camino','On the trail'),...MATERIAS.map(local),t('En familia','Together')].forEach((nombre,j)=>{
    const b=accion(materias,j===grupo?'seleccionada':'',`<i>${['🐾','🧮','📐','📖','🌱','🌍','🤝'][j]}</i>${nombre}`,()=>irGrupo(j));
    b.dataset.grupo=j; b.setAttribute('aria-pressed',String(grupo===j));
  });
  const listaEl=$('.lista-fichas',esc);
  lista.slice(lote*8,lote*8+8).forEach(k=>{
    const d=casa?null:original?k:FICHAS[k][1];
    const nombre=casa?local(FAMILIA[k].slice(1,3)):t(d,k==='Cinco y algo más'?'Five and some more':DESTREZAS[d].en);
    const icono=casa?iconosCasa[Object.keys(FAMILIA).indexOf(k)]:original?iconoDelCamino(k):ilustracionClase[k];
    const veces=casa?E.viaje.familia[k]:E.viaje.taller[d];
    const b=accion(listaEl,'ficha-taller',`<span>${icono}</span><strong>${nombre}</strong>${veces?`<i>${HECHO}</i>`:''}`,()=>{
      if(casa)ir('familia',{k,regreso});
      else ir('caso',{id:'taller',actividad:d,regreso});
    },nombre);
    b.dataset.ficha=k;
  });
  if(paginas>1) {
    accion(esc,'mover-mundo anterior',flecha(-1),()=>irGrupo(grupo,lote-1),t('Anterior','Previous')).disabled=!lote;
    accion(esc,'mover-mundo posterior',flecha(1),()=>irGrupo(grupo,lote+1),t('Siguiente','Next')).disabled=lote===paginas-1;
  }
  if(casoDelDia().rondas) {
    const hechaHoy=E.dia.fecha===hoy();
    accion(esc,'dia acceso'+(hechaHoy?' hecha':''),Arte.ico.manos+`<span>${hechaHoy?t('Repetir repaso','Review again'):t('Repaso de hoy','Today’s review')}</span>${hechaHoy?HECHO:''}`,()=>ir('caso',{id:'dia',regreso}));
  }
  accion(esc,'meta-mapa',Arte.ico.jugar+t('Volver','Back'),volverMapa);
  accion(esc,'acceso ir-libros',LIBRO+t('Libros','Books'),()=>ir('libros',{desde:{escena:'taller',datos:regreso}}));
  if(hecha) {
    const cartel=el(`<div class="familia-bien" role="status">${HECHO}${t('¡Misión en familia completada!','Family mission complete!')}</div>`);
    esc.appendChild(cartel); confeti();sfx.bien();setTimeout(()=>cartel.remove(),2200);
  }else if(!E.visto.taller){
    E.visto.taller=true;guardar();decir('av_taller');
  }
};
const ABC_ATLAS='apple bat cat dog egg fish goat hat igloo jet kid log map net octopus pen queen rat sun top umbrella van web fox yam zip'.split(' ');
function prepararPizarra(canvas) {
  const pincel=canvas.getContext('2d');
  pincel.lineWidth=11;pincel.lineCap=pincel.lineJoin='round';pincel.strokeStyle='#6b3bb8';
  let dedo=null;
  const punto=e=>{
    const r=canvas.getBoundingClientRect();
    return [(e.clientX-r.x)*canvas.width/r.width,(e.clientY-r.y)*canvas.height/r.height];
  };
  canvas.onpointerdown=e=>{
    if(dedo!==null)return;
    dedo=e.pointerId;canvas.setPointerCapture(dedo);
    const [x,y]=punto(e);pincel.beginPath();pincel.moveTo(x,y);pincel.lineTo(x+.1,y+.1);pincel.stroke();
  };
  canvas.onpointermove=e=>{
    if(e.pointerId!==dedo)return;
    pincel.lineTo(...punto(e));pincel.stroke();
  };
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{dedo=null;};
  return { borrar:()=>pincel.clearRect(0,0,canvas.width,canvas.height), color:tinta=>{pincel.strokeStyle=tinta;} };
}
ESCENAS.familia=(esc,ctx)=>{
  const {k,regreso}=ctx.datos,datos=FAMILIA[k],tipo=datos[7];
  const salir=()=>ir('taller',regreso);
  let ejemplo=ctx.datos.ejemplo||0, mostrando=false;
  esc.innerHTML=paisaje(0,true)+`<div class="familia-titulo">${local(datos.slice(1,3))}</div>
    <div class="familia-panel"><section><h2>${t('Para hacer juntos','Try together')}</h2><p>${local(datos.slice(3,5))}</p>
    <p class="pista-casa" hidden>${local(datos.slice(5,7))}</p></section>
    <div class="hoja"><div class="hoja-cab"></div><div class="papel"><div class="modelo"></div><canvas width="760" height="366"></canvas></div><div class="herramientas"></div></div></div>`;
  cabecera(esc,salir,()=>ir('familia',{...ctx.datos,ejemplo}));
  const herramientas=$('.herramientas',esc),modelo=$('.modelo',esc),cab=$('.hoja-cab',esc);
  accion(esc,'acceso voz-casa',Arte.ico.oir+t('Instrucciones','Instructions'),()=>decir('mis_'+k));
  if(['pueblos','biblioteca'].includes(k))accion(herramientas,'boton-casa',LIBRO+t('Leer juntos','Read together'),()=>ir('libros',{pueblos:k==='pueblos',desde:{escena:'familia',datos:{...ctx.datos,ejemplo}}}));
  const {borrar:limpiar,color}=prepararPizarra($('.papel canvas',esc));
  const dictado=PALABRAS.dictado.split(' ').concat(ORACIONES);
  const max={numeros:21,letras:26,trazos:5,dictado:dictado.length,fraseDibujo:FRASES_FOTO.length,cincoSonidos:CINCO_SONIDOS.length}[tipo];
  function sonido() {
    if(tipo==='cincoSonidos')decir('wd_'+CINCO_SONIDOS[ejemplo][1]);
    if(tipo==='relato')decir('wd_mini');
    if(tipo==='letras')decir(['abc_'+letrasABC[ejemplo],'wd_'+ABC_ATLAS[ejemplo]]);
    if(tipo==='dictado')decir(ejemplo<dictado.length-ORACIONES.length?'wd_'+dictado[ejemplo]:'line_'+(ejemplo-dictado.length+ORACIONES.length));
  }
  function dibujar() {
    mostrando=false;limpiar();cab.innerHTML='';
    if(!max){
      if(tipo==='relato'){
        cab.textContent=RELATO;cab.lang='en';cab.classList.add('relato');
      } else cab.textContent=t('Dibuja tu idea','Sketch your idea');
      if(tipo==='sueter')modelo.innerHTML=forma('<path d="M29 9L10 22L2 57L17 64L26 39V93H74V39L83 64L98 57L90 22L71 9H62Q50 26 38 9Z" fill="none" stroke="#5a368a" stroke-width="3"/>');
      return;
    }
    const mover=delta=>{pararVoz();ejemplo=(ejemplo+max+delta)%max;dibujar();sonido();};
    accion(cab,'pasito',flecha(-1),()=>mover(-1),t('Anterior','Previous'));
    const titulo=el(`<strong>${ejemplo+1} / ${max}</strong>`);
    cab.appendChild(titulo);
    if(tipo==='numeros')modelo.innerHTML=numero(ejemplo,{alto:209,traza:true});
    if(tipo==='letras'){
      const l=letrasABC[ejemplo];modelo.textContent=l.toUpperCase()+' '+l;
      titulo.textContent=ABC_ATLAS[ejemplo];
    }
    if(tipo==='trazos')modelo.innerHTML=forma(`<path stroke="#593795" d="${['M17 50H94','M53 15V86','M15 50a35 35 0 1 0 70 0a35 35 0 1 0 -70 0','M4 68Q22 10 42 68Q61 10 86 68','M2 78L25 22L48 78L71 22L94 78'][ejemplo]}" fill="none" stroke-width="4"/>`);
    if(tipo==='fraseDibujo'||tipo==='cincoSonidos'){
      const [icono,palabra]=tipo==='fraseDibujo'?FRASES_FOTO[ejemplo]:CINCO_SONIDOS[ejemplo];
      titulo.textContent=icono;titulo.classList.add('palabra-foto');
      accion(cab,'texto',t('Ver','Show'),b=>{mostrando=!mostrando;titulo.textContent=mostrando?palabra:icono;titulo.classList.toggle('palabra-foto',!mostrando);b.textContent=mostrando?t('Ocultar','Hide'):t('Ver','Show');});
    }
    if(tipo==='dictado'){
      const palabras=PALABRAS.dictado.split(' ').length;
      titulo.textContent=ejemplo>=palabras?t('Oración','Sentence'):rotar(['CVC','CVCC','CCVC','CCVCC','CCCVC'],ejemplo);
      if(ejemplo<palabras)titulo.textContent+=` · ${ejemplo+1}`;
      accion(cab,'texto',t('Ver','Show'),b=>{mostrando=!mostrando;titulo.textContent=mostrando?dictado[ejemplo]:'?';b.textContent=mostrando?t('Ocultar','Hide'):t('Ver','Show');});
    }
    accion(cab,'pasito',flecha(1),()=>mover(1),t('Siguiente','Next'));
  }
  dibujar();
  if(tipo==='tabla') {
    $('.papel',esc).classList.add('tabla100');
    for(let n=1;n<=100;n++)accion(modelo,'',String(n),b=>{b.classList.toggle('marcada');sfx.pop();});
    cab.textContent=t('Toca para marcar','Tap to mark');
  }
  if(['retrato','sueter'].includes(k)) {
    for(const [valor,es,en] of [['#6b3bb8','Violeta','Purple'],['#da3e69','Rosa','Pink'],['#218362','Verde','Green'],['#2053ba','Azul','Blue'],['#f4a216','Dorado','Gold'],['#663b2e','Marrón','Brown']]){
      const elegir=accion(herramientas,'pintura','',b=>{
        color(valor);
        herramientas.querySelectorAll('.pintura').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      },t(es,en));
      elegir.style.background=valor;elegir.setAttribute('aria-pressed',String(valor==='#6b3bb8'));
    }
  }
  if(['dictado','letras','relato','cincoSonidos'].includes(tipo))accion(herramientas,'boton-casa',Arte.ico.oir+t('Oír','Listen'),sonido);
  accion(herramientas,'boton-casa',t('Borrar','Clear'),()=>{limpiar();$$('.marcada',modelo).forEach(x=>x.classList.remove('marcada'));});
  accion($('section',esc),'boton-casa',t('Ver guía','Show guide'),b=>{
    const guia=$('.pista-casa',esc); guia.hidden=!guia.hidden;b.textContent=guia.hidden?t('Ver guía','Show guide'):t('Ocultar guía','Hide guide');
  });
  accion(esc,'meta-mapa',HECHO+t('Lo hicimos juntos','We did it together'),()=>{
    E.viaje.familia[k]=(E.viaje.familia[k]||0)+1;
    guardar();ir('taller',{...regreso,hecha:true});
  });
  if(tipo==='dictado')sonido();
};
