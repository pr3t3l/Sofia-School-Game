'use strict';

function accion(padre,clase,contenido,fn,etiqueta) {
  const b=el(`<button class="${clase}" type="button">${contenido}</button>`);
  if(etiqueta)b.setAttribute('aria-label',etiqueta);
  b.addEventListener('click',()=>{
    if(!b.isConnected || b.disabled)return;
    audioListo(); sfx.pop(); fn(b);
  });
  padre.appendChild(b);
  return b;
}
const nivelTexto=n=>`${t('Nivel','Level')} ${n}`;
const flecha=signo=>`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="${signo>0?'M21 11L40 30L21 49':'M39 11L20 30L39 49'}" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
const estrellas=()=>`<div class="marcador" aria-label="${E.estrellas} ${t('de 3 estrellas','of 3 stars')}">${[1,2,3].map(i=>Arte.estrella(i<=E.estrellas,61)).join('')}</div>`;
const tallerBoton=()=>LIBRO+`<strong>${t('Practicar','Practice')}</strong>`;
const premioBoton=()=>COFRE+`<strong>${t('Mis premios','My prizes')}</strong><b>${cantidadPremios()}</b>`;
function aNivel(n) {
  if(!disponible(n))return;
  ir('caso',{id:n>BASE?n:CASOS[n-1].id,nivel:n});
}
function premioPara(n) {
  return `${nombrePin(n)} · ${nivelTexto(n)}`;
}
function portada(esc) {
  const nivel=siguiente(E);
  esc.innerHTML=paisaje(1,true)+`<div class="titulo-logo"><span>Wildstar</span><small>${TEXTO[E.idioma].sub}</small></div>
    <div class="ti-ws">${Arte.wildstar(E.visto.prologo?E.estrellas:3)}${compañero()}</div>
    <div class="ti-lupa">${Arte.lupa()}</div>
    <button type="button" class="offline" aria-live="polite"></button>`;
  const estado=$('.offline',esc);actualizarAviso(estado);estado.onclick=prepararOffline;
  if(E.visto.prologo)esc.insertAdjacentHTML('beforeend',`<div class="destino-inicio">${mundo(paginaDe(nivel))}</div>`);
  accion(esc,'jugar principal',`${Arte.ico.jugar}<span>${E.visto.prologo?t('Continuar','Continue'):t('Empezar','Start')}<small>${nivelTexto(nivel)}${E.viaje.paso?.hechos.length?' · '+E.viaje.paso.hechos.length+'/'+(CASOS[nivel-1]?.rondas||5):''}</small></span>`,()=>{
    sfx.brillo(); musica(true);ir(E.visto.prologo?'mapa':'prologo',{vuelve:true});
  });
  accion(esc,'acceso inicio-taller',tallerBoton(),()=>ir('taller',{volver:'titulo'}));
  accion(esc,'acceso inicio-premios',premioBoton(),()=>ir('album',{volver:'titulo'}));
  esc.appendChild(botonIdioma($('.ti-lupa',esc),()=>ir('titulo')));
}
function posiciones(p) {
  return p===0?[[230,626],[397,484],[267,302],[493,303],[672,437],[636,635],[851,647],[1033,507],[955,302],[1184,296],[1324,562]]:
    p===1?[[372,576],[794,366],[1204,599]]:[
      [[248,560],[474,345],[671,586],[853,346],[1050,583],[1318,475]],
      [[250,505],[459,594],[637,348],[864,487],[1054,329],[1330,550]],
      [[227,553],[452,347],[668,462],[830,605],[1040,367],[1329,550]],
      [[239,560],[437,374],[647,504],[888,328],[1068,541],[1328,467]],
      [[258,598],[451,413],[652,571],[849,322],[1030,480],[1322,562]],
      [[240,450],[453,593],[659,405],[862,556],[1068,360],[1305,487]]
    ][(p-2)%6];
}
function trazar(pts) {
  return pts.map(([x,y],i)=>{
    if(!i)return `M${x} ${y}`;
    const [a,b]=pts[i-1],h=(x-a)*.49;
    return `C${a+h} ${b} ${x-h} ${y} ${x} ${y}`;
  }).join(' ');
}
function avisoDescanso(esc,lupa) {
  J.avisoDescanso=J.casosSesion;
  const caja=el(`<div class="descanso" role="dialog" aria-label="${t('Un descanso','A break')}">
    <h2>${t('¿Seguimos o descansamos?','Keep playing or take a break?')}</h2>
    <p>${falloArchivo&&falloLocal?t('Pide ayuda para guardar tu partida.','Ask for help saving your game.'):t('Tu aventura está guardada.','Your adventure is saved.')}</p></div>`);
  const resto=[...esc.querySelectorAll('button'),$('#capa')];
  resto.forEach(b=>b.inert=true);
  caja.appendChild(botonIco('jugar','oro',()=>{resto.forEach(b=>b.inert=false);caja.remove();decir('m_sig',lupa);}));
  caja.appendChild(botonIco('luna','',()=>{$('#capa').inert=false;ir('titulo');}));
  esc.appendChild(caja); decir('av_alto',lupa);
}
ESCENAS.mapa = async (esc,ctx)=>{
  musica(true);
  const sig=siguiente(E),actual=paginaDe(sig),datos=ctx.datos;
  const destino=datos.pagina ?? (datos.lectura===false?0:datos.lectura===true?1:actual);
  const p=mundoAbierto(destino)?destino:actual;
  const pts=posiciones(p),inicio=inicioDe(p);
  const niveles=pts.map((_,j)=>inicio+j);
  const sigue=niveles.find(n=>!superado(n)&&disponible(n));
  const foco=sigue || niveles.at(-1);
  const d=trazar(pts),avance=trazar(pts.slice(0,niveles.indexOf(foco)+1));
  const hechos=niveles.filter(n=>superado(n)).length;
  const fondo=p===0?Fondo.dia()+decoMapa():paisaje(p);
  esc.innerHTML=fondo+`<svg class="camino" viewBox="0 0 1600 900" aria-hidden="true">
    <path class="c0" d="${d}"/><path class="c1" d="${d}"/><path class="c1 recorrido" d="${avance}"/><path class="c2" d="${d}"/></svg>
    <div class="mapa-guia">${Arte.lupa()}</div>
    <div class="mundo"><small>${t('MUNDO','WORLD')} ${p+1}</small><b>${mundo(p)}</b><span>${hechos}/${pts.length}</span></div>${estrellas()}`;
  const lupa=$('.mapa-guia',esc);
  $('#capa').appendChild(botonIco('casa','esq-si',()=>ir('titulo')));
  $('#capa').appendChild(botonIdioma(lupa,()=>ir('mapa',{pagina:p})));
  accion(esc,'acceso mapa-premios',premioBoton(),()=>ir('album',{volver:'mapa',pagina:p}));
  accion(esc,'acceso mapa-taller',tallerBoton(),()=>ir('taller',{volver:'mapa',pagina:p}));
  if(p)accion(esc,'mover-mundo anterior rd-portal',flecha(-1),()=>ir('mapa',{pagina:p-1}),mundo(p-1));
  const abierto=mundoAbierto(p+1);
  const boton=accion(esc,'mover-mundo posterior'+(p?'':' rd-portal'),abierto?flecha(1):Arte.ico.candado,
    ()=>abierto?ir('mapa',{pagina:p+1}):decir('m_bloq',lupa),mundo(p+1));
  if(!abierto)boton.setAttribute('aria-disabled','true');
  niveles.forEach((n,i)=>{
    const [x,y]=pts[i],c=CASOS[n-1];
    const estado=superado(n)?'hecho':n===sigue?'actual':disponible(n)?'abierto':'cerrado';
    const texto=`${nivelTexto(n)} · ${tituloNivel(n)} · ${local({hecho:['Superado','Completed'],actual:['Siguiente','Next'],abierto:['Abierto','Open'],cerrado:['Cerrado','Locked']}[estado])}`;
    const num=n<100?numero(n,{alto:62,color:'#fff',grueso:18}):`<strong style="font-size:${Math.min(43,164/String(n).length)}px">${n}</strong>`;
    const b=accion(esc,'nodo '+estado,estado==='cerrado'?Arte.ico.candado:num,b=>{
      if(!disponible(n)){sfx.casi();decir('m_bloq',lupa);b.classList.add('tiembla');setTimeout(()=>b.classList.remove('tiembla'),500);return;}
      aNivel(n);
    },texto);
    b.dataset.caso=c?.id||n; b.dataset.nivel=n;
    b.style.left=x-62+'px';b.style.top=y-62+'px';
    if(estado==='actual')b.setAttribute('aria-current','step');
    if(estado==='hecho') b.insertAdjacentHTML('beforeend',`<span class="marca-hecha">${HECHO}</span>`);
    if(estado!=='cerrado') {
      const icono=c?.tipo==='cincomas'?Arte.mano(5):['cambio','monedas'].includes(c?.tipo)?Arte.moneda(5,c.tipo==='cambio'):n>BASE?medalla(n):'';
      if(icono)b.insertAdjacentHTML('beforeend',`<span class="insignia">${icono}</span>`);
    }
  });
  const anterior=niveles.includes(datos.recien)?datos.recien:foco;
  const pos=n=>{const [x,y]=pts[n-inicio];return [x-113,y-189];};
  const ficha=el(`<div class="ficha" style="left:${pos(anterior)[0]}px;top:${pos(anterior)[1]}px">${Arte.wildstar(E.estrellas)}${compañero()}</div>`);
  esc.appendChild(ficha);
  const enCamino=actual===p;
  accion(esc,'meta-mapa',`${enCamino?Arte.ico.jugar:flecha(1)}<span>${enCamino?nivelTexto(sig):t('Volver al nivel','Back to level')+' '+sig}<small>${tituloNivel(sig)}</small></span>`,()=>enCamino?aNivel(sig):ir('mapa'));
  await espera(300);if(!ctx.vivo())return;
  if(anterior!==foco) {
    ficha.style.left=pos(foco)[0]+'px'; ficha.style.top=pos(foco)[1]+'px';
    sfx.paso();await espera(520);sfx.paso();await espera(640);
  }
  if(datos.recien&&J.casosSesion-Number(J.avisoDescanso)>=2)avisoDescanso(esc,lupa);
  else if(!E.visto.mapa&&p===0){E.visto.mapa=true;guardar();await decir('m_hola',lupa);}
  else if(datos.vuelve||datos.recien) {
    const nueva=datos.recien && sig===inicio;
    await decir(nueva?(p===1?'av_valle':p===2?'av_castillo':(p-3)%6===0?'av_isla':'av_viaje'):datos.vuelve?'m_volver':'m_sig',lupa);
  }
};
ESCENAS.premio=(esc,ctx)=>{
  const {nivel,estrella}=ctx.datos;
  const frase=estrella===3?t('¡Las tres estrellas brillan!','All three stars shine!'):estrella===2?t('¡La segunda estrella!','The second star!'):estrella===1?t('¡La primera estrella!','The first star!'):nivel<=AMIGOS.length?t('¡Un nuevo amigo!','A new friend!'):t('¡Una nueva insignia!','A new badge!');
  esc.innerHTML=paisaje(0,true)+`<div class="premio-fondo"></div><div class="ti-ws">${Arte.wildstar(E.estrellas)}${compañero()}</div><div class="ti-lupa">${Arte.lupa()}</div>
    <div class="premio-tarjeta"><small>${nivelTexto(nivel)} · ${t('Superado','Completed')} ✓</small><h1>${frase}</h1>
    <div class="premio-grande">${medalla(nivel)}</div><strong>${nombrePin(nivel)}</strong>
    <p>${t('Tu colección','Your collection')} · ${cantidadPremios()}</p></div>${estrellas()}`;
  const continuar=()=>ir('mapa',{recien:nivel});
  accion(esc,'acceso ver-album',COFRE+t('Mis premios','My prizes'),()=>ir('album',{volver:'mapa',pagina:paginaDe(siguiente(E)),recien:nivel,foco:nivel}));
  accion(esc,'acceso usar-pin',HECHO+t('Llevar conmigo','Take along'),()=>{E.viaje.pin=nivel;guardar();continuar();});
  // Las misiones de conversación y dibujo siguen una rueda propia y son opcionales.
  const llaves=Object.keys(FAMILIA),mision=(nivel-1)%llaves.length;
  const k=llaves[mision],grupo=6,lote=Math.floor(mision/8);
  accion(esc,'mision-premio',`<i>${iconosCasa[mision]}</i><span>${t('En familia','Together')}<small>${local(FAMILIA[k].slice(1,3))}</small></span>`,
    ()=>ir('familia',{k,regreso:{volver:'mapa',grupo,lote}}));
  const indice=(nivel-1)%LECTURAS.length,libro=LECTURAS[indice];
  accion(esc,'mision-premio libro-premio',`<i>${libro[0]}</i><span>${t('Leer juntos','Read together')}<small>${local(libro[1])}</small></span>`,
    ()=>ir('libros',{indice,desde:{escena:'mapa',datos:{recien:nivel}}}));
  accion(esc,'meta-mapa siguiente-mapa',Arte.ico.jugar+`<span>${t('Al mapa','Map')}<small>${nivelTexto(siguiente(E))}</small></span>`,continuar);
  $('#capa').appendChild(botonIco('casa','esq-si',()=>ir('titulo')));
  sfx.brillo();confeti();decir(estrella===2?'av_segunda':estrella===3?'av_tercera':'av_premio',$('.ti-lupa',esc));
};
ESCENAS.album=(esc,ctx)=>{
  const {volver='mapa',pagina,recien}=ctx.datos;
  const ultimo=Math.max(BASE,BASE+E.viaje.extra), elegido=ctx.datos.foco || (E.viaje.extra?ultimo:0) || Math.max(1,...CASOS.map((c,i)=>casoHecho(c.id)?i+1:0));
  let lote=Math.floor((elegido-1)/10);
  const tope=Math.floor((ultimo-1)/10);
  const salir=()=>ir(volver,{pagina,recien});
  esc.innerHTML=paisaje(0,true)+`<div class="album-titulo">${COFRE}${t('Mis premios','My prizes')} · ${cantidadPremios()}</div>
    <div class="exhibidor">${Arte.wildstar(E.estrellas)}${compañero()}</div><div class="album-grid"></div>
    <div class="estado-album" aria-live="polite"></div>`;
  $('#capa').appendChild(botonIco('casa','esq-si',salir));
  $('#capa').appendChild(botonIdioma(null,()=>ir('album',{...ctx.datos,foco:lote*10+1})));
  let primera,ultima;
  const pintar=()=>{
    const grid=$('.album-grid',esc);grid.innerHTML='';
    for(let n=lote*10+1;n<=lote*10+10;n++){
      const listo=superado(n),actual=n===E.viaje.pin;
      const b=accion(grid,'premio-item'+(actual?' favorito':''),`${listo?medalla(n):Arte.ico.candado}<span>${n}${listo?' · '+nombrePin(n):''}</span>${actual?'<i>'+HECHO+'</i>':''}`,()=>{
        E.viaje.pin=n;guardar();sfx.brillo();$('.exhibidor',esc).innerHTML=Arte.wildstar(E.estrellas)+compañero();pintar();
      },listo?premioPara(n):nivelTexto(n));
      b.disabled=!listo;b.setAttribute('aria-pressed',String(actual));b.dataset.pin=n;
    }
    $('.estado-album',esc).textContent=E.viaje.pin?t('Viaja contigo','Traveling with you')+' · '+nombrePin(E.viaje.pin):t('Completa un nivel para conocer a tu primer amigo.','Finish a level to meet your first friend.');
    prev.disabled=lote===0;next.disabled=lote===tope;
    if(primera){primera.disabled=prev.disabled;ultima.disabled=next.disabled;}
  };
  const prev=accion(esc,'mover-mundo anterior',flecha(-1),()=>{lote--;pintar();},t('Anterior','Previous'));
  const next=accion(esc,'mover-mundo posterior',flecha(1),()=>{lote++;pintar();},t('Siguiente','Next'));
  if(tope>=2){
    primera=accion(esc,'acceso salto-album inicio',t('Inicio','First'),()=>{lote=0;pintar();});
    ultima=accion(esc,'acceso salto-album reciente',t('Recientes','Latest'),()=>{lote=tope;pintar();});
  }
  accion(esc,'meta-mapa',Arte.ico.jugar+t('Volver','Back'),salir);
  pintar();
  if(cantidadPremios())decir('av_libro');
};
