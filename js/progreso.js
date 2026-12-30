'use strict';

// El archivo privado del navegador se actualiza en serie. La copia descargable
// permite conservar la partida aunque se borren todos los datos del sitio.
let pendiente = Promise.resolve(), archivo, falloLocal = false, falloArchivo = false;
const nombreCopia = 'wildstar-progreso.json';
function nivelActual(s) {
  const i = CASOS.findIndex(c => !s.casos[c.id]?.hecho);
  return i < 0 ? CASOS.length : i + 1;
}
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
  const estado = Object.assign(nuevoEstado(), s);
  if (![estado.visto, estado.digitos, estado.dominadas, estado.lecciones, estado.dia].every(objeto)
      || !Object.values(estado.lecciones).every(l => objeto(l.vistas))
      || !Object.values(estado.digitos).every(d => entero(d.bien) && entero(d.volteado))
      || !Array.isArray(estado.sesiones) || !estado.sesiones.every(objeto)
      || !Array.isArray(estado.registro) || !estado.registro.every(r => objeto(r) && typeof r.d === 'string' && typeof r.f === 'string')
      || (estado.semana && !Array.isArray(estado.semana.destrezas))) throw Error('Métricas inválidas');
  return estado;
}
function cargar() {
  try {
    const texto = localStorage.getItem(CLAVE);
    if (texto) { E = leerCopia(texto); return true; }
  } catch { falloLocal = true; }
  return false;
}
function guardar() {
  const texto = JSON.stringify({ ...E, nivel: nivelActual(E) });
  try { localStorage.setItem(CLAVE, texto); falloLocal = false; }
  catch { falloLocal = true; }
  if (!archivo) return;
  pendiente = pendiente.then(async () => {
    const salida = await archivo.createWritable();
    await salida.write(texto);
    await salida.close();
    falloArchivo = false;
  }).catch(() => { falloArchivo = true; });
}
async function abrirPartida() {
  const local = cargar();
  try {
    const dir = await navigator.storage.getDirectory();
    archivo = await dir.getFileHandle(nombreCopia, { create: true });
    const file = await archivo.getFile();
    if (!local && file.size) E = leerCopia(await file.text());
    if (local || file.size) guardar();
  } catch { falloArchivo = true; }
}
function conectarCopias(p) {
  const aviso = $('.estado-copia', p);
  aviso.textContent = falloLocal || falloArchivo
    ? 'Guardado limitado. Descarga una copia antes de salir.'
    : 'Guardado automático en este dispositivo. Descarga una copia antes de cambiar de navegador o borrar datos.';
  $('[data-a="descargar"]', p).onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ ...E, nivel: nivelActual(E) }, null, 2)], { type: 'application/json' }));
    a.download = 'Wildstar-' + hoy() + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };
  const entrada = $('.archivo', p);
  $('[data-a="restaurar"]', p).onclick = () => entrada.click();
  entrada.onchange = async () => {
    const file = entrada.files[0];
    if (!file) return;
    entrada.value = '';
    try {
      if (file.size > 5000000) throw Error();
      const copia = leerCopia(await file.text());
      if (!confirm('¿Reemplazar la partida actual por la del nivel ' + nivelActual(copia) + ' con ' + copia.registro.length + ' respuestas registradas?')) return;
      E = copia; guardar(); p.remove(); ir('titulo');
    } catch { aviso.textContent = 'Copia inválida. Se conserva la partida actual.'; }
  };
}
