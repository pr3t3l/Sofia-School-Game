// Prueba de punta a punta: juega todos los casos como lo haría una niña, con sus lecciones y con tropiezos a propósito.
// Se carga en la página con el juego abierto y se corre __prueba('es') o __prueba('en'). Devuelve un informe.
// No toca el servidor ni internet: solo hace clic en los botones del juego, en modo rápido (sin esperar las voces).
window.__prueba = async function (idioma = 'es') {
  const G = __juego, J = G.J, log = [], sleep = ms => new Promise(r => setTimeout(r, ms));
  const q = s => document.querySelector(s), qq = s => [...document.querySelectorAll(s)];
  const clic = e => e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const ok = (que, bien, extra) => log.push(que + ': ' + (bien ? 'ok' : 'FALLA') + (extra ? ' (' + extra + ')' : ''));
  async function hasta(cond, ms, que) { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = cond(); if (v) return v; await sleep(10); } throw Error('no pasó: ' + que + ' (escena ' + J.escena + ')'); }
  const E = () => G.estado();
  J.rapido = true; J.hoy = '2030-01-01';
  G.ir('titulo'); await sleep(50);
  if (E().idioma !== idioma) { clic(q('.idioma')); await sleep(40); }
  const sub = q('.titulo-logo small').textContent;
  ok(`idioma ${idioma}`, E().idioma === idioma && sub === (idioma === 'en' ? 'and the lost stars' : 'y las estrellas perdidas'), sub);
  const voces = await Promise.all(['num7', 'pr1', 'c6_paga', 'f_mira', 'ys_2_1', 'mi_5_3', 'l_cin1', 'dia_i'].map(v => fetch(`voces/${idioma}/${v}.mp3`, { method: 'HEAD' }).then(r => r.ok)));
  ok('voces de ese idioma en su carpeta', voces.every(Boolean));
  clic(q('.jugar'));
  clic(await hasta(() => J.escena === 'prologo' && q('.jugar.peq'), 5000, 'fin del prólogo'));
  await hasta(() => J.escena === 'mapa', 2000, 'llegar al mapa');
  ok('la ciudad muestra los 11 niveles de matemáticas', qq('.nodo').length === 11, qq('.nodo').length + ' botones');
  ok('la lectura espera a que termine la torre', q('.rd-portal').getAttribute('aria-disabled') === 'true');
  clic(q(`.nodo[data-caso="${G.CASOS[2].id}"]`)); await sleep(60);
  ok('un caso cerrado no se abre', J.escena === 'mapa');

  let tropiezos = 0, descansoVisto = false, bombillaOk = null;
  const pagar = () => { const p = +q('.precio[data-precio]').dataset.precio, tot = +q('.tapete').dataset.total, f5 = q('.fuente[data-v="5"]'); clic(p - tot >= 5 && f5 ? f5 : q('.fuente[data-v="1"]')); };
  // Juega el caso que esté abierto. limpio: sin tropiezos. Devuelve cuánto vio de cada momento.
  async function jugar(id, limpio) {
    await hasta(() => J.escena === 'caso' && J.c && J.c.caso.id === id, 3000, 'entrar al caso ' + id);
    const c = J.c, hechos = new Set(), vio = { mira: 0, juntas: 0, luces: 0 }, t0 = Date.now(); let anterior = '';
    while (J.escena === 'caso' && J.c === c && !q('.cierre')) {
      if (Date.now() - t0 > 60000) throw Error(`el caso ${id} no termina (momento ${c.modo}, pista ${c.r})`);
      const firma = c.modo + '|' + (c.fijo ? JSON.stringify(c.fijo) : '');
      if (firma !== anterior) { anterior = firma; if (c.modo === 'mira') vio.mira++; if (c.modo === 'juntas') vio.juntas++; }
      if (c.modo === 'mira' || q('.pizarra')) { await sleep(8); continue; }           // Lupa lo hace: solo se mira
      const luz = q('#escena .luz');
      if (luz) { vio.luces++; clic(luz); await sleep(10); continue; }                  // lo que brilla es lo que toca
      if (!(c.libre && c.libre())) { await sleep(8); continue; }
      if (c.modo === 'juntas') { if (q('.fuente')) pagar(); else { const b = q('.opciones .op[data-ok="1"]:not(.bien)'); if (b) clic(b); } await sleep(10); continue; }
      const pip = qq('.pips i').findIndex(p => p.classList.contains('ahora')); if (pip < 0) { await sleep(8); continue; }
      if (id === 8 && pip === 1 && !limpio && !hechos.has('bombilla')) {              // la bombilla repite la explicación sin perder la pista
        hechos.add('bombilla'); clic(q('#capa .ico.esq-id')); await sleep(40); const abrio = !!q('.pizarra');
        await hasta(() => !q('.pizarra'), 8000, 'la pizarra de la bombilla se cierra'); bombillaOk = abrio && qq('.pips i')[1].classList.contains('ahora'); continue;
      }
      if (q('.fuente')) {
        const f5 = q('.fuente[data-v="5"]'), p = +q('.precio[data-precio]').dataset.precio;
        if (!limpio && f5 && p < 5 && !hechos.has('pasa' + pip)) { hechos.add('pasa' + pip); clic(f5); tropiezos++; await sleep(30); continue; }   // se pasa a propósito
        pagar();
      } else {
        const malas = qq('.opciones .op[data-ok="0"]:not(.fuera)'), veces = [...hechos].filter(x => x.startsWith(pip + 'm')).length;
        // en la segunda pista, un tropiezo; en la tercera, dos seguidos (para que lo hagan juntas)
        if (!limpio && malas.length && ((pip === 1 && veces < 1) || (pip === 2 && veces < 2))) { hechos.add(pip + 'm' + veces); clic(malas[0]); tropiezos++; }
        else { const b = q('.opciones .op[data-ok="1"]:not(.bien)'); if (b) clic(b); }
      }
      await sleep(10);
    }
    await hasta(() => J.escena !== 'caso', 6000, 'salir del caso ' + id);
    if (J.escena === 'final') { clic(await hasta(() => q('.jugar.peq'), 5000, 'botón del final')); await hasta(() => J.escena === 'premio', 2000, 'premio de la estrella'); log.push('estrella: ok'); }
    if (J.escena === 'premio') { clic(await hasta(() => q('.siguiente-mapa'), 2000, 'premio de nivel')); await hasta(() => J.escena === 'mapa', 2000, 'volver al mapa'); }
    await sleep(140);
    if (q('.descanso')) { descansoVisto = true; clic(q('.descanso .ico.oro')); await sleep(30); }
    return vio;
  }
  // 1. todos los casos, en el orden del camino, con su lección
  for (const caso of G.CASOS) {
    clic(await hasta(() => q(`.nodo[data-caso="${caso.id}"].actual`), 5000, 'botón del caso ' + caso.id));
    const vio = await jugar(caso.id);
    const tema = G.TEMAS[caso.tipo === 'contar' && caso.conf.max > 10 ? 'veinte' : caso.tipo];
    log.push(`caso ${caso.id} (${caso.tipo}): resuelto` + (tema ? `; mira ${vio.mira}, juntas ${vio.juntas} de ${tema.juntas.length}` + (vio.mira >= 1 && vio.juntas === tema.juntas.length ? '' : ' FALLA') : '; sin lección'));
  }
  const e1 = E();
  ok('todos los casos resueltos', Object.values(e1.casos).filter(c => c.hecho).length === G.CASOS.length, Object.values(e1.casos).filter(c => c.hecho).length + ' de ' + G.CASOS.length);
  ok('dos estrellas recuperadas', e1.estrellas === 2 && qq('.marcador .estrella.viva').length === 2);
  ok('aviso de descanso tras dos casos', descansoVisto);
  ok('la bombilla abre la pizarra y la pista sigue', bombillaOk === true);
  log.push('tropiezos provocados: ' + tropiezos);
  // 2. lo que quedó anotado
  const R = e1.registro;
  ok('cada respuesta quedó anotada con su destreza y su día', R.length > 40 && R.every(r => r.d && r.f && G.DESTREZAS[r.d]), R.length + ' respuestas');
  ok('se anota la ayuda: Lupa mostró cómo (2) y lo hicieron juntas (3)', R.some(r => r.ay === 2) && R.some(r => r.ay === 3), 'ayuda 2: ' + R.filter(r => r.ay === 2).length + ', ayuda 3: ' + R.filter(r => r.ay === 3).length);
  ok('se anota con qué manera se le explicó', R.filter(r => r.m).length > 30, [...new Set(R.map(r => r.m).filter(Boolean))].join(', '));
  ok('se anota el peldaño (cosas, dibujos, signos)', ['A', 'B', 'C'].every(p => R.some(r => r.p === p)));
  ok('la lección no cuenta como práctica', R.filter(r => r.d === 'Juntar hasta 5').length === 5, R.filter(r => r.d === 'Juntar hasta 5').length + ' respuestas de juntar');
  log.push('cómo va cada destreza: ' + Object.keys(G.DESTREZAS).map(n => { const s = G.estadoDe(n); return `${n}: ${s.est} ${s.ok}/${s.n}`; }).join(' | '));
  // 3. volver a jugar un caso: toca la otra manera de explicar, solo con "mira"
  clic(q('.anterior')); await sleep(50); clic(q('.anterior'));
  clic(await hasta(() => q('.nodo[data-caso="8"]'), 2000, 'volver a la ciudad'));
  const v2 = await jugar(8, true);
  const Lj = E().lecciones.juntar;
  ok('al repetir el caso se explica de la otra manera, sin "juntas"', v2.mira === 1 && v2.juntas === 0 && Lj.vistas.cosas >= 1 && Lj.vistas.dedos >= 1, JSON.stringify(Lj.vistas));
  const cm = G.compararMetodos('juntar');
  ok('hay respuestas anotadas con cada manera', cm.filas.every(f => f.n >= 5), cm.filas.map(f => `${f.m} ${f.ok}/${f.n}`).join(', ') + (cm.mejor ? '; mejor: ' + cm.mejor : '; parecidas'));
  // 4. la práctica del día
  clic(q('.mapa-taller'));
  await hasta(() => J.escena === 'taller' && q('.dia'), 3000, 'botón de la práctica del día');
  const plan = G.casoDelDia();
  log.push('práctica del día: ' + plan.planes.map(p => p.destreza + (p.mira ? ' (con explicación)' : '')).join(' → ') + ' | lo que le cuesta: ' + (plan.flojas.join(', ') || 'nada'));
  let seguidas = 0, maxSeg = 0, ant = ''; plan.planes.forEach(p => { seguidas = p.destreza === ant ? seguidas + 1 : 1; ant = p.destreza; if (plan.flojas.includes(p.destreza)) maxSeg = Math.max(maxSeg, seguidas); });
  ok('nunca más de dos pistas seguidas de lo que le cuesta', maxSeg <= 2);
  clic(q('.dia')); await jugar('dia', true);
  ok('práctica del día hecha y anotada', E().dia.fecha === '2030-01-01' && J.escena === 'taller' && !!q('.dia.hecha'));
  // 5. dos días limpios más: la destreza pasa a "ya la domina"
  for (const d of ['2030-01-02', '2030-01-03']) { J.hoy = d; G.ir('mapa', { lectura: false }); await sleep(60); clic(q('.nodo[data-caso="1"]')); await jugar(1, true); }
  const s10 = G.estadoDe('Contar hasta 10');
  ok('con 4 de 5 a la primera en dos días distintos pasa a "ya la domina"', s10.est === 'dominada' && E().dominadas['Contar hasta 10'] === '2030-01-03', s10.est);
  // 6. el informe y el panel de papás, en los dos idiomas
  for (const id of ['es', 'en']) {
    const txt = G.informeTexto(id);
    ok(`informe en ${id}`, txt.length > 400 && !/undefined|NaN|\[object/.test(txt), txt.length + ' letras');
    G.panelPapas(id); const p = q('.papas'); ok(`panel de papás con informe en ${id}`, !!p && q('.papas .inf').textContent.length > 300 && qq('.papas table tr').length > 5); p.remove();
  }
  log.push('--- informe ---\n' + G.informeTexto(idioma));
  ok('guardado en el aparato', JSON.parse(localStorage.getItem('aventura-estado-v1')).registro.length === E().registro.length);
  J.rapido = false; J.hoy = null;
  return log;
};

window.__pruebaSemana = async function () {
  const G = __juego, q = s => document.querySelector(s);
  const elegir = destreza => {
    const i = Object.keys(G.DESTREZAS).indexOf(destreza);
    for (const input of document.querySelectorAll('input[name="semana"]')) input.checked = Number(input.value) === i;
    q('[data-a="semana"]').click();
  };
  const destreza = 'Reconocer SH al inicio', fechas = '2030-01-01';
  G.reiniciar();
  G.J.hoy = fechas;
  const estado = G.estado();
  for (const caso of G.CASOS.slice(0, 11)) estado.casos[caso.id] = { hecho: true, veces: 1 };
  estado.estrellas = 1;
  estado.visto = { prologo: true, mapa: true, final1: true, dia: true };
  G.panelPapas();
  elegir(destreza);
  const conservado = G.estado().semana.fecha === fechas && G.estado().semana.hasta === '2030-01-08';
  const sinEnsenar = G.casoDelDia().planes.every(p => p.destreza !== destreza);
  q('[data-a="cerrar"]').click();
  G.cargar();
  G.ir('mapa');
  await Promise.resolve();
  const nivel12 = q('.nodo.actual')?.dataset.caso === '12' && G.estado().casos[7]?.hecho;
  G.estado().casos[14] = { hecho: true, veces: 1 };
  const priorizada = G.casoDelDia().planes[0].destreza === destreza;
  G.J.hoy = '2030-01-08';
  const vencida = G.casoDelDia().planes[0].destreza !== destreza;
  G.J.hoy = null;
  return { conservado, sinEnsenar, nivel12, priorizada, vencida };
};

// Lo que ya jugó con la versión anterior se conserva: los casos nuevos aparecen sin hacer, en su lugar del camino.
window.__pruebaViejo = async function () {
  const G = __juego, J = G.J, sleep = ms => new Promise(r => setTimeout(r, ms)), q = s => document.querySelector(s), qq = s => [...document.querySelectorAll(s)], log = [];
  const viejo = { v: 1, idioma: 'es', casos: {}, estrellas: 0, visto: { prologo: true, mapa: true }, destrezas: { 'Pagar con monedas': { intentos: 9, aciertos: 3, errores: { 'se pasa del precio': 6 }, ultimo: '2026-12-20' }, 'Contar hasta 10': { intentos: 5, aciertos: 5, errores: {}, ultimo: '2026-12-20' } }, digitos: {}, sesiones: [{ fecha: '2026-12-20', casos: 6, minutos: 25 }], musica: true, todoAbierto: false };
  [1, 2, 3, 4, 5, 6].forEach(i => { viejo.casos[i] = { hecho: true, veces: 1 }; });
  localStorage.setItem('aventura-estado-v1', JSON.stringify(viejo)); G.cargar(); J.rapido = true; G.ir('mapa'); await sleep(120);
  const E = G.estado(), actual = q('.nodo.actual');
  log.push('el estado viejo se abre y se completa con lo nuevo: ' + (Array.isArray(E.registro) && E.lecciones && E.dominadas && E.dia ? 'ok' : 'FALLA'));
  log.push('los seis casos que ya hizo siguen hechos: ' + (qq('.nodo.hecho').length === 6 ? 'ok' : 'FALLA ' + qq('.nodo.hecho').length));
  log.push('el caso que brilla es el primero nuevo (juntar, id 8): ' + (actual && actual.dataset.caso === '8' ? 'ok' : 'FALLA ' + (actual && actual.dataset.caso)));
  const s = G.estadoDe('Pagar con monedas');
  log.push('con los datos de antes, pagar con monedas sale como: ' + s.est + (s.viejo ? ' (datos de antes)' : '') + '; la raíz que se informa: ' + G.raizDe('Pagar con monedas'));
  log.push('--- informe con esos datos ---\n' + G.informeTexto('es'));
  J.rapido = false; G.reiniciar(); localStorage.removeItem('aventura-estado-v1'); G.ir('titulo');
  return log;
};

// El caso final (la torre, de noche): los números de la suma se ven, y pagar sola tiene su escalera de ayudas.
window.__pruebaTorre = async function () {
  const G = __juego, J = G.J, log = [], sleep = ms => new Promise(r => setTimeout(r, ms));
  const q = s => document.querySelector(s), clic = e => e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const ok = (que, bien, extra) => log.push(que + ': ' + (bien ? 'ok' : 'FALLA') + (extra ? ' (' + extra + ')' : ''));
  const hasta = async (cond, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = cond(); if (v) return v; await sleep(10); } throw Error('no pasó: ' + que); };
  const antes = localStorage.getItem('aventura-estado-v1'), E0 = G.estado();
  G.CASOS.forEach(k => { if (k.id !== 7) E0.casos[k.id] = { hecho: true, veces: 1 }; });
  J.rapido = true; G.ir('caso', { id: 7 });
  await hasta(() => J.escena === 'caso' && J.c && J.c.caso.id === 7, 3000, 'entrar a la torre'); const c = J.c;
  ok('la escena de la torre se marca de noche', q('#escena').classList.contains('de-noche'));
  let vioSuma = false, pasadas = 0; const t0 = Date.now();
  while (J.escena === 'caso' && J.c === c && !q('.cierre')) {
    if (Date.now() - t0 > 60000) throw Error('la torre no termina (pista ' + c.r + ')');
    if (!(c.libre && c.libre())) { await sleep(8); continue; }
    if (c.plan && c.plan.tipo === 'signos' && !vioSuma) {
      vioSuma = true; const n = q('#escena > .zona .ecu .grupo > .num'), color = n && getComputedStyle(n).stroke.replace(/\s/g, '');
      ok('los números de la suma se pintan claros', color === 'rgb(255,255,255)', color);
    }
    if (q('.fuente')) {
      const f5 = q('.fuente[data-v="5"]'), f1 = q('.fuente[data-v="1"]'), tot = () => +q('.tapete').dataset.total;
      if (pasadas === 0 && tot() === 0) { clic(f5); await sleep(30); continue; }
      if (pasadas === 0) { clic(f5); pasadas = 1; await sleep(20); await hasta(() => c.libre(), 3000, 'primera pasada'); ok('a la primera pasada sale el camino de números y todavía nada brilla', !!q('.tapete .pasos') && !q('.fuente.luz') && tot() === 5 && c.ay === 2, 'total ' + tot() + ', ayuda ' + c.ay); continue; }
      if (pasadas === 1) { clic(f5); pasadas = 2; await sleep(20); await hasta(() => c.libre(), 3000, 'segunda pasada'); ok('a la segunda pasada brilla el penny y cuenta como hecho juntas', !!q('.fuente[data-v="1"].luz') && c.ay === 3 && tot() === 5, 'total ' + tot() + ', ayuda ' + c.ay); continue; }
      if (pasadas === 2) { clic(f5); pasadas = 3; await sleep(40); ok('ya juntas, un nickel de más no entra', tot() === 5, 'total ' + tot()); continue; }
      clic(q('.fuente.luz') || f1); await sleep(30); continue;
    }
    const b = q('.opciones .op[data-ok="1"]:not(.bien)'); if (b) clic(b); await sleep(10);
  }
  const ult = G.estado().registro.slice(-1)[0];
  ok('la pista de pagar queda anotada con la ayuda 3', !!ult && ult.d === 'Pagar con monedas' && !ult.ok && ult.ay === 3, ult && JSON.stringify([ult.d, ult.ok, ult.ay]));
  await hasta(() => J.escena !== 'caso', 6000, 'salir de la torre'); ok('el caso termina', J.escena === 'final' || J.escena === 'mapa', J.escena);
  // se deja el progreso como estaba (cargar() no borra lo que hay en memoria si no hay nada guardado: por eso reiniciar)
  J.rapido = false; if (antes === null) { G.reiniciar(); localStorage.removeItem('aventura-estado-v1'); } else { localStorage.setItem('aventura-estado-v1', antes); G.cargar(); } G.ir('titulo');
  return log;
};

// Toques como los de una niña: toca las galletas (no la bandeja) y toca todo mientras Lupa explica.
// La prueba grande toca solo lo que brilla, y por eso no vio que una galleta tocada "de más" dañaba la cuenta.
window.__pruebaToques = async function () {
  const G = __juego, J = G.J, log = [], sleep = ms => new Promise(r => setTimeout(r, ms));
  const q = s => document.querySelector(s), qq = s => [...document.querySelectorAll(s)], clic = e => e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const ok = (que, bien, extra) => log.push(que + ': ' + (bien ? 'ok' : 'FALLA') + (extra ? ' (' + extra + ')' : ''));
  const num = e => +[...e.querySelectorAll('b path')].map(p => Object.keys(DIGITOS).find(k => DIGITOS[k] === p.getAttribute('d'))).join('') || 0;
  const seguidos = a => a.length > 0 && a.every((v, i) => v === i + 1);
  const antes = localStorage.getItem('aventura-estado-v1');
  // Juega un caso de contar cosas. sel: las cosas que se cuentan. orden: cómo las recorre Lupa.
  async function caso(id, sel, orden) {
    G.reiniciar(); const E0 = G.estado(); E0.visto.prologo = E0.visto.mapa = E0.visto.bombilla = true; E0.todoAbierto = true;
    J.rapido = true; G.ir('caso', { id }); const t0 = Date.now(); while (!(J.escena === 'caso' && J.c && J.c.caso.id === id)) { if (Date.now() - t0 > 3000) throw Error('no entra al caso ' + id); await sleep(10); }
    const c = J.c, r = { mira: [], bandeja: [], inicio: [], conteo: [], pips: null }; let enConteo = false;
    while (J.escena === 'caso' && J.c === c && !q('.cierre')) {
      if (Date.now() - t0 > 60000) throw Error('el caso ' + id + ' no termina');
      const cosas = qq('#escena > .zona ' + sel), contadas = cosas.filter(u => u.classList.contains('contado'));
      if (c.modo === 'mira') {                                   // la niña toca todo mientras Lupa explica
        cosas.forEach(clic);
        if (cosas.length && contadas.length === cosas.length) r.mira.push(seguidos(orden(cosas).map(num)));
        enConteo = false; await sleep(6); continue;
      }
      const bd = q('#escena > .zona .bandeja.luz');
      if (bd) { clic(bd.querySelector('.uni')); await sleep(25); r.bandeja.push(qq('#escena > .zona .uni.contado').length === 0); enConteo = false; continue; }   // toca la galleta, no la bandeja
      const u = q('#escena > .zona ' + sel + '.luz');
      if (u) {
        if (!enConteo) { enConteo = true; r.inicio.push(qq('#escena > .zona ' + sel + '.luz').length === cosas.length - contadas.length && (sel === '.obj' || contadas.length === 0)); }
        clic(u); await sleep(15); r.conteo.push(u.classList.contains('contado') && num(u) === qq('#escena > .zona ' + sel + '.contado').length); continue;
      }
      enConteo = false;
      if (c.libre && c.libre()) { const b = q('.opciones .op[data-ok="1"]:not(.bien)'); if (b) clic(b); }
      r.pips = qq('.pips i.bien').length; await sleep(10);
    }
    return r;
  }
  const todo = a => a.length > 0 && a.every(Boolean), cuenta = a => a.filter(Boolean).length + ' de ' + a.length;
  const j = await caso(8, '.uni', x => x);
  ok('juntar: si toca mientras Lupa explica, la cuenta de Lupa sale en orden', todo(j.mira), cuenta(j.mira));
  ok('juntar: tocar una galleta para pasar la bandeja no la deja contada', todo(j.bandeja), cuenta(j.bandeja));
  ok('juntar: el conteo juntas empieza con todas las galletas brillando y sin número', todo(j.inicio), cuenta(j.inicio));
  ok('juntar: cada galleta que toca recibe el número que sigue', todo(j.conteo), cuenta(j.conteo));
  ok('la línea de progreso marca en verde lo acertado a la primera', j.pips >= 4, j.pips + ' puntos verdes');
  const k = await caso(1, '.obj', x => x.slice().sort((a, b) => parseInt(a.style.left) - parseInt(b.style.left)));
  ok('contar: si toca mientras Lupa explica, la cuenta de Lupa sale en orden', todo(k.mira), cuenta(k.mira));
  ok('contar: en el conteo juntas, cada galleta que toca recibe el número que sigue', todo(k.conteo), cuenta(k.conteo));
  J.rapido = false; if (antes === null) { G.reiniciar(); localStorage.removeItem('aventura-estado-v1'); } else { localStorage.setItem('aventura-estado-v1', antes); G.cargar(); } G.ir('titulo');
  return log;
};

// El sonido calla al salir: con la casita en medio de una lección, y al esconder la página (salir de la app).
// Va a velocidad normal, con las voces de verdad: tarda cerca de un minuto. Hay que haber tocado la página antes (permiso de sonido).
window.__pruebaSonido = async function () {
  const G = __juego, J = G.J, log = [], sleep = ms => new Promise(r => setTimeout(r, ms));
  const q = s => document.querySelector(s), clic = e => e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const ok = (que, bien, extra) => log.push(que + ': ' + (bien ? 'ok' : 'FALLA') + (extra ? ' (' + extra + ')' : ''));
  const antes = localStorage.getItem('aventura-estado-v1');
  G.reiniciar(); const E0 = G.estado(); E0.todoAbierto = true; E0.musica = false; E0.visto.prologo = E0.visto.mapa = E0.visto.dia = E0.visto.bombilla = true;
  J.rapido = false; G.ir('titulo'); await sleep(200); clic(q('.jugar')); await sleep(900);     // el toque que da permiso de sonido
  const sonadas = [], a = Voz.a, tocar = a.play.bind(a);
  a.play = () => { sonadas.push({ t: Date.now(), id: a.src.split('/').pop().replace('.mp3', ''), escena: J.escena, escondida: document.hidden }); return tocar(); };
  const esconder = v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); };
  try {
    // 1. la casita en medio de la lección
    // (en las monedas Lupa dice varias frases seguidas: si se sale en la primera, antes las demás sonaban ya en el mapa)
    const hastaFrase = async (id, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (sonadas.some(s => s.id === id)) return true; await sleep(100); } return false; };
    G.ir('caso', { id: 6 }); const llego = await hastaFrase('l_mon1', 45000); await sleep(600);
    ok('la lección estaba sonando antes de salir', llego && J.c && J.c.modo === 'mira', sonadas.map(s => s.id).join(' '));
    clic(q('#capa .ico.esq-si')); const salida = Date.now(); await sleep(300);
    ok('la casita lleva al mapa y la voz queda en pausa', J.escena === 'mapa' && a.paused);
    await sleep(12000);
    const despues = sonadas.filter(s => s.t > salida && !/^m_/.test(s.id));
    ok('después de salir no suena nada de la lección', despues.length === 0, despues.map(s => s.id).join(' ') || 'nada');
    // 2. esconder la página (salir de la app) en medio de una lección
    G.ir('caso', { id: 1 }); await sleep(7000);
    const n0 = sonadas.length, frase = a.src, t0 = a.currentTime; esconder(true); await sleep(400);
    ok('al esconder la página la voz queda en pausa', a.paused);
    await sleep(12000);
    const escondidas = sonadas.slice(n0);
    ok('con la página escondida no arranca ninguna frase', escondidas.length === 0, escondidas.map(s => s.id).join(' ') || 'nada');
    esconder(false); await sleep(1500);
    ok('al volver, sigue la misma frase donde iba', sonadas.length > n0 && sonadas[n0].id === frase.split('/').pop().replace('.mp3', '') && a.currentTime >= t0, sonadas.slice(n0).map(s => s.id).join(' '));
    await sleep(6000);
    ok('y la lección continúa', sonadas.length > n0 + 1 && J.escena === 'caso', (sonadas.length - n0) + ' frases desde que volvió');
  } catch (e) { log.push('ERROR ' + e.message); }
  delete document.hidden; a.play = tocar;
  if (antes === null) { G.reiniciar(); localStorage.removeItem('aventura-estado-v1'); } else { localStorage.setItem('aventura-estado-v1', antes); G.cargar(); } G.ir('titulo');
  return log;
};

// Ejecutar en un perfil de prueba. Simula varias prácticas el mismo día.
window.__pruebaRotacion = async function () {
  const G = __juego, s = G.estado();
  for (const caso of G.CASOS) s.casos[caso.id] = { hecho: true, veces: 1 };
  delete s.casos[10]; // la torre está hecha pero faltan las manos en una partida vieja
  delete s.casos[12];
  G.ir('mapa');
  await Promise.resolve();
  const paso = document.querySelector('.nodo.actual')?.dataset.caso === '12';
  for (const id of [10, 12]) s.casos[id] = { hecho: true, veces: 1 };
  const nombres = Object.keys(G.DESTREZAS), vistos = new Set();
  s.semana = { fecha: '2000-01-01', hasta: '2099-01-01', destrezas: [nombres[2]] };
  s.registro = [];
  for (const d of nombres) {
    s.destrezas[d]={intentos:10,aciertos:5,errores:{}};
    for (let i = 0; i < 10; i++) s.registro.push({ f: hoy(), d, ok: +!['Contar hasta 10', 'Números que miran bien', 'Cinco y algo más'].includes(d), ay: 0 });
  }
  const refuerzos = new Set();
  for (let i = 0; i < nombres.length; i++) {
    const dia = G.casoDelDia();
    dia.flojas.forEach(d => refuerzos.add(d));
    for (const plan of dia.planes) {
      if (plan.tipo === 'cincomas' && plan.conf.peld !== 'A') throw Error('Faltan las manos');
      vistos.add(plan.destreza);
      s.registro.push({ f: hoy(), d: plan.destreza, ok: +!dia.flojas.includes(plan.destreza), ay: 0 });
    }
  }
  return { paso, todas: nombres.every(n => vistos.has(n)), refuerzos: [...refuerzos] };
};
