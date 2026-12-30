'use strict';

// El archivo privado del navegador se actualiza en serie. La copia descargable
// permite conservar la partida aunque se borren todos los datos del sitio.
let pendiente = Promise.resolve(), archivo, falloLocal = false, falloArchivo = false;
const nombreCopia = 'wildstar-progreso.json';
// El archivo privado del navegador y la copia elegida por un adulto no se
// sustituyen entre sí. La segunda se mantiene vinculada solo durante esta visita.
let externo=null, resultadoExterno='';
async function escribir(datos,handle) {
  const salida=await handle.createWritable();
  try { await salida.write(datos); await salida.close(); }
  catch(e){ try{await salida.abort();}catch{} throw e; }
}
function desconectarArchivo(){
  externo=null;resultadoExterno='';
}
async function actualizarExterno(copia,datos) {
  if(!copia || externo!==copia)return;
  try {
    // No sobrescribir una partida editada por otro dispositivo o navegador.
    const anterior=await copia.handle.getFile();
    if(anterior.size!==copia.tamano || (anterior.size&&await anterior.text()!==copia.texto))throw Error();
    if(externo!==copia)return;
    await escribir(datos,copia.handle);
    copia.tamano=new Blob([datos]).size;
    copia.texto=datos;
    resultadoExterno='listo';
  }catch{
    if(externo===copia){externo=null;resultadoExterno='error';}
  }
}
function opcionesDeArchivo(panel,id) {
  if(!window.showSaveFilePicker)return;
  const t=(es,en)=>id==='en'?en:es;
  const b=el('<button class="b gris" type="button" data-a="archivo"></button>');
  const nota=el('<p class="nota copia-externa" role="status"></p>');
  const fila=$('[data-a="csv"]',panel).parentElement;
  fila.appendChild(b);fila.after(nota);
  function actualizar(){
    b.disabled=false;
    b.textContent=externo?t('Desvincular archivo','Unlink file'):t('Elegir archivo automático','Choose autosave file');
    nota.textContent=externo
      ?t(`Se actualiza ${externo.handle.name} mientras esta pestaña siga abierta.`,`Saving to ${externo.handle.name} as long as this tab stays open.`)
      :resultadoExterno==='error'
      ?t('Archivo desconectado. No se pudo escribir o cambió fuera del juego. Descarga una copia JSON.','File disconnected. A write failed or the file changed outside the game. Download a JSON backup.')
      :t('Opcional. Puedes guardar otra copia JSON en una carpeta privada. Vuelve a elegir el archivo cada vez que abras la página.','Optional. Keep an extra JSON backup in a private folder. Choose the file again each time you open this page.');
  }
  actualizar();
  b.onclick=async()=>{
    if(externo){desconectarArchivo();actualizar();return;}
    b.disabled=true;
    try{
      const handle=await window.showSaveFilePicker({
        suggestedName:'Wildstar-'+hoy()+'.json',types:[{description:'Wildstar JSON',accept:{'application/json':['.json']}}],excludeAcceptAllOption:true
      });
      const file=await handle.getFile();
      if(!panel.isConnected)return;
      if(!/\.json$/i.test(file.name)||file.size>5000000)throw Error();
      const texto=await file.text();
      if(file.size) {
        const vieja=leerCopia(texto);
        if(!confirm(t(`El archivo ya contiene el nivel ${siguiente(vieja)}. ¿Sustituirlo por tu partida de nivel ${siguiente(E)}? Para abrir la anterior, cancela y usa Restaurar copia.`,`The file already contains level ${siguiente(vieja)}. Replace it with your current game at level ${siguiente(E)}? To open the old one, cancel and use Restore backup.`)))return;
      }
      externo={handle,tamano:file.size,texto};
      guardar(); await pendiente;
    }catch(e){if(e.name!=='AbortError')resultadoExterno='error';}
    finally{actualizar();}
  };
}
function nivelActual(s) { return siguiente(s); }
function leerCopia(texto) {
  const s = JSON.parse(texto);
  const objeto = x => x && typeof x === 'object' && !Array.isArray(x);
  const entero = x => Number.isSafeInteger(x) && x >= 0;
  // Los informes presentan textos del registro en HTML.
  function seguro(x) {
    if (typeof x === 'string') return !/[<>]/.test(x);
    return !x || typeof x !== 'object' || Object.entries(x).every(([k,v]) =>
      !['__proto__','constructor','prototype'].includes(k) && seguro(k) && seguro(v));
  }
  if (!objeto(s) || s.v !== 1 || !seguro(s) || !['es','en'].includes(s.idioma)
      || !entero(s.estrellas) || !objeto(s.casos) || !objeto(s.destrezas)
      || !Object.entries(s.casos).every(([k,c]) => CASOS.some(a => String(a.id) === k)
        && typeof c.hecho === 'boolean' && entero(c.veces))
      || !Object.values(s.destrezas).every(d => entero(d.intentos) && entero(d.aciertos)
        && d.aciertos <= d.intentos && objeto(d.errores))) throw Error('Partida inválida');
  if(s.guardado!=null && (!entero(s.guardado)||s.guardado>Number.MAX_SAFE_INTEGER-10000))throw Error('Fecha inválida');
  const estado = Object.assign(nuevoEstado(), s);
  if (![estado.visto, estado.digitos, estado.dominadas, estado.lecciones, estado.dia].every(objeto)
      || !Object.entries(estado.lecciones).every(([k,l]) => objeto(l) && objeto(l.vistas)
        && (!l.ultimo || !TEMAS[k] || TEMAS[k].metodos.includes(l.ultimo)))
      || !Object.values(estado.digitos).every(d => entero(d.bien) && entero(d.volteado))
      || !Array.isArray(estado.sesiones) || !estado.sesiones.every(objeto)
      || !Array.isArray(estado.registro) || !estado.registro.every(r => objeto(r) && typeof r.d === 'string' && typeof r.f === 'string')
      || (estado.semana && !Array.isArray(estado.semana.destrezas))) throw Error('Métricas inválidas');
  if (!s.viaje) {
    // En la primera versión solo la torre entregaba la primera estrella.
    if (estado.estrellas>=1 && !estado.casos[7]?.hecho) estado.casos[7]={hecho:true,veces:1};
    if (estado.visto.prologo==null && Object.values(estado.casos).some(c=>c.hecho)) estado.visto.prologo=true;
  }
  const v=estado.viaje;
  if(!objeto(v)||!entero(v.extra)||v.extra>Number.MAX_SAFE_INTEGER-100||!entero(v.pin)
    ||!objeto(v.familia)||!objeto(v.taller)||!Object.values(v.familia).every(entero)
    ||!Object.values(v.taller).every(entero)||v.pin>0&&!superado(v.pin,estado))throw Error('Viaje inválido');
  if(v.lecturas===undefined)v.lecturas={};
  if(!objeto(v.lecturas)||!Object.values(v.lecturas).every(entero))throw Error('Biblioteca inválida');
  if(v.paso){
    const p=v.paso;
    if(!entero(p.nivel)||p.nivel!==siguiente(estado)||!Array.isArray(p.hechos)
      ||!p.hechos.every(x=>x===0||x===1)||p.hechos.length>(p.nivel>BASE?5:CASOS[p.nivel-1].rondas)
      ||p.nivel>BASE&&(!Array.isArray(p.planes)||p.planes.length!==5||
         !p.planes.every(x=>Object.hasOwn(DESTREZAS,x.destreza)&&entero(x.nivel)&&x.nivel<5&&typeof x.mira==='boolean')))
      throw Error('Etapa inválida');
  }
  if(estado.semana&&!estado.semana.destrezas.every(n=>Object.hasOwn(DESTREZAS,n)))throw Error('Plan inválido');
  if (!s.viaje) v.pin=Math.max(0,...CASOS.map((c,i)=>estado.casos[c.id]?.hecho?i+1:0));
  estado.estrellas=Math.min(3,Math.max(estado.estrellas,estrellasGanadas(estado)));
  return estado;

}
// Al volver a una pestaña antigua, continuar con la partida más reciente.
// Solo se intercambian datos entre pestañas del mismo origen y perfil.
let ultimoLocal = null;
function cambioEnOtraPestana() {
  try {
    const texto = localStorage.getItem(CLAVE);
    if (!texto || texto === ultimoLocal) return false;
    const nueva = leerCopia(texto);
    if (!nueva.guardado || nueva.guardado < (E.guardado || 0)) return false;
    ultimoLocal = texto;
    E = nueva;
    desconectarArchivo();
    $('.papas')?.remove();
    J.c = null;
    ir('titulo');
    return true;
  } catch { return false; }
}
function cargar() {
  try {
    const texto = localStorage.getItem(CLAVE);
    if (texto) { E = leerCopia(texto); ultimoLocal = texto; return true; }
  } catch { falloLocal = true; }
  return false;
}
// La escritura se encadena para que una copia anterior no termine después de la nueva.
function guardar() {
  if (cambioEnOtraPestana()) return;
  E.guardado = Math.max(Date.now(),(E.guardado||0)+1);
  const texto = JSON.stringify({ ...E, nivel: nivelActual(E) });
  try { localStorage.setItem(CLAVE, texto); ultimoLocal = texto; falloLocal = false; }
  catch { falloLocal = true; }
  const copia=externo;
  if (!archivo && !copia) return;
  pendiente=pendiente.then(async()=>{
    if (!falloLocal && texto !== ultimoLocal) return;
    if(archivo) {
      try{await escribir(texto,archivo);falloArchivo=false;}
      catch{falloArchivo=true;}
    }
    await actualizarExterno(copia,texto);
  });
}
async function abrirPartida() {
  const local = cargar();
  let leido = false, coincide = false;
  try {
    const dir = await navigator.storage.getDirectory();
    archivo = await dir.getFileHandle(nombreCopia, { create: true });
    const file = await archivo.getFile();
    if (file.size) {
      const texto = await file.text(), copia = leerCopia(texto);
      coincide = texto === ultimoLocal;
      if (!local || (copia.guardado||0) > (E.guardado||0)) E = copia;
      leido = true;
    }
  } catch { falloArchivo = true; }
  // Abrir el juego en otra ventana no debe interrumpir una actividad en curso.
  if ((local || leido) && !coincide && (archivo || !local)) guardar();
  window.addEventListener('storage', e => { if (e.key === CLAVE) cambioEnOtraPestana(); });
  window.addEventListener('pageshow', e => { if (e.persisted) cambioEnOtraPestana(); });
}
function metricasCSV(id) {
  const en=id==='en';
  const repaso=casoDelDia().flojas;
  const filas=[en
    ? ['Next level','Badges','Stars','Skill','Answers','Correct on first try','Status','Last played','Direct sessions','Review suggested','Stage progress']
    : ['Siguiente nivel','Insignias','Estrellas','Destreza','Respuestas','Aciertos al primer intento','Estado','Última práctica','Prácticas directas','Repaso sugerido','Progreso del nivel']];
  const progreso=(E.viaje.paso?.hechos.length||0)+' / '+(CASOS[siguiente(E)-1]?.rondas||5);
  for(const [nombre,datos] of Object.entries(DESTREZAS)) {
    const d=E.destrezas[nombre];
    filas.push([siguiente(E),cantidadPremios(),E.estrellas,en?datos.en:nombre,d?.intentos||0,d?.aciertos||0,
      ESTADOS[estadoDe(nombre).est][en?1:0],d?.ultimo||'',E.viaje.taller[nombre]||0,repaso.includes(nombre)?(en?'Yes':'Sí'):'',progreso]);
  }
  for(const [k,f] of Object.entries(FAMILIA)){
    filas.push([siguiente(E),cantidadPremios(),E.estrellas,f[en?2:1],'','',en?'Together':'En familia','',E.viaje.familia[k]||0,'',progreso]);
  }
  for(const [i,libro] of LECTURAS.entries()){
    filas.push([siguiente(E),cantidadPremios(),E.estrellas,libro[1][en?1:0],'','',en?'Shared reading':'Lectura en familia','',E.viaje.lecturas['lib_'+i]||0,'',progreso]);
  }
  const campo=x=>'"'+String(x).replace(/^\s*[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';
  return '\ufeff'+filas.map(fila=>fila.map(campo).join(',')).join('\r\n')+'\r\n';
}
function descargarDatos(texto,extension,mime) {
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([texto],{type:mime}));
  a.download='Wildstar-'+hoy()+'.'+extension;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
function conectarCopias(p,id) {
  const t=(es,en)=>id==='en'?en:es;
  opcionesDeArchivo(p,id);
  const aviso = $('.estado-copia', p);
  aviso.textContent = falloLocal || falloArchivo
    ? t('Guardado limitado. Descarga una copia antes de salir.','Limited storage. Download a backup before leaving.')
    : t('El progreso se guarda automáticamente en este dispositivo. Descarga el JSON para cambiar de navegador o recuperar la partida tras borrar datos. El CSV sirve para consultar las métricas.','Progress is saved automatically on this device. Download the JSON backup to change browsers or restore progress after clearing data. Use the CSV to review the metrics.');
  $('[data-a="descargar"]', p).onclick = () => descargarDatos(JSON.stringify({...E,nivel:nivelActual(E)},null,2),'json','application/json');
  $('[data-a="csv"]', p).onclick = () => descargarDatos(metricasCSV(id),'csv','text/csv;charset=utf-8');
  const entrada = $('.archivo', p);
  $('[data-a="restaurar"]', p).onclick = () => entrada.click();
  entrada.onchange = async () => {
    const file = entrada.files[0];
    if (!file) return;
    entrada.value = '';
    try {
      if (file.size > 5000000) throw Error();
      const copia = leerCopia(await file.text());
      if (!confirm(t(`¿Reemplazar la partida actual por el nivel ${nivelActual(copia)} con ${copia.registro.length} respuestas recientes?`,`Replace this game with level ${nivelActual(copia)} and ${copia.registro.length} recent answers?`))) return;
      desconectarArchivo();copia.guardado=Math.max(copia.guardado||0,E.guardado||0);E=copia;guardar();p.remove();ir('titulo');
    } catch { aviso.textContent=t('Copia inválida. Se conserva la partida actual.','Invalid backup. Your current game is unchanged.'); }
  };
}
