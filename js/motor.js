'use strict';
// Motor del juego: escenario, escenas, voz, sonidos hechos con código, chispas y lo que se guarda en la tableta.
// Nada sale a internet: el progreso vive solo en este aparato.
const ANCHO = 1600, ALTO = 900;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const J = { rapido: false, turno: 0, escala: 1, escena: '', casosSesion: 0, avisoDescanso: false, inicioSesion: Date.now(), c: null, hoy: null };

function ajustar() {
  const k = Math.min(innerWidth / ANCHO, innerHeight / ALTO);
  $('#marco').style.transform = `translate(${(innerWidth - ANCHO * k) / 2}px, ${(innerHeight - ALTO * k) / 2}px) scale(${k})`;
  J.escala = k;
}
// Si mientras se espera se cambia de pantalla, la espera no vuelve nunca: lo que quedaba por hacer de la pantalla
// anterior se detiene ahí. Antes seguía por debajo y Lupa hablaba de una lección de la que ya se había salido.
const espera = ms => new Promise(r => { const turno = J.turno; setTimeout(() => { if (turno === J.turno) r(); }, J.rapido ? Math.min(ms, 6) : ms); });
function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const elige = arr => arr[Math.floor(Math.random() * arr.length)];
const baraja = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// el día de aquí, no el de Londres (J.hoy es solo para las pruebas)
const hoy = () => { if (J.hoy) return J.hoy; const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
// centro de un elemento, en coordenadas del escenario
function centro(e) { const r = e.getBoundingClientRect(), m = $('#marco').getBoundingClientRect(); return [(r.left + r.width / 2 - m.left) / J.escala, (r.top + r.height / 2 - m.top) / J.escala]; }

// ---------- Lo que se guarda ----------
const CLAVE = 'aventura-estado-v1';
// lecciones: qué maneras de explicar ha visto de cada tema · registro: cada respuesta, con su ayuda y su método · dominadas: desde cuándo
const viajeNuevo = () => ({ extra: 0, pin: 0, paso: null, familia: {}, taller: {}, lecturas: {} });
const nuevoEstado = () => ({ v: 1, idioma: 'es', casos: {}, estrellas: 0, visto: {}, destrezas: {}, digitos: {}, sesiones: [], musica: true, todoAbierto: false, lecciones: {}, registro: [], dominadas: {}, dia: {}, semana: null, viaje: viajeNuevo() });
let E = nuevoEstado();
// Un intento cuenta una sola vez por pregunta: la primera respuesta. tipoError dice qué clase de confusión fue.
function anotar(destreza, bien, tipoError) {
  const d = E.destrezas[destreza] || (E.destrezas[destreza] = { intentos: 0, aciertos: 0, errores: {} });
  d.intentos++; if (bien) d.aciertos++; else if (tipoError) d.errores[tipoError] = (d.errores[tipoError] || 0) + 1;
  d.ultimo = hoy();
}
function anotarSesion() {
  const f = hoy(); let s = E.sesiones[E.sesiones.length - 1];
  if (!s || s.fecha !== f) { s = { fecha: f, casos: 0, minutos: 0 }; E.sesiones.push(s); if (E.sesiones.length > 60) E.sesiones.shift(); }
  s.casos = Math.max(s.casos, 0) + 1; s.minutos = Math.round((s.minutos || 0) + (Date.now() - J.inicioSesion) / 60000); J.inicioSesion = Date.now(); guardar();
}

// ---------- Voz: grabada antes con ElevenLabs, en español (voces/es) y en inglés (voces/en) ----------
const Voz = { a: null, serie: 0, fin: null, sigue: null, abierta: false };
// Con la página escondida (salió de la app, cambió de pestaña o apagó la pantalla) nada suena: una frase nueva espera a que vuelva.
const alVolver = () => new Promise(r => { if (!document.hidden) return r(); const f = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', f); r(); } }; document.addEventListener('visibilitychange', f); });
function abrirVoz() { // el primer toque le da permiso al navegador para sonar
  if (Voz.abierta) return; Voz.abierta = true; Voz.a = new Audio();
  Voz.a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  Voz.a.play().catch(() => {});
}
function pararVoz() {
  Voz.serie++;
  if (Voz.a) { try { Voz.a.pause(); } catch (e) {} }
  const f = Voz.fin; Voz.fin = null; Voz.sigue = null; if (f) f();
  $$('.habla').forEach(x => x.classList.remove('habla'));
  bajarMusica(false);
}
// Lee solo el fragmento de la frase. La caché del navegador conserva el paquete.
let ultimoBloque;
async function vozEmpacada(idioma,[parte,inicio,tamano]) {
  const ruta = `voces/aula/${idioma}${parte}.mp3`;
  if(ultimoBloque?.ruta !== ruta) {
    const r=await fetch(globalThis.AUDIOS_LOCALES?.[ruta] || ruta,typeof AbortSignal !== "undefined" && AbortSignal.timeout ? {signal:AbortSignal.timeout(8500)} : {});
    if(!r.ok)throw Error('Audio no disponible');
    ultimoBloque={ruta,datos:await r.blob()};
  }
  return URL.createObjectURL(ultimoBloque.datos.slice(inicio,inicio+tamano,'audio/mpeg'));
}
function unaVoz(id) {
  return new Promise(res => {
    const idioma = /^(rd_|wd_|abc_|line_)/.test(id) ? 'en' : E.idioma;
    const paquete = AUDIO_AULA[idioma][id];
    const dura = paquete ? paquete[2] / 4 : ((typeof DUR !== 'undefined' && DUR[idioma] && DUR[idioma][id]) || 1.5) * 1000;
    if (J.rapido) return setTimeout(res, 1);
    const serie = Voz.serie;
    alVolver().then(async () => {
      if (serie !== Voz.serie) return res();       // la interrumpieron mientras la página estaba escondida
      if (!Voz.a) return setTimeout(res, dura);    // sin sonido: se espera lo que dura la frase
      let url;
      if (paquete) {
        try { url = await vozEmpacada(idioma, paquete); }
        catch { return res(); }
        if (serie !== Voz.serie) { URL.revokeObjectURL(url); return res(); }
      }
      let listo = false, tope = null; const a = Voz.a;
      const fin = () => { if (listo) return; listo = true; if (url) URL.revokeObjectURL(url); clearTimeout(tope); a.onended = a.onerror = null; if (Voz.fin === fin) { Voz.fin = null; Voz.sigue = null; } res(); };
      // nada deja al juego esperando sin límite; con la página escondida el límite espera también
      const limite = () => { clearTimeout(tope); tope = setTimeout(() => { if (!document.hidden) fin(); }, dura + 4000); };
      const sonar = () => { limite(); a.play().catch(() => setTimeout(fin, dura)); };
      Voz.fin = fin; Voz.sigue = sonar; a.onended = fin; a.onerror = fin;
      const ruta = 'voces/' + idioma + '/' + id + '.mp3';
      a.src = url || globalThis.AUDIOS_LOCALES?.[ruta] || ruta; bajarMusica(true);
      sonar();
    });
  });
}
// decir('id') o decir(['a','b']): devuelve true si se dijo completo y nadie lo interrumpió.
async function decir(ids, quien) {
  pararVoz(); const serie = Voz.serie, turno = J.turno;
  const lista = Array.isArray(ids) ? ids : [ids];
  if (quien) quien.classList.add('habla');
  for (const id of lista) { if (serie !== Voz.serie || turno !== J.turno) break; await unaVoz(id); }
  if (turno !== J.turno) return new Promise(() => {});   // se cambió de pantalla: lo que seguía de la anterior no continúa (ver espera)
  if (serie === Voz.serie) { if (quien) quien.classList.remove('habla'); bajarMusica(false); }
  return serie === Voz.serie && turno === J.turno;
}

// ---------- Sonidos y música: todo generado con código, sin archivos ----------
let AC = null, salida = null, musGan = null;
function audioListo() {
  abrirVoz();
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  AC = new C(); salida = AC.createGain(); salida.gain.value = 0.9; salida.connect(AC.destination);
  musGan = AC.createGain(); musGan.gain.value = 0; musGan.connect(salida);
}
function tono(f, t0, dur, tipo, vol, dest) {
  if (!AC) return; const o = AC.createOscillator(), g = AC.createGain();
  o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t0);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest || salida); o.start(t0); o.stop(t0 + dur + 0.05);
}
const sfx = {
  pop() { if (!AC) return; const t = AC.currentTime; tono(520, t, 0.09, 'triangle', 0.25); tono(780, t + 0.03, 0.08, 'sine', 0.15); },
  bien() { if (!AC) return; const t = AC.currentTime; [523, 659, 784, 1047].forEach((f, i) => tono(f, t + i * 0.08, 0.28, 'triangle', 0.2)); },
  casi() { if (!AC) return; const t = AC.currentTime; tono(330, t, 0.18, 'sine', 0.2); tono(262, t + 0.14, 0.26, 'sine', 0.2); },
  brillo() { if (!AC) return; const t = AC.currentTime; for (let i = 0; i < 7; i++) tono(1100 + i * 230, t + i * 0.05, 0.22, 'sine', 0.07); },
  moneda() { if (!AC) return; const t = AC.currentTime; tono(1568, t, 0.07, 'square', 0.05); tono(2093, t + 0.06, 0.26, 'sine', 0.12); },
  paso() { if (!AC) return; tono(190, AC.currentTime, 0.07, 'sine', 0.2); },
  fanfarria() { if (!AC) return; const t = AC.currentTime; [[523, 0], [523, .14], [659, .28], [784, .42], [659, .62], [784, .76], [1047, .9]].forEach(([f, d]) => tono(f, t + d, d > .8 ? 0.7 : 0.2, 'triangle', 0.22)); },
  travesura() { if (!AC) return; const t = AC.currentTime; [392, 370, 349, 330, 392].forEach((f, i) => tono(f, t + i * 0.09, 0.1, 'square', 0.06)); },
};
const MUS = { on: false, timer: null, paso: 0, sig: 0 };
const ESCALA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
const MELODIA = [0, 2, 4, 2, 3, 4, 5, 4, 2, 4, 3, 2, 0, 2, 1, -1, 0, 2, 4, 5, 7, 5, 4, 2, 3, 2, 1, 2, 0, -1, -1, -1];
const BAJO = [130.81, 174.61, 146.83, 196.0, 130.81, 174.61, 196.0, 130.81];
function musicaTic() {
  if (!AC || !MUS.on) return;
  while (MUS.sig < AC.currentTime + 0.3) {
    const i = MUS.paso % MELODIA.length, n = MELODIA[i];
    if (n >= 0) tono(ESCALA[n], MUS.sig, 0.42, 'triangle', 0.11, musGan);
    if (i % 4 === 0) tono(BAJO[(i / 4) % BAJO.length], MUS.sig, 1.3, 'sine', 0.15, musGan);
    MUS.sig += 0.36; MUS.paso++;
  }
}
function musica(on) {
  MUS.on = !!on && E.musica && !J.rapido; if (!AC) return;
  if (MUS.on) { MUS.sig = AC.currentTime + 0.1; musGan.gain.setTargetAtTime(0.5, AC.currentTime, 0.4); if (!MUS.timer) MUS.timer = setInterval(musicaTic, 100); }
  else { musGan.gain.setTargetAtTime(0, AC.currentTime, 0.2); clearInterval(MUS.timer); MUS.timer = null; }
}
function bajarMusica(b) { if (AC && MUS.on) musGan.gain.setTargetAtTime(b ? 0.12 : 0.5, AC.currentTime, 0.15); }
// Al salir de la app o apagar la pantalla, todo calla: la voz queda en pausa y la música se detiene. Al volver, siguen donde iban.
// Antes se cortaba la frase en curso, pero el juego seguía y la frase siguiente sonaba con la app ya cerrada.
function callar() { if (Voz.a) { try { Voz.a.pause(); } catch (e) {} } if (AC && AC.state === 'running') AC.suspend(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) callar(); else { if (AC) AC.resume(); if (Voz.sigue) Voz.sigue(); } });
window.addEventListener('pagehide', callar);

// ---------- Chispas y confeti ----------
const Chis = { ctx: null, p: [], raf: 0 };
const COLORES = ['#ffd166', '#ff9ecb', '#b79cf7', '#7ee0d2', '#ffffff', '#ffb347'];
function chispas(x, y, n = 20) {
  if (J.rapido) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 7; Chis.p.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, vida: 1, r: 5 + Math.random() * 8, c: elige(COLORES), g: 0.22, giro: Math.random() * 6, est: Math.random() < 0.55 }); }
  if (!Chis.raf) Chis.raf = requestAnimationFrame(pintarChispas);
}
function confeti() {
  if (J.rapido) return;
  for (let i = 0; i < 110; i++) Chis.p.push({ x: Math.random() * ANCHO, y: -20 - Math.random() * 300, vx: (Math.random() - 0.5) * 3, vy: 3 + Math.random() * 4, vida: 1.6, r: 6 + Math.random() * 8, c: elige(COLORES), g: 0.04, giro: Math.random() * 6, est: Math.random() < 0.4 });
  if (!Chis.raf) Chis.raf = requestAnimationFrame(pintarChispas);
}
function pintarChispas() {
  const c = Chis.ctx; c.clearRect(0, 0, ANCHO, ALTO);
  for (const p of Chis.p) {
    p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vida -= 0.014; p.giro += 0.12;
    c.globalAlpha = Math.max(0, Math.min(1, p.vida)); c.fillStyle = p.c;
    if (p.est) { c.save(); c.translate(p.x, p.y); c.rotate(p.giro); c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? p.r * 0.46 : p.r; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); c.fill(); c.restore(); }
    else { c.beginPath(); c.arc(p.x, p.y, p.r * 0.6, 0, 7); c.fill(); }
  }
  c.globalAlpha = 1; Chis.p = Chis.p.filter(p => p.vida > 0 && p.y < ALTO + 40);
  Chis.raf = Chis.p.length ? requestAnimationFrame(pintarChispas) : 0;
}

// ---------- Escenas ----------
const ESCENAS = {};
function ir(nombre, datos) {
  J.turno++; pararVoz();
  const esc = $('#escena'); esc.className = 'esc-' + nombre; esc.innerHTML = ''; $('#capa').innerHTML = ''; $('#capa').inert=false;
  J.escena = nombre; const turno = J.turno;
  const ctx = { vivo: () => turno === J.turno, datos: datos || {} };
  Promise.resolve().then(() => ESCENAS[nombre](esc, ctx)).catch(e => console.error('escena ' + nombre, e));
}
// botón redondo con dibujo: ella no lee, así que todo botón es un icono
function botonIco(ico, clase, alTocar) {
  const b = el(`<button class="ico ${clase || ''}">${Arte.ico[ico]}</button>`);
  const nombres = { casa:['Volver','Back'], oir:['Escuchar otra vez','Listen again'], nota:['Música','Music'], saltar:['Saltar','Skip'], jugar:['Seguir','Continue'], luna:['Descansar','Take a break'], bombilla:['Pedir ayuda','Get help'] };
  if(nombres[ico]) b.setAttribute('aria-label',local(nombres[ico]));
  b.addEventListener('click', ev => { ev.stopPropagation(); audioListo(); sfx.pop(); alTocar(ev); });
  return b;
}

// Botón de idioma: español o inglés. Al cambiar, Lupa lo dice en el idioma nuevo.
function botonIdioma(quien, alCambiar) {
  const b = el(`<button class="idioma"><span data-i="es">ES</span><span data-i="en">EN</span></button>`);
  const pintar = () => { $$('span', b).forEach(s => s.classList.toggle('on', s.dataset.i === E.idioma)); document.documentElement.lang = E.idioma; };
  b.addEventListener('click', ev => {
    ev.stopPropagation(); audioListo(); E.idioma = E.idioma === 'es' ? 'en' : 'es'; guardar(); pintar(); sfx.pop();
    if (alCambiar) alCambiar(); decir('idioma', quien);
  });
  b.setAttribute('aria-label',t('Cambiar a inglés','Switch to Spanish'));
  pintar(); return b;
}

async function arrancar() {
  document.body.insertAdjacentHTML('afterbegin', DEFS);
  Chis.ctx = $('#chispas').getContext('2d');
  await abrirPartida(); ajustar(); addEventListener('resize', ajustar);
  document.addEventListener('contextmenu', e => e.preventDefault());
  ir('titulo');
  prepararOffline();
}

let estadoOffline='preparando', porcentajeOffline=0, preparandoOffline=false;
function textoOffline(id=E.idioma) {
  const texto=({
    preparando:['Preparando el juego sin conexión','Getting ready for offline play'],
    local:['Versión local','Local version'],
    portatil:['Juego sin conexión · Usa el engranaje para hacer una copia','Offline game · Hold the gear to save a backup'],
    listo:['Listo para jugar sin conexión en ambos idiomas','Ready to play offline in both languages'],
    error:['Descarga incompleta · Toca para reintentar con internet','Incomplete download · Tap to retry online']
  }[estadoOffline])[id==='en'?1:0];
  return texto+(estadoOffline==='preparando'?(porcentajeOffline?' · '+porcentajeOffline+'%':'…'):'');
}
function actualizarAviso(nota) {
  nota.textContent=textoOffline(nota.dataset.idioma);
  if(nota.tagName==='BUTTON')nota.disabled=estadoOffline!=='error';
  nota.classList.toggle('reintentar',estadoOffline==='error');
}
function avisarOffline(texto) {
  estadoOffline=texto;
  $$('.offline').forEach(actualizarAviso);
}
function progresoOffline(evento){
  const d=evento.data;
  // Los mensajes de porcentaje y de confirmación usan canales distintos.
  // Una notificación tardía no debe volver a dejar el juego al 99 %.
  if(!preparandoOffline||d?.tipo!=='wildstar-descarga'||!d.total)return;
  porcentajeOffline=Math.max(porcentajeOffline,Math.min(99,Math.floor(d.cargadas*100/d.total)));
  avisarOffline('preparando');
}
function confirmarDescarga(worker){
  return new Promise(resolve=>{
    const canal=new MessageChannel();
    const terminar=listo=>{clearTimeout(tope);canal.port1.close();resolve(listo);};
    const tope=setTimeout(()=>terminar(false),120000);
    canal.port1.onmessage=e=>terminar(e.data?.ok===true);
    worker.postMessage({tipo:'wildstar-comprobar'},[canal.port2]);
  });
}
async function prepararOffline() {
  if(globalThis.AUDIOS_LOCALES)return avisarOffline('portatil');
  if(location.protocol==='file:')return avisarOffline('local');
  if(preparandoOffline)return;
  preparandoOffline=true;porcentajeOffline=0;avisarOffline('preparando');
  try {
    navigator.serviceWorker.addEventListener('message',progresoOffline);
    const reg=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
    const nuevo=reg.installing||reg.waiting;
    if(nuevo)await new Promise((resolve,reject)=>{
      const cambio=()=>{
        if(nuevo.state==='activated')resolve();
        else if(nuevo.state==='redundant')reject(Error('Descarga pendiente'));
      };
      nuevo.addEventListener('statechange',cambio);cambio();
    });
    const activa=reg.active||(await navigator.serviceWorker.ready).active;
    avisarOffline(activa&&await confirmarDescarga(activa)?'listo':'error');
  } catch {avisarOffline('error');}
  finally{preparandoOffline=false;}
}
