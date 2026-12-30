'use strict';
// Solo en un perfil de navegador nuevo y aislado. Estas pruebas escriben partidas de prueba.
window.__catalogo = function() {
  function exige(valor,mensaje){if(!valor)throw Error(mensaje);}
  const idiomas=['es','en'],original=E;
  E=nuevoEstado();
  try {
    let combinaciones=0, pistas=0;
    const faltantes=new Set();
    for(const id of idiomas) {
      E.idioma=id;
      const voz=clave=>{
        if(!clave)return;
        const idioma=/^(rd_|wd_|abc_|line_)/.test(clave)?'en':id;
        if(!AUDIO_AULA[idioma][clave]&&!DUR[idioma][clave])faltantes.add(idioma+' '+clave);
      };
      for(const [k,f] of Object.entries(FICHAS)) {
        voz('au_'+k);voz('ay_'+k);
        exige(f.length===7&&!!ilustracionClase[k]&&DESTREZAS[f[1]].en===f[2],k+' sin ficha');
        for(let i=0;i<132;i++)for(const facil of [false,true]) {
          const r=ejercicio(k,i,facil);
          const desc=`${k} ${i} ${id}`;
          exige(r.muestra&&r.clave&&(k==='ordenar'?r.respuesta.length>=3:r.respuesta.length===3),desc+' sin tres alternativas');
          exige(new Set(r.respuesta.map(b=>b.html)).size===r.respuesta.length,desc+' con alternativas repetidas');
          exige(!/undefined|NaN|\[object |<script/i.test(JSON.stringify(r)),desc+' incompleta');
          voz(r.audio);voz(r.solucionAudio);
          r.respuesta.forEach(b=>{exige(b.dato&&b.html!=null,desc+' sin respuesta');voz(b.audio);});
          if(k==='serie') {
            const [a,b]=r.muestra.match(/\d+/g).map(Number);
            exige(+r.respuesta[0].dato===2*b-a,desc+' serie incorrecta');
          }
          if(k==='resta') {
            const total=(r.muestra.match(/<i /g)||[]).length;
            exige(+r.respuesta[0].dato===total-(r.muestra.match(/tachado/g)||[]).length,desc+' resta');
          }
          combinaciones++;
        }
      }
    }
    exige(Object.keys(DESTREZAS).length===60,'catálogo');
    exige(Object.keys(FAMILIA).length===40,'familia');
    exige(Object.values(DESTREZAS).every(d=>d.antes.every(n=>Object.hasOwn(DESTREZAS,n))),'prerrequisito inexistente');
    exige(clasicas.every(n=>TEMAS[temaDe(DESTREZAS[n].plan)]),'faltan lecciones');
    exige(!faltantes.size,'Faltan audios '+[...faltantes].join(', '));
    for(const c of CASOS)E.casos[c.id]={hecho:true,veces:1};
    delete E.casos[10];delete E.casos[11];
    exige(siguiente(E)===15,'partida antigua retrocedió');
    for(let ciclo=0;ciclo<50;ciclo++) {
      const destrezas=new Set();
      for(let j=0;j<23;j++) {
        const n=15+ciclo*23+j; E.viaje.extra=n-15;
        exige(siguiente(E)===n && disponible(n) && !disponible(n+1) && superado(n-1),'nivel '+n);
        const lista=planesDeViaje(n);
        exige(lista.length===5 && lista.every(p=>RONDAS[p.tipo]),'plan '+n);
        lista.slice(0,4).forEach(p=>destrezas.add(p.destreza));
        exige(inicioDe(paginaDe(n))<=n && n-inicioDe(paginaDe(n))<6,'página '+n);
        pistas+=lista.length;
      }
      exige(destrezas.size===60,'rotación incompleta en el ciclo '+ciclo);
    }
    return {combinaciones,pistas,actividades:Object.keys(DESTREZAS).length,misiones:Object.keys(FAMILIA).length};
  } finally {E=original;}
};

window.__ruta = async function(id='es',desde=15,hasta=38) {
  const exige=(x,msg)=>{if(!x)throw Error(msg);};
  const pausa=ms=>new Promise(r=>setTimeout(r,ms));
  J.rapido=true;
  E=nuevoEstado();E.idioma=id;E.visto.prologo=E.visto.mapa=true;
  for(const c of CASOS) E.casos[c.id]={hecho:true,veces:1};
  E.viaje.extra=desde-15;
  E.estrellas=estrellasGanadas(E);
  E.viaje.pin=14;
  ir('mapa');await pausa(100);
  const pasos=[],vistos=new Set();
  for(let n=desde;n<=hasta;n++){
    exige(siguiente(E)===n&&+$('.nodo.actual')?.dataset.nivel===n,'siguiente '+n);
    const antes=E.registro.length;
    $('.meta-mapa').click();await pausa(30);
    exige(J.escena==='caso'&&J.c.nivel===n,'no entró '+n);
    const c=J.c;
    let fallo=false,ayuda=false,fin=Date.now()+40000;
    while(J.escena==='caso'){
      if(Date.now()>fin)throw Error(`nivel ${n}, ${c.plan?.tipo}, ${c.modo}, ${c.indice}`);
      await pausa(10);
      if(c.modo==='mira'||c.enPizarra||$('.cierre')||J.escena!=='caso')continue;
      const luz=$('#escena .luz');
      if(luz){luz.dispatchEvent(new MouseEvent('click',{bubbles:true}));continue;}
      if(!c.libre?.())continue;
      if(c.modo==='sola' && c.plan) {
        vistos.add(c.plan.destreza);
        if(!ayuda&&FICHAS[c.plan.tipo]&&n%4===0){
          ayuda=true;$('#capa .esq-id').click();
          exige(c.enPizarra,'sin ayuda '+c.plan.tipo);continue;
        }
        if(!fallo&&c.indice===1&&n%3===0&&$('.op[data-ok="0"]')){
          fallo=true;$('.op[data-ok="0"]').click();continue;
        }
      }
      if($('.fuente')) {
        const falta=+$('.precio[data-precio]').dataset.precio-Number($('.tapete').dataset.total);
        const cinco=$('.fuente[data-v="5"]');
        (falta>=5&&cinco?cinco:$('.fuente[data-v="1"]'))?.click();
      } else $('.op[data-ok="1"]:not(.bien)')?.click();
    }
    if(J.escena==='final'){
      exige(n===20,'estrella inesperada');await pausa(120);
      ($('.jugar.peq')||$('#capa .esq-sd')).click();await pausa(30);
    }
    exige(J.escena==='premio' && cantidadPremios()===n,'premio '+n);
    exige(E.registro.length===antes+5 && !E.viaje.paso,'respuestas '+n);
    exige(E.registro.slice(-5).every(r=>r.nivel===n),'nivel en registro '+n);
    exige(leerCopia(localStorage.getItem(CLAVE)).viaje.extra===n-14,'respaldo '+n);
    if(n===15){$('.usar-pin').click();exige(E.viaje.pin===15,'compañero');}
    else $('.siguiente-mapa').click();
    await pausa(90);
    if($('.descanso'))$('.descanso .oro').click();
    pasos.push(n);
  }
  if(hasta-desde>=22)exige(vistos.size===60,'faltan '+Object.keys(DESTREZAS).filter(k=>!vistos.has(k)));
  exige(!/undefined|NaN|\[object/.test(informeTexto(id)),'informe incompleto');
  return {id,niveles:pasos.length,siguiente:siguiente(E),destrezas:vistos.size,estrellas:E.estrellas,premios:cantidadPremios(),respuestas:E.registro.length};
};

window.__practicar=async function(id='es'){
  const pausa=ms=>new Promise(r=>setTimeout(r,ms));
  const exige=(x,m)=>{if(!x)throw Error(m);};
  J.rapido=true; E=nuevoEstado();E.idioma=id;E.musica=false;
  ir('titulo');await pausa(25);$('.inicio-taller').click();await pausa(25);
  let total=0;
  const vistas=[];
  for(let grupo=0;grupo<7;grupo++){
    $(`[data-grupo="${grupo}"]`).click();await pausa(25);
    do {
      const teclas=$$('.ficha-taller').map(e=>e.dataset.ficha);
      for(const k of teclas){
        $(`[data-ficha="${k}"]`).click();await pausa(50);
        if(grupo===6){
          exige(J.escena==='familia','pantalla '+k);
          $('section .boton-casa').click();
          exige(!$('.pista-casa').hidden,'guía '+k);
          if($('.tabla100')){
            $$('.modelo button')[16].click();
            exige($('.marcada')?.textContent==='17','tabla');
            $('.herramientas button').click();exige(!$('.marcada'),'limpiar');
          }
          if($('.pasito'))$('.pasito').click();
          if(['pueblos','biblioteca'].includes(k)){
            $('.herramientas button').click();await pausa(20);
            exige(!!$('.libro-abierto'),'no abrió '+k);
            $('.lectura-botones button:last-child').click();
            exige(!$('.pista-lectura').hidden,'guía del libro');
            $('.meta-mapa').click();await pausa(20);
          }
          $('.meta-mapa').click();await pausa(35);
          exige(E.viaje.familia[k]===1,'misión '+k);
          total++;
        } else {
          const c=J.c,d=grupo===0?k:FICHAS[k][1];
          exige(c.caso.taller===d,'destreza '+k);
          const fin=Date.now()+45000;
          let fallos=0;
          while(J.escena==='caso'){
            if(Date.now()>fin)throw Error(k+' se detuvo en '+c.modo+' '+c.r);
            await pausa(9);
            if(c.modo==='mira'||c.enPizarra||$('.cierre')||J.escena!=='caso')continue;
            const luz=$('#escena .luz');
            if(luz){luz.dispatchEvent(new MouseEvent('click',{bubbles:true}));continue;}
            if(!c.libre?.())continue;
            if($('.fuente')){
              const falta=+$('.precio[data-precio]').dataset.precio-Number($('.tapete').dataset.total);
              const cinco=$('.fuente[data-v="5"]');
              (falta>=5&&cinco?cinco:$('.fuente[data-v="1"]'))?.click();
            }else{
              if(grupo>0&&c.modo==='sola'&&c.indice===0&&fallos<2&&$('.op[data-ok="0"]:not([disabled])')){
                fallos++;$('.op[data-ok="0"]:not([disabled])').click();
              }else $('.op[data-ok="1"]:not(.bien)')?.click();
            }
          }
          exige(E.viaje.taller[d]===1&&E.destrezas[d].intentos===5,'métricas '+k);
          if(grupo>0)exige(E.registro.slice(-5)[0].ay===3,'ayudas '+k);
          vistas.push(d);
        }
        exige(J.escena==='taller'&&$(`[data-ficha="${k}"] i`),'volver '+k);
      }
      if(!$('.posterior:enabled'))break;
      $('.posterior').click();await pausa(30);
    }while(true);
  }
  exige(vistas.length===60&&new Set(vistas).size===60&&total===40,'faltan actividades');
  exige(siguiente(E)===1&&cantidadPremios()===0,'la práctica salta el camino');
  exige(E.registro.length===300,'preguntas en práctica');
  exige(Object.keys(E.viaje.lecturas).length===2,'faltan lecturas');
  exige(leerCopia(localStorage.getItem(CLAVE)).registro.length===300,'guardar');
  return {id,destrezas:vistas.length,misiones:total,intentos:E.registro.length};
};

// Separar la sugerencia puntual de práctica de la calificación del informe.
window.__refuerzo=function(){
  const antes=E;
  const exige=(ok,m)=>{if(!ok)throw Error(m);};
  try{
    E=nuevoEstado();
    for(const c of CASOS)E.casos[c.id]={hecho:true,veces:1};
    const d=FICHAS.presupuesto[1],moneda=FICHAS.centavos[1],mano='Cinco y algo más',pagar='Pagar con monedas';
    const registrar=(k,ok,ay=0)=>{
      anotar(k,ok);
      E.registro.push({d:k,f:hoy(),ok:+ok,ay});
    };
    const plan=k=>planesDeViaje(18).some(p=>p.destreza===k&&p.mira&&p.nivel===0);
    for(const k of [...clasicas,moneda])registrar(k,true);
    registrar(d,false);
    exige(!casoDelDia().flojas.includes(d),'una equivocación aislada');
    registrar(d,false);
    exige(estadoDe(d).est==='sin','diagnóstico prematuro');
    exige(plan(d),'no se volvió a enseñar después de dos tropiezos');
    registrar(d,true); registrar(d,true);
    exige(!casoDelDia().flojas.includes(d),'no se retiró la ayuda');
    registrar(moneda,true,3);
    exige(plan(moneda),'no se reforzó un ejercicio muy guiado');
    registrar(moneda,true);
    exige(!casoDelDia().flojas.includes(moneda),'se repite innecesariamente');
    for(const k of clasicas)for(let i=0;i<10;i++)registrar(k,!(k===mano||k===pagar));
    exige(raizDe(pagar)===mano&&plan(mano),'no se refuerza el requisito');
    for(let j=0;j<10;j++)registrar(mano,true);
    exige(casoDelDia().flojas.includes(pagar),'no volvió al tema pendiente');
    E.dominadas[mano]='2020-01-01';
    registrar(mano,false);registrar(mano,false);
    exige(estadoDe(mano).est==='olvido'&&plan(mano),'no se recupera una destreza anterior');
    const sumas=new Set(),series=new Set(),restas=new Set();
    for(let i=0;i<200;i++){
      sumas.add(ejercicio('cubos',i,false).respuesta[0].dato);
      series.add(ejercicio('serie',i,false).respuesta[0].dato);
      restas.add(ejercicio('resta',i,false).clave.split(' ')[0]);
    }
    exige(sumas.size===9&&series.has('120')&&restas.size===9,'faltan variantes aritméticas');
    return {temprano:true,retirado:true,prerrequisito:true,olvido:true};
  }finally{E=antes;}
};
