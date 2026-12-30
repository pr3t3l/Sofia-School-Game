'use strict';
// Enseñar antes de practicar. Cada caso tiene cuatro momentos: mira (Lupa lo resuelve y lo explica), juntas (ella lo
// hace guiada), tú sola (la práctica) y repaso (vuelve otros días). Cada tema tiene una o dos maneras de explicarse:
// el juego las alterna y anota con cuál le va mejor. El estándar completo está en el cerebro:
// productos/robotito/robotito-estandar-de-casos.md

// Maneras de explicar (métodos). "fam" las agrupa para ver si un mismo tipo de explicación le sirve en varios temas.
const METODOS = {
  escucha: { es: 'comparar palabras al oído', en: 'comparing whole words by ear', fam: 'sonido' },
  letras: { es: 'ver el inicio escrito y escuchar', en: 'seeing and hearing the beginning', fam: 'trazo' },
  tocar:   { es: 'tocar y contar', en: 'touch and count', fam: 'cosas' },
  fila:    { es: 'poner en fila', en: 'lining them up', fam: 'orden' },
  diez:    { es: 'seguir desde el diez', en: 'counting on from ten', fam: 'seguir' },
  trazo:   { es: 'ver cómo se escribe', en: 'watching how it is written', fam: 'trazo' },
  parejas: { es: 'poner en parejas', en: 'matching in pairs', fam: 'cosas' },
  numeros: { es: 'contar y comparar los números', en: 'counting and comparing numbers', fam: 'numeros' },
  camino:  { es: 'el camino de números', en: 'the number path', fam: 'seguir' },
  cosas:   { es: 'juntar cosas', en: 'putting objects together', fam: 'cosas' },
  dedos:   { es: 'los dedos', en: 'fingers', fam: 'dedos' },
  cuadro:  { es: 'el cuadro de puntos', en: 'the dot frame', fam: 'orden' },
  cambio:  { es: 'cambiar monedas', en: 'trading coins', fam: 'cosas' },
  puntos:  { es: 'puntos dentro de la moneda', en: 'dots inside the coin', fam: 'orden' },
  todas:   { es: 'contar todo desde el uno', en: 'counting all from one', fam: 'cosas' },
};
const FAMILIAS = {
  sonido: ['escuchar palabras', 'listening to words'],
  cosas: ['mover y contar cosas', 'moving and counting objects'], dedos: ['los dedos', 'fingers'],
  orden: ['filas y cuadros ordenados', 'ordered rows and frames'], seguir: ['seguir contando desde un número', 'counting on from a number'],
  numeros: ['los números escritos', 'written numbers'], trazo: ['el trazo', 'tracing'],
};
// Cada tema: su destreza, sus métodos (el primero es el que se muestra primero; se alterna de un tema a otro qué
// familia va primero) y los ejemplos fijos de "mira" y de "juntas".
const TEMAS = {
  contar:    { destreza: 'Contar hasta 10', metodos: ['tocar', 'fila'], mira: { n: 4 }, juntas: [{ n: 3 }, { n: 5 }] },
  volteados: { destreza: 'Números que miran bien', metodos: ['trazo'], mira: { digito: 7 }, juntas: [{ digito: 3 }] },
  comparar:  { destreza: 'Más y menos hasta 10', metodos: ['numeros', 'parejas'], mira: { menor: 2, mayor: 4, pide: 'mas' }, juntas: [{ menor: 3, mayor: 5, pide: 'mas' }, { menor: 1, mayor: 3, pide: 'menos' }] },
  juntar:    { destreza: 'Juntar hasta 5', metodos: ['cosas', 'dedos'], mira: { a: 2, b: 1 }, juntas: [{ a: 1, b: 1 }, { a: 2, b: 2 }] },
  signoNombre: { destreza: 'Conocer el más y el igual', metodos: ['numeros'], mira: { signo: '+' }, juntas: [{ signo: '=' }] },
  signos:    { destreza: 'Sumar con signos hasta 5', metodos: ['cuadro', 'cosas'], mira: { a: 1, b: 1 }, juntas: [{ a: 2, b: 1 }, { a: 1, b: 3 }] },
  veinte:    { destreza: 'Contar hasta 20', metodos: ['diez', 'tocar'], mira: { n: 13 }, juntas: [{ n: 12 }] },
  falta:     { destreza: 'El número que falta', metodos: ['camino'], mira: { ini: 3, hueco: 2 }, juntas: [{ ini: 5, hueco: 3 }] },
  cincomas:  { destreza: 'Cinco y algo más', metodos: ['dedos', 'cuadro'], mira: { n: 3 }, juntas: [{ n: 1 }, { n: 2 }] },
  cambio:    { destreza: 'La moneda de cinco', metodos: ['puntos', 'cambio'], mira: { v: 'toca5' }, juntas: [{ v: 'vale' }] },
  monedas:   { destreza: 'Pagar con monedas', metodos: ['camino', 'todas'], mira: { precio: 8 }, juntas: [{ precio: 6 }, { precio: 7 }] },
};
// Cada destreza: su nombre en inglés (para el informe de la maestra), qué necesita antes, en qué caso se enseña,
// cómo se arma una pista suelta de repaso y una actividad de cinco minutos para la casa.
const DESTREZAS = {
  'Contar hasta 10': { en: 'Counting to 10', antes: [], caso: 1, plan: { tipo: 'contar', conf: { max: 10, arte: 'galleta' } },
    casa: ['Contar 10 cosas de la cocina tocando cada una una sola vez.', 'Count 10 kitchen items, touching each one just once.'] },
  'Números que miran bien': { en: 'Numbers facing the right way', antes: [], caso: 2, plan: { tipo: 'volteados', conf: {} },
    casa: ['Escribir con el dedo, en harina o arena, los números que voltea.', 'Finger-write the numbers she flips, in flour or sand.'] },
  'Más y menos hasta 10': { en: 'More and less (to 10)', antes: ['Contar hasta 10'], caso: 3, plan: { tipo: 'comparar', conf: {} },
    casa: ['Dos montones de fichas: ¿dónde hay más? Ponerlas en parejas para comprobar.', 'Two piles of chips: which has more? Match them in pairs to check.'] },
  'Juntar hasta 5': { en: 'Putting two groups together (to 5)', antes: ['Contar hasta 10'], caso: 8, plan: { tipo: 'juntar', conf: {} },
    casa: ['Con cinco cucharas: "dos aquí y una aquí, ¿cuántas son en total?".', 'With five spoons: "two here and one here, how many in all?"'] },
  'Conocer el más y el igual': { en: 'Knowing the plus and equals signs', antes: ['Juntar hasta 5'], caso: 9, plan: { tipo: 'signoNombre', conf: {} },
    casa: ['Escribir 1 + 1 = 2 con tarjetas y leerlo en voz alta: "uno más uno es igual a dos".', 'Write 1 + 1 = 2 with cards and read it aloud: "one plus one equals two".'] },
  'Sumar con signos hasta 5': { en: 'Adding with signs (to 5)', antes: ['Juntar hasta 5', 'Conocer el más y el igual'], caso: 9, plan: { tipo: 'signos', conf: {} },
    casa: ['Escribir una suma pequeña y resolverla poniendo frijoles debajo de cada número.', 'Write a small sum and solve it with beans under each number.'] },
  'Contar hasta 20': { en: 'Counting to 20', antes: ['Contar hasta 10'], caso: 4, plan: { tipo: 'contar', conf: { max: 20, arte: 'huella' } },
    casa: ['Llenar una caja de 10 huevos y contar lo que sobra: "diez... once, doce".', 'Fill a 10-egg carton and count the extras: "ten... eleven, twelve".'] },
  'El número que falta': { en: 'The missing number', antes: ['Contar hasta 10'], caso: 5, plan: { tipo: 'falta', conf: {} },
    casa: ['Decir números seguidos y saltarse uno: ¿cuál faltó?', 'Say numbers in a row and skip one: which one was missing?'] },
  'Cinco y algo más': { en: 'Five and some more (counting on from 5)', antes: ['Juntar hasta 5'], caso: 10, plan: { tipo: 'cincomas', conf: {} },
    casa: ['Mostrar una mano llena y unos dedos más: "cinco... seis, siete". Sin volver a contar la mano llena.', 'Show a full hand and a few more fingers: "five... six, seven". Do not recount the full hand.'] },
  'La moneda de cinco': { en: 'The nickel is worth five', antes: ['Contar hasta 10'], caso: 11, plan: { tipo: 'cambio', conf: {} },
    casa: ['Con monedas de verdad: cambiar cinco pennies por un nickel, y al revés.', 'With real coins: trade five pennies for a nickel, and back.'] },
  'Pagar con monedas': { en: 'Paying with coins', antes: ['Cinco y algo más', 'La moneda de cinco'], caso: 6, plan: { tipo: 'monedas', conf: {} },
    casa: ['Jugar a la tienda con precios hasta 10 centavos: primero el nickel y seguir con pennies.', 'Play store with prices up to 10 cents: nickel first, then keep going with pennies.'] },
};

const temaDe = plan => plan.tipo === 'contar' && ((plan.conf || {}).max || 10) > 10 ? 'veinte' : plan.tipo;
const temaDeDestreza = d => Object.keys(TEMAS).find(k => TEMAS[k].destreza === d);
// la manera con que se le explicó ese tema la última vez (con ella se dan las ayudas)
const metodoDe = tema => { const L = E.lecciones[tema]; return (L && L.ultimo) || TEMAS[tema].metodos[0]; };

// ---------- Lo que queda anotado de cada respuesta ----------
// Solo cuenta lo que hace sola. Se guarda la destreza, el peldaño (A cosas, B dibujos, C signos), si acertó a la primera,
// hasta qué ayuda llegó (0 ninguna, 1 volvió a oír, 2 Lupa le mostró cómo, 3 lo hicieron juntas) y con qué método se le explicó.
function apuntar(c, destreza, bien, tipoError, que, resp, nota) {
  if (c.modo !== 'sola' || c.pizarra) return;
  anotar(destreza, bien, tipoError);
  const tema = temaDeDestreza(destreza), L = tema && E.lecciones[tema];
  if (c.paso && c.paso.hechos.length === c.indice) c.paso.hechos.push(bien ? 1 : 0);
  E.registro.push({ nivel: c.nivel || 0, f: hoy(), d: destreza, p: c.peld || 'A', ok: bien ? 1 : 0, ay: c.ay || 0, m: (L && L.ultimo) || '', er: bien ? '' : (tipoError || ''),
    n: que == null ? '' : String(que), r: resp == null ? '' : String(resp), no: nota || '', rep: c.caso.id === 'dia' || c.caso.tipo === 'mezcla' ? 1 : 0 });
  if (E.registro.length > 900) E.registro.splice(0, E.registro.length - 900);
  if (!E.dominadas[destreza] && estadoDe(destreza).est === 'dominada') E.dominadas[destreza] = hoy();
  guardar();
}

// ---------- Cómo va cada destreza: reglas fijas, sin IA, para que dé lo mismo cada vez y se pueda explicar ----------
// sin: menos de 8 respuestas · dominada: 4 de 5 a la primera en dos días distintos, sin ayuda mayor · apoyo: menos de 3 de
// cada 5 en las últimas 10, o lo hicieron juntas en la mitad o más · olvido: estaba dominada y falló 2 de las últimas 4.
function estadoDe(nombre) {
  const rs = E.registro.filter(r => r.d === nombre), g = E.destrezas[nombre], n = rs.length;
  const base = { rs, nunca: !n && !(g && g.intentos), ay3: 0 };
  if (n < 8) {
    if (g && g.intentos >= 8) return Object.assign(base, { est: g.aciertos / g.intentos < 0.6 ? 'apoyo' : 'camino', n: g.intentos, ok: g.aciertos, viejo: true });
    return Object.assign(base, { est: 'sin', n: g ? Math.max(n, g.intentos) : n, ok: g ? Math.max(g.aciertos, rs.filter(r => r.ok).length) : rs.filter(r => r.ok).length });
  }
  const ult = rs.slice(-10), ok = ult.filter(r => r.ok).length, ay3 = ult.filter(r => r.ay >= 3).length;
  const dias = [...new Set(rs.map(r => r.f))].map(f => rs.filter(r => r.f === f).slice(-5)).filter(d => d.length >= 4).slice(-2);
  const firme = d => d.filter(r => r.ok).length / d.length >= 0.8 && d.every(r => r.ay < 2);
  let est = 'camino';
  if (dias.length === 2 && dias.every(firme)) est = 'dominada';
  else if (ok / ult.length < 0.6 || ay3 * 2 >= ult.length) est = 'apoyo';
  if (E.dominadas[nombre] && rs.slice(-4).filter(r => !r.ok).length >= 2) est = 'olvido';
  return Object.assign(base, { est, n: ult.length, ok, ay3 });
}
// La raíz: si algo de lo que esta destreza necesita antes está flojo o nunca se practicó, lo que hay que reforzar es eso.
function raizDe(nombre, vistos) {
  vistos = vistos || [];
  for (const a of DESTREZAS[nombre].antes) {
    if (vistos.includes(a)) continue;
    const e = estadoDe(a);
    if (e.est === 'apoyo' || e.est === 'olvido' || e.nunca) return raizDe(a, vistos.concat(nombre));
  }
  return nombre;
}

// ---------- Con qué manera de explicar le va mejor ----------
function compararMetodos(tema) {
  const T = TEMAS[tema], L = E.lecciones[tema] || { vistas: {} };
  const filas = T.metodos.map(m => { const rs = E.registro.filter(r => r.d === T.destreza && r.m === m); return { m, n: rs.length, ok: rs.filter(r => r.ok).length, ay: rs.filter(r => r.ay >= 2).length, vistas: L.vistas[m] || 0 }; });
  let mejor = null, firme = false;
  if (filas.length === 2 && filas.every(f => f.n >= 5)) {
    const [a, b] = filas, da = a.ok / a.n, db = b.ok / b.n;
    if (Math.abs(da - db) >= 0.2) { mejor = da > db ? a.m : b.m; firme = a.n >= 10 && b.n >= 10; }
  }
  return { filas, mejor, firme };
}
// Qué manera toca enseñar: primero las que no ha visto; con datos firmes, la que mejor le va; si no, la menos probada.
function metodoPara(tema) {
  const T = TEMAS[tema], L = E.lecciones[tema] || { vistas: {} };
  if (T.metodos.length === 1) return T.metodos[0];
  const sinVer = T.metodos.find(m => !L.vistas[m]); if (sinVer) return sinVer;
  const c = compararMetodos(tema); if (c.firme) return c.mejor;
  return c.filas.slice().sort((a, b) => a.n - b.n)[0].m;
}

// ---------- La pata de Lupa señala; lo que brilla es lo que toca hacer ----------
function senalar(c, e, toca) {
  let p = $('.pata-guia', c.esc);
  if (!p) { p = el(`<div class="pata-guia" style="left:150px;top:640px">${Arte.ico.pata}</div>`); c.esc.appendChild(p); p.getBoundingClientRect(); }
  const [x, y] = centro(e); p.style.left = x + 'px'; p.style.top = y + 'px';
  return espera(520).then(() => { if (toca === false) return; p.classList.remove('toca'); p.getBoundingClientRect(); p.classList.add('toca'); sfx.pop(); return espera(180); });
}
function quitarPata(c) { const p = $('.pata-guia', c.esc); if (p) p.remove(); }
// espera a que toque uno de los que brillan y devuelve cuál
function toque(c, elems) {
  const lista = [].concat(elems);
  return new Promise(res => {
    const fn = ev => { const e = ev.currentTarget; lista.forEach(x => { x.classList.remove('luz'); x.removeEventListener('click', fn); }); audioListo(); res(e); };
    lista.forEach(e => { e.classList.add('luz'); e.addEventListener('click', fn); });
  });
}
async function tocarTodos(c, elems, alTocar) {
  const faltan = new Set(elems);
  while (faltan.size && c.ctx.vivo()) { const e = await toque(c, [...faltan]); faltan.delete(e); if (alTocar) await alTocar(e); }
  await espera(700);   // que se alcance a oír el último número
}
// mueve un dibujo a otra caja, deslizándolo
async function mover(e, destino, ms) {
  ms = ms || 450; const [x0, y0] = centro(e); destino.appendChild(e); const [x1, y1] = centro(e);
  e.style.transition = 'none'; e.style.transform = `translate(${x0 - x1}px, ${y0 - y1}px)`; e.getBoundingClientRect();
  e.style.transition = `transform ${ms}ms ease-in-out`; e.style.transform = ''; await espera(ms); e.style.transition = '';
}
// cuenta los dedos levantados, mano por mano; si tocaElla, cada mano espera su toque
async function contarDedos(c, raiz, desde, tocaElla) {
  let k = desde;
  for (const mano of $$('.mano', raiz)) {
    const dedos = $$('.dedo.arriba:not(.on)', mano); if (!dedos.length) continue;
    if (tocaElla) await toque(c, mano);
    for (const d of dedos) { if (!c.ctx.vivo()) return k; if (c.modo === 'mira') await senalar(c, d, false); d.classList.add('on'); sfx.pop(); await decir('num' + (++k), c.lupa); }
  }
  return k;
}

// ---------- Los momentos de un caso ----------
// tres dibujos arriba dicen en qué momento va: el ojo (mira), las dos patas (juntas) y la estrella (tú sola)
function fase(c, cual) {
  let f = $('.fases', c.esc);
  if (!f) { f = el(`<div class="fases"><i>${Arte.ico.ojo}</i><i>${Arte.ico.manos}</i><i>${Arte.ico.sola}</i></div>`); c.esc.appendChild(f); }
  const k = ['mira', 'juntas', 'sola'].indexOf(cual);
  $$('i', f).forEach((i, n) => { i.classList.toggle('ahora', n === k); i.classList.toggle('hecha', n < k); });
  const pips = $('.pips', c.esc); if (pips) pips.style.visibility = cual === 'sola' ? '' : 'hidden';
}
// Corre una pista en un modo: 'mira' (Lupa la resuelve), 'juntas' (ella, guiada; luz 2 = brilla todo, 1 = solo el primer paso) o 'sola'.
async function pistaEn(c, plan, modo, fijo, luz) {
  Object.assign(c, { plan, modo, fijo: fijo || null, luz: luz || 0, conf: plan.conf || {}, ay: 0, repetir: null, libre: null });
  c.zona.innerHTML = ''; c.zona.className = 'zona z-' + plan.tipo; c.opciones.innerHTML = ''; c.opciones.className = 'opciones';
  c.esc.classList.toggle('mira-solo', modo === 'mira');
  const primera = await RONDAS[plan.tipo](c);
  c.esc.classList.remove('mira-solo'); quitarPata(c);
  return primera;
}
// La lección de un tema: "mira" y, si conJuntas, "juntas". Elige la manera de explicar que toca y la deja anotada.
async function leccion(c, plan, conJuntas) {
  const tema = temaDe(plan), T = TEMAS[tema]; if (!T) return;
  const L = E.lecciones[tema] || (E.lecciones[tema] = { vistas: {} });
  const m = metodoPara(tema), otraManera = Object.keys(L.vistas).length > 0 && !L.vistas[m];
  L.ultimo = m; guardar();
  const r0 = c.r; c.r = 0;
  fase(c, 'mira'); await decir(otraManera ? 'f_otra' : 'f_mira', c.lupa); if (!c.ctx.vivo()) return;
  await pistaEn(c, plan, 'mira', T.mira); if (!c.ctx.vivo()) return;
  L.vistas[m] = (L.vistas[m] || 0) + 1; guardar(); await espera(500);
  if (conJuntas) {
    fase(c, 'juntas'); await decir('f_juntas', c.lupa);
    for (let i = 0; i < T.juntas.length; i++) {
      if (!c.ctx.vivo()) return;
      await pistaEn(c, plan, 'juntas', T.juntas[i], i === 0 ? 2 : 1); if (!c.ctx.vivo()) return;
      await espera(400);
    }
  }
  c.r = r0; c.modo = 'sola'; fase(c, 'sola');
}
// La bombilla: vuelve a mostrar la explicación sobre una pizarra, sin perder la pista en la que va.
// La primera vez repite la que ya vio; si la pide otra vez, se la muestra de la otra manera.
async function bombilla(c) {
  const plan = c.plan; if (!plan || c.enPizarra || c.modo !== 'sola' || !(c.libre && c.libre())) return;
  const tema = temaDe(plan), T = TEMAS[tema]; if (!T) return;
  c.enPizarra = true; pararVoz(); c.ay = Math.max(c.ay, 2);
  const L = E.lecciones[tema] || (E.lecciones[tema] = { vistas: {} });
  let m = L.ultimo || T.metodos[0];
  if (c.bombillas && T.metodos.length > 1) m = T.metodos[(T.metodos.indexOf(m) + 1) % T.metodos.length];
  c.bombillas = (c.bombillas || 0) + 1; L.ultimo = m; L.vistas[m] = (L.vistas[m] || 0) + 1; guardar();
  const piz = el(`<div class="pizarra"><div class="zona"></div><div class="opciones"></div></div>`); c.esc.appendChild(piz);
  const c2 = Object.assign({}, c, { zona: $('.zona', piz), opciones: $('.opciones', piz), pizarra: true, r: 0 });
  fase(c, 'mira');
  await pistaEn(c2, plan, 'mira', T.mira); if (!c.ctx.vivo()) return;
  await espera(600); piz.remove(); fase(c, 'sola'); c.enPizarra = false;
  if (c.repetir) c.repetir();
}

// ---------- La práctica del día: un poco de lo que domina y un poco de lo que le cuesta ----------
// Solo entra lo que ya se le enseñó en algún caso. Nunca más de dos pistas seguidas de lo difícil.
function casoDelDia() {
  const disp = Object.keys(DESTREZAS).filter(n => DESTREZAS[n].taller ? !!E.destrezas[n]?.intentos : casoHecho(DESTREZAS[n].caso) || !!E.destrezas[n]?.intentos);
  // El orden de respuestas distingue dos prácticas del mismo día.
  const orden = new Map(E.registro.map((r,i) => [r.d,i]));
  const ultima = n => orden.get(n) ?? -1;
  disp.sort((a, b) => ultima(a) - ultima(b));
  // Un tema nuevo puede necesitar otra oportunidad antes de tener ocho
  // respuestas para el informe. Se retira la pista al mejorar los intentos recientes.
  const apoyo = disp.filter(n => {
    const {est,rs}=estadoDe(n);
    if(est==='apoyo'||est==='olvido')return true;
    const recientes=rs.slice(-3);
    return recientes.at(-1)?.ay>=3 || recientes.filter(r=>!r.ok || r.ay>=2).length>=2;
  });
  const flojas = [...new Set(apoyo.map(n => {
    const base = raizDe(n);
    return disp.includes(base) ? base : n;
  }))].sort((a, b) => ultima(a) - ultima(b)).slice(0, 2);
  const semana = E.semana;
  const aprobadas = semana && semana.fecha <= hoy() && hoy() < semana.hasta
    ? disp.filter(n => semana.destrezas.includes(n)) : [];
  const lista = [];
  function incluir(n, nivel, mira = false) {
    const plan = DESTREZAS[n].plan;
    const conf = plan.tipo === 'cincomas' ? { ...plan.conf, peld: 'A' } : plan.conf;
    lista.push({ ...plan, conf, nivel, mira, destreza: n });
  }
  const libre = n => !flojas.includes(n) && !lista.some(p => p.destreza === n);
  const otras = () => disp.find(libre) || disp.find(n => !flojas.includes(n));
  if (disp.length>0 && disp.length<3) {
    // Un repaso breve desde el primer tema. Con dos, intercalar las pistas.
    for(let i=0;i<disp.length*2;i++){
      const d=disp[i%disp.length];
      incluir(d,i<disp.length?0:1,i<disp.length&&flojas.includes(d));
    }
  } else if (flojas.length) {
    incluir(disp.find(n=>libre(n)&&estadoDe(n).est==='dominada') || otras(), 2);
    incluir(flojas[0], 0, true);
    incluir(flojas[0], 1);
    incluir(aprobadas.find(libre) || otras(), 2);
    incluir(flojas[1] || otras(), 1, flojas.length > 1);
  } else {
    // Reservar dos turnos para rotar incluso si hay un plan semanal largo.
    for (const n of aprobadas.slice(0, 3)) incluir(n, 1);
    for (const n of disp.filter(libre)) {
      if (lista.length === 5) break;
      incluir(n, 1 + lista.length % 3);
    }
    const unicas = lista.length;
    while (unicas && lista.length < 5) incluir(lista[lista.length % unicas].destreza, 2);
  }
  return { id: 'dia', lugar: 'parque', tipo: 'mezcla', planes: lista, intro: ['dia_i'], fin: 'dia_f', rondas: lista.length, flojas };
}
