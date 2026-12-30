'use strict';
// Las pistas de cada caso. Cada función dibuja una pregunta y devuelve true si la acertó a la primera.
// Una misma pista sirve en tres modos (c.modo): 'mira' (Lupa la resuelve y explica), 'juntas' (ella la hace guiada)
// y 'sola'. Un tropiezo nunca castiga: al primero, Lupa muestra cómo se hace; al segundo, lo hacen juntas.

// Pregunta con botones grandes.
//   voz: la pregunta · dicho: la frase completa que se oye al acertar ("dos y uno son tres")
//   demo: lo que hace Lupa en 'mira' · guiar: lo que hace ella en 'juntas' · pista: lo que muestra Lupa tras un tropiezo
function preguntar(c, { voz, presentar, dicho, botones, pista, guiar, demo, alFallar, alAcertar, clase, parcial }) {
  return new Promise(resolve => {
    const caja = c.opciones; caja.innerHTML = ''; caja.className = 'opciones ' + (clase || '');
    let primera = true, ocupado = false, fallos = 0;
    const todos = botones.map(b => { const e = el(`<button class="op" data-ok="${b.ok ? 1 : 0}">${b.html}</button>`); e._b = b;
      if (clase === 'respuestas-aula') {
        const texto = e.textContent.trim();
        if (!e.querySelector('svg,small') && texto.length > 7) e.classList.add('larga');
        if (/^\p{Extended_Pictographic}/u.test(texto)) e.classList.add('dibujo');
        e.setAttribute('aria-label', b.dato);
      }
      caja.appendChild(e); return e; });
    const bueno = todos.find(e => e._b.ok);
    const narrar = async () => {
      if (!presentar) { if (voz) return decir(voz, c.lupa); return; }
      ocupado = true;
      await presentar(todos);
      ocupado = false;
    };
    const acierto = async e => {
      ocupado = true; todos.forEach(x => x.classList.remove('luz'));
      e.classList.add('bien'); sfx.bien(); chispas(...centro(e), 26);
      c.lupa.classList.add('salta'); setTimeout(() => c.lupa.classList.remove('salta'), 950);
      if (alAcertar) alAcertar(e._b, todos);
      if (dicho) { await decir(dicho, c.lupa); if (!c.ctx.vivo()) return; }
      if (!parcial && c.modo !== 'mira') await decir(elige(['contar','cincomas','monedas','juntar','signos'].includes(c.plan.tipo) ? ELOGIOS : ELOGIOS.slice(1)), c.lupa);
      resolve(primera);
    };
    todos.forEach(e => e.addEventListener('click', async () => {
      if (ocupado || e.disabled || !c.ctx.vivo() || c.modo === 'mira') return; ocupado = true; audioListo();
      const b = e._b;
      if (b.ok) return acierto(e);
      if (c.modo === 'juntas') { // aquí no se puede fallar: solo se le señala la buena
        e.classList.add('mal'); sfx.casi(); await espera(450); e.classList.remove('mal'); bueno.classList.add('luz'); ocupado = false; return;
      }
      if (primera && alFallar) alFallar(b);
      primera = false; fallos++; e.classList.add('mal'); sfx.casi();
      await decir(elige(['casi1', 'casi2']), c.lupa); if (!c.ctx.vivo()) return;
      if (fallos === 1) { c.ay = Math.max(c.ay, 2); if (pista) await pista(b, todos); }
      else { c.ay = 3; if (guiar) await guiar(b, todos); else if (pista) await pista(b, todos); bueno.classList.add('luz'); }
      if (!c.ctx.vivo()) return;
      e.classList.remove('mal'); e.classList.add('fuera'); e.disabled = true;
      ocupado = false; narrar();
    }));
    c.libre = () => !ocupado;
    c.repetir = () => { if (!ocupado && (voz || presentar)) { c.ay = Math.max(c.ay, 1); narrar(); } };
    (async () => {
      if (c.modo === 'sola') { narrar(); return; }
      ocupado = true;
      if (voz || presentar) await narrar(); if (!c.ctx.vivo()) return;
      ocupado = true;
      if (c.modo === 'mira') { if (demo) await demo(todos); if (!c.ctx.vivo()) return; await senalar(c, bueno); return acierto(bueno); }
      if (guiar) await guiar(null, todos); if (!c.ctx.vivo()) return;
      ocupado = false; if (c.luz >= 2) bueno.classList.add('luz'); if (voz) decir(voz, c.lupa);
    })();
  });
}

function posRegadas(n, w, h, t) {
  const pts = []; let intentos = 0;
  while (pts.length < n && intentos < 4000) {
    intentos++; const x = azar(10, w - t - 10), y = azar(6, h - t - 6);
    if (pts.every(([a, b]) => Math.hypot(a - x, b - y) > t + 12)) pts.push([x, y]);
  }
  for (let i = pts.length; i < n; i++) pts.push([20 + (i % 9) * (t + 14), 20 + Math.floor(i / 9) * (t + 14)]); // por si no cupieron al azar
  return pts;
}
// Hasta 20: un cuadro de diez a la izquierda y el resto a la derecha, en filas de cinco
function posCuadros(n) {
  const pts = [];
  for (let i = 0; i < n; i++) { const bloque = i < 10 ? 0 : 1, k = i % 10; pts.push([20 + bloque * 650 + (k % 5) * 118, 110 + Math.floor(k / 5) * 124]); }
  return pts;
}
// tres números para escoger: el bueno y dos que delatan qué confusión hubo
function opcionesNum(bueno, candidatos) {
  const dist = []; for (const k of candidatos) if (k >= 0 && k !== bueno && !dist.includes(k) && dist.length < 2) dist.push(k);
  for (let k = 1; dist.length < 2; k++) if (k !== bueno && !dist.includes(k)) dist.push(k);
  return baraja([bueno, ...dist]).map(k => ({ html: numero(k, { alto: 110 }), ok: k === bueno, dato: k }));
}
const SIG = s => numero(s, { alto: 110, color: '#ff6f98' });
const punto = g => `<span class="punto p${g}"></span>`;

const RONDAS = {
  // ---------- contar y decir cuántas ----------
  async contar(c) {
    const hasta = c.conf.max || 10, veinte = hasta > 10, met = metodoDe(veinte ? 'veinte' : 'contar');
    let [a, b] = (veinte ? [[11, 13], [12, 15], [14, 17], [16, 19], [17, 20]] : [[3, 5], [4, 6], [6, 8], [7, 9], [8, 10]])[Math.min(c.r, 4)];
    if (c.conf.rango) [a, b] = c.conf.rango;
    if (c.facil) { a = Math.max(veinte ? 11 : 2, a - 3); b = Math.max(a, b - 3); }
    const n = c.fijo ? c.fijo.n : azar(a, b); c.peld = 'A';
    if (veinte) c.zona.innerHTML = `<div class="marco10" style="left:6px;top:96px;width:612px;height:270px"></div><div class="marco10" style="left:656px;top:96px;width:612px;height:270px"></div>`;
    const marco = $('.marco10', c.zona);
    const objs = (veinte ? posCuadros(n) : posRegadas(n, 1270, 470, 118)).map(([x, y]) => {
      const o = el(`<button class="obj" style="left:${x}px;top:${y}px">${Arte[c.conf.arte]()}<b></b></button>`); c.zona.appendChild(o); return o;
    });
    let cuenta = 0, tocando = false;
    // Sus toques cuentan solo cuando le toca a ella: sola y sin Lupa explicando, o en el conteo que hacen juntas.
    // Si no, un toque en medio de la explicación le dañaba la cuenta a Lupa.
    const puede = () => tocando || (c.modo !== 'mira' && !!c.libre && c.libre());
    const contarUno = (o, hablar, mudo) => {
      if (o.classList.contains('contado')) return; cuenta++; o.classList.add('contado');
      o.querySelector('b').innerHTML = numero(cuenta, { alto: 34, color: '#fff', grueso: 20 }); if (!mudo) sfx.pop();
      if (hablar) decir('num' + cuenta, c.lupa);
    };
    objs.forEach(o => o.addEventListener('click', () => { audioListo(); if (puede()) contarUno(o, true); }));
    const limpiar = () => { cuenta = 0; objs.forEach(o => { o.classList.remove('contado'); o.querySelector('b').innerHTML = ''; }); if (marco) marco.classList.remove('lleno'); };
    const enOrden = () => veinte ? objs : objs.slice().sort((p, q) => parseInt(p.style.left) - parseInt(q.style.left));
    // método "poner en fila": se ordenan antes de contar, para no saltarse ninguna
    const fila = async () => { enOrden().forEach((o, i) => { o.style.transition = 'left .5s, top .5s, transform .15s'; o.style.left = (8 + i * 126) + 'px'; o.style.top = '170px'; }); await espera(650); };
    // método "seguir desde el diez": el cuadro lleno son diez de una vez
    const diez = async () => { objs.slice(0, 10).forEach(o => contarUno(o, false, true)); marco.classList.add('lleno'); sfx.brillo(); await decir('num10', c.lupa); };
    const seguir = async lista => { for (const o of lista) { if (!c.ctx.vivo()) return; if (c.modo === 'mira') await senalar(c, o, false); contarUno(o, false); await decir('num' + cuenta, c.lupa); } };
    const recuento = async () => {
      limpiar(); await decir('recuento', c.lupa);
      if (veinte && met === 'diez') { await diez(); await seguir(objs.slice(10)); }
      else { if (!veinte && met === 'fila') await fila(); await seguir(enOrden()); }
    };
    const demo = async () => {
      if (veinte && met === 'diez') { await senalar(c, marco, false); await decir('l_vei1', c.lupa); await diez(); await decir('l_vei2', c.lupa); await seguir(objs.slice(10)); }
      else { if (!veinte && met === 'fila') { await decir('l_con_f', c.lupa); await fila(); } await decir('l_con1', c.lupa); await seguir(enOrden()); }
      await decir('l_con2', c.lupa);
    };
    const guiar = async () => {
      limpiar(); await decir('recuento', c.lupa);
      if (veinte && met === 'diez') await diez(); else if (!veinte && met === 'fila') await fila();
      tocando = true; await tocarTodos(c, objs.filter(o => !o.classList.contains('contado'))); tocando = false;
    };
    const botones = opcionesNum(n, baraja(veinte ? [n - 1, n + 1, n - 10, n + 2] : [n - 1, n + 1, n + 2, n - 2]).filter(k => k >= 1 && k <= 20));
    let err = null, resp = '';
    const primera = await preguntar(c, { voz: 'cuantas', botones, pista: recuento, guiar, demo, alFallar: b => { const df = Math.abs(b.dato - n); resp = b.dato; err = df === 1 ? 'se pasa o le falta uno' : df === 10 ? 'olvida la decena' : 'otro número'; } });
    apuntar(c, veinte ? 'Contar hasta 20' : 'Contar hasta 10', primera, err, n, resp);
    return primera;
  },

  // ---------- números que miran bien ----------
  async volteados(c) {
    const fuertes = [7, 3, 2, 5, 9, 4, 6];
    const tipoB = c.fijo ? false : (c.conf.tipoB !== undefined ? c.conf.tipoB : (c.r >= 4 && !c.facil));
    c.peld = 'C'; c.zona.innerHTML = `<div class="placa"><span class="q">?</span></div>`;
    const placa = $('.placa', c.zona);
    const cuenta = (d, bien) => { if (c.modo !== 'sola' || c.pizarra) return; const g = E.digitos[d] || (E.digitos[d] = { bien: 0, volteado: 0 }); if (bien) g.bien++; else g.volteado++; };
    if (!tipoB) {
      const d = (c.fijo && c.fijo.digito) || c.conf.digito || fuertes[c.r % fuertes.length];
      const botones = baraja([{ html: numero(d, { alto: 200 }), ok: true, dato: d }, { html: numero(d, { alto: 200, volteado: true }), ok: false, dato: d }]);
      const pista = async () => { placa.innerHTML = numero(d, { alto: 200, traza: true, color: '#ff6f98' }); await decir(['c2_pista', 'num' + d], c.lupa); await espera(500); };
      const demo = async () => { await decir('l_vol1', c.lupa); placa.innerHTML = numero(d, { alto: 200, traza: true, color: '#ff6f98' }); await espera(1400); await decir('num' + d, c.lupa); };
      const primera = await preguntar(c, { voz: 'cualbien', botones, pista, guiar: pista, demo, clase: 'tarjetas', alAcertar: () => { placa.innerHTML = numero(d, { alto: 200, traza: true }); } });
      cuenta(d, primera); apuntar(c, 'Números que miran bien', primera, primera ? null : 'escoge el ' + d + ' volteado');
      return primera;
    }
    // tres números distintos y uno está al revés: hay que encontrarlo
    const tres = baraja(fuertes).slice(0, 3), malo = tres[0];
    const botones = baraja(tres.map(d => ({ html: numero(d, { alto: 200, volteado: d === malo }), ok: d === malo, dato: d })));
    const pista = async b => { if (!b) return; placa.innerHTML = numero(b.dato, { alto: 200, traza: true, color: '#ff6f98' }); await decir('c2_ese', c.lupa); };
    const primera = await preguntar(c, { voz: 'cualvolt', botones, pista, clase: 'tarjetas', alAcertar: () => { placa.innerHTML = numero(malo, { alto: 200, traza: true }); } });
    cuenta(malo, primera); apuntar(c, 'Números que miran bien', primera, primera ? null : 'no ve el ' + malo + ' volteado');
    return primera;
  },

  // ---------- dónde hay más, dónde hay menos ----------
  async comparar(c) {
    const met = metodoDe('comparar');
    let dif = c.conf.dif || [4, 3, 2, 2, 1][Math.min(c.r, 4)]; if (c.facil) dif = Math.min(5, dif + 2);
    let menor = azar(1, 10 - dif), mayor = menor + dif, pide = c.conf.pide || (c.r % 2 === 0 ? 'mas' : 'menos');
    if (c.fijo) ({ menor, mayor, pide } = c.fijo);
    c.peld = 'A';
    const plato = k => `<div class="plato"><div class="huesos">${Array.from({ length: k }, () => `<i>${Arte.hueso()}</i>`).join('')}</div></div>`;
    const botones = baraja([menor, mayor]).map(k => ({ html: plato(k), ok: pide === 'mas' ? k === mayor : k === menor, dato: k }));
    // manera 1: contar cada plato y comparar los números
    const contarPlatos = async todos => {
      for (const e of todos) {
        if (!c.ctx.vivo()) return; e.classList.add('mira');
        if (!e.querySelector('.cuanto')) e.insertAdjacentHTML('beforeend', `<span class="cuanto">${numero(e._b.dato, { alto: 66, color: '#fff' })}</span>`);
        await decir('num' + e._b.dato, c.lupa); e.classList.remove('mira');
      }
      await decir(pide === 'mas' ? ['num' + mayor, 'es_mas', 'num' + menor] : ['num' + menor, 'es_menos', 'num' + mayor], c.lupa);
    };
    // manera 2: poner los huesos en parejas; al plato que le sobran tiene más
    const parejas = async todos => {
      const ha = $$('.huesos i', todos[0]), hb = $$('.huesos i', todos[1]), k = Math.min(ha.length, hb.length);
      ha.concat(hb).forEach(h => h.classList.remove('par', 'sobra'));
      for (let i = 0; i < k; i++) { if (!c.ctx.vivo()) return; ha[i].classList.add('par'); hb[i].classList.add('par'); sfx.pop(); await espera(380); }
      (ha.length > hb.length ? ha : hb).slice(k).forEach(h => h.classList.add('sobra')); sfx.brillo(); await espera(900);
    };
    const mostrar = async (b, todos) => { if (met === 'parejas') { await decir('l_com2', c.lupa); await parejas(todos); } else await contarPlatos(todos); };
    const demo = async todos => { if (met === 'parejas') { await decir('l_com2', c.lupa); await parejas(todos); } else { await decir('l_com1', c.lupa); await contarPlatos(todos); } };
    const primera = await preguntar(c, { voz: pide === 'mas' ? 'donde_mas' : 'donde_menos', botones, pista: mostrar, guiar: mostrar, demo, clase: 'platos' });
    apuntar(c, 'Más y menos hasta 10', primera, primera ? null : (pide === 'mas' ? 'cuando se pide más' : 'cuando se pide menos'));
    return primera;
  },

  // ---------- el número que falta ----------
  async falta(c) {
    const hasta = c.conf.max || (c.r < 2 ? 10 : 20);
    let ini = c.facil ? azar(1, 5) : azar(hasta > 10 ? 6 : 1, hasta - 4), hueco = azar(1, 4);
    if (c.fijo) ({ ini, hueco } = c.fijo);
    c.peld = 'C';
    const fila = [0, 1, 2, 3, 4].map(i => ini + i), m = fila[hueco];
    c.zona.innerHTML = `<div class="piedras">${fila.map((k, i) => Arte.piedra(i === hueco ? '<span class="q">?</span>' : numero(k, { alto: 84 }))).join('')}</div>`;
    const piedras = $$('.piedra', c.zona);
    const botones = opcionesNum(m, baraja([ini - 1, ini - 2, ini + 5, ini + 6].filter(k => k >= 1)));
    const recorrer = async diceElHueco => {
      for (let i = 0; i < 5; i++) {
        if (!c.ctx.vivo()) return; if (c.modo === 'mira') await senalar(c, piedras[i], false);
        piedras[i].classList.add('mira'); if (i === hueco && !diceElHueco) await espera(1000); else await decir('num' + fila[i], c.lupa); piedras[i].classList.remove('mira');
      }
    };
    const pista = async () => { await decir('recuento', c.lupa); await recorrer(false); };
    const demo = async () => { await decir('l_fal1', c.lupa); await recorrer(true); };
    let resp = '';
    const primera = await preguntar(c, { voz: 'cualfalta', botones, pista, guiar: pista, demo, alFallar: b => { resp = b.dato; }, alAcertar: () => { $('.dentro', piedras[hueco]).innerHTML = numero(m, { alto: 84, color: '#f0941a' }); piedras[hueco].classList.add('llena'); } });
    apuntar(c, 'El número que falta', primera, primera ? null : (hasta > 10 ? 'entre 11 y 20' : 'hasta 10'), m, resp);
    return primera;
  },

  // ---------- juntar dos grupos y decir cuántas hay en total (hasta 5). Todavía sin signos. ----------
  async juntar(c) {
    const met = metodoDe('juntar');
    let [a, b] = elige(c.facil ? [[1, 1], [2, 1], [1, 2]] : [[[1, 1], [2, 1]], [[1, 2], [2, 2]], [[3, 1], [1, 3]], [[2, 3], [3, 2]], [[4, 1], [1, 4]]][Math.min(c.r, 4)]);
    if (c.fijo) ({ a, b } = c.fijo);
    const t = a + b, enManos = c.modo !== 'sola' && met === 'dedos';
    c.peld = c.fijo || c.facil || c.r < 3 ? 'A' : 'B';     // primero con galletas; después con puntos
    const uni = g => `<button class="uni">${c.peld === 'B' ? punto(g) : Arte.galleta()}<b></b></button>`;
    const manos = () => `<div class="manos">${Arte.mano(a)}${Arte.mano(b, true)}</div>`;
    c.zona.innerHTML = enManos ? manos() : `<div class="bandeja b1">${uni(1).repeat(a)}</div><div class="bandeja b2">${uni(2).repeat(b)}</div><div class="platon"></div>`;
    const unis = $$('.uni', c.zona), platon = $('.platon', c.zona); let cuenta = 0, tocando = false;
    // Sus toques cuentan solo cuando le toca a ella. Al tocar una galleta para pasar la bandeja, la galleta no se cuenta:
    // antes quedaba marcada y después, en el conteo, se apagaba sin número ni voz.
    const puede = () => tocando || (c.modo !== 'mira' && !!c.libre && c.libre());
    const contarUno = (u, hablar) => { if (u.classList.contains('contado')) return; cuenta++; u.classList.add('contado'); $('b', u).innerHTML = numero(cuenta, { alto: 34, color: '#fff', grueso: 20 }); sfx.pop(); if (hablar) decir('num' + cuenta, c.lupa); };
    unis.forEach(u => u.addEventListener('click', () => { audioListo(); if (puede()) contarUno(u, true); }));
    const limpiar = () => { cuenta = 0; unis.forEach(u => { u.classList.remove('contado'); $('b', u).innerHTML = ''; }); };
    const vaciar = async bandeja => { for (const u of $$('.uni', bandeja)) { mover(u, platon); await espera(130); } await espera(480); };
    const contarTodo = async () => { limpiar(); for (const u of unis) { if (!c.ctx.vivo()) return; if (c.modo === 'mira') await senalar(c, u, false); contarUno(u, false); await decir('num' + cuenta, c.lupa); } };
    // con los dedos: se muestran las dos manos encima y se cuentan todos los dedos
    const conDedos = async () => { const caja = el(`<div class="sobre">${manos()}</div>`); c.zona.appendChild(caja); await contarDedos(c, caja, 0); await espera(700); caja.remove(); };
    const pista = async () => {
      if (met === 'dedos') { await decir('l_jun_d', c.lupa); await conDedos(); return; }
      await decir('l_jun1', c.lupa); for (const bd of $$('.bandeja', c.zona)) await vaciar(bd); await contarTodo();
    };
    const demo = async () => {
      if (enManos) { await decir('l_jun_d', c.lupa); await contarDedos(c, c.zona, 0); return; }
      await decir('l_jun1', c.lupa); for (const bd of $$('.bandeja', c.zona)) { await senalar(c, bd, false); await vaciar(bd); } await contarTodo();
    };
    const guiar = async () => {
      if (enManos) { await contarDedos(c, c.zona, 0, true); await espera(500); return; }
      limpiar(); for (const bd of $$('.bandeja', c.zona)) if ($('.uni', bd)) { await toque(c, bd); await vaciar(bd); }
      await decir('recuento', c.lupa); limpiar(); tocando = true; await tocarTodos(c, unis); tocando = false;
    };
    const botones = opcionesNum(t, [Math.max(a, b), ...baraja([t + 1, t - 1]), Math.min(a, b)]);
    let err = null, resp = '';
    const primera = await preguntar(c, { voz: 'total', dicho: `ys_${a}_${b}`, botones, pista, guiar, demo, alFallar: x => { resp = x.dato; err = x.dato === a || x.dato === b ? 'dice un solo grupo (no los junta)' : 'cuenta mal por uno'; } });
    apuntar(c, 'Juntar hasta 5', primera, err, `${a} + ${b}`, resp);
    return primera;
  },

  // ---------- conocer los dos signos: el más y el igual ----------
  async signoNombre(c) {
    const cual = c.fijo?.signo || c.conf.signo || (c.r % 2 === 0 ? '+' : '='); c.peld = 'C';
    c.zona.innerHTML = `<div class="ecu">${numero(2, { alto: 150 })}<div class="sig s-mas">${SIG('+')}</div>${numero(1, { alto: 150 })}<div class="sig s-igual">${SIG('=')}</div>${numero(3, { alto: 150 })}</div>`;
    const botones = baraja(['+', '=']).map(s => ({ html: numero(s, { alto: 130, color: '#ff6f98' }), ok: s === cual, dato: s }));
    const pista = async () => { const s = $(cual === '+' ? '.s-mas' : '.s-igual', c.zona); s.classList.add('luz'); await decir(cual === '+' ? 'l_sig1' : 'l_sig2', c.lupa); s.classList.remove('luz'); };
    const primera = await preguntar(c, { voz: cual === '+' ? 'toca_mas' : 'toca_igual', botones, pista, guiar: pista, demo: pista });
    apuntar(c, 'Conocer el más y el igual', primera, primera ? null : (cual === '+' ? 'no reconoce el más' : 'no reconoce el igual'));
    return primera;
  },

  // ---------- sumar con el más y el igual (hasta 5) ----------
  async signos(c) {
    if (c.conf.presenta && !c.fijo && c.r < 2) return RONDAS.signoNombre(c);   // las dos primeras pistas del caso: conocer los signos
    const met = metodoDe('signos');
    let [a, b] = elige(c.facil ? [[1, 1], [2, 1], [1, 2]] : [[[1, 1], [1, 2]], [[2, 1], [2, 2]], [[1, 2], [2, 1]], [[3, 1], [2, 2]], [[1, 3], [3, 2], [2, 3]], [[4, 1], [2, 3], [1, 4]]][Math.min(c.r, 5)]);
    if (c.fijo) ({ a, b } = c.fijo);
    const t = a + b;
    // peldaños: A con galletas debajo de cada número, B con puntos, C solo los signos
    c.peld = c.fijo ? (met === 'cuadro' ? 'B' : 'A') : (c.conf.peld || (c.facil ? 'A' : ['A', 'A', 'A', 'A', 'B', 'C'][Math.min(c.r, 5)]));
    const cosas = (k, g, p) => `<div class="cosas">${(p === 'B' ? `<i>${punto(g)}</i>` : `<i>${Arte.galleta()}</i>`).repeat(k)}</div>`;
    c.zona.innerHTML = `<div class="ecu"><div class="grupo g1">${numero(a, { alto: 150 })}${c.peld === 'C' ? '' : cosas(a, 1, c.peld)}</div><div class="sig s-mas">${SIG('+')}</div>
      <div class="grupo g2">${numero(b, { alto: 150 })}${c.peld === 'C' ? '' : cosas(b, 2, c.peld)}</div><div class="sig s-igual">${SIG('=')}</div><div class="res"><span class="q">?</span></div></div>`;
    // si solo hay signos, bajar un peldaño es poner las cosas debajo de cada número, con la manera que se le enseñó
    const bajar = () => { if ($('.cosas', c.zona)) return; const p = met === 'cuadro' ? 'B' : 'A'; $('.g1', c.zona).insertAdjacentHTML('beforeend', cosas(a, 1, p)); $('.g2', c.zona).insertAdjacentHTML('beforeend', cosas(b, 2, p)); };
    const contarTodo = async () => { let k = 0; $$('.cosas i', c.zona).forEach(i => i.classList.remove('on')); for (const i of $$('.cosas i', c.zona)) { if (!c.ctx.vivo()) return; if (c.modo === 'mira') await senalar(c, i, false); i.classList.add('on'); sfx.pop(); await decir('num' + (++k), c.lupa); } };
    const pista = async () => { bajar(); await decir('recuento', c.lupa); await contarTodo(); };
    const demo = async () => {
      for (const [s, voz] of [['.s-mas', 'l_sig1'], ['.s-igual', 'l_sig2']]) { const e = $(s, c.zona); await senalar(c, e, false); e.classList.add('luz'); await decir(voz, c.lupa); e.classList.remove('luz'); if (!c.ctx.vivo()) return; }
      bajar(); await contarTodo();
    };
    const guiar = async () => {
      bajar(); $$('.cosas i', c.zona).forEach(i => i.classList.remove('on')); await decir('recuento', c.lupa);
      let k = 0; await tocarTodos(c, $$('.cosas i', c.zona), async i => { i.classList.add('on'); sfx.pop(); decir('num' + (++k), c.lupa); });
    };
    const botones = opcionesNum(t, [Math.max(a, b), ...baraja([t + 1, t - 1]), Math.min(a, b)]);
    let err = null, resp = '';
    const primera = await preguntar(c, { voz: `q_${a}_${b}`, dicho: `mi_${a}_${b}`, botones, pista, guiar, demo,
      alFallar: x => { resp = x.dato; err = x.dato === a || x.dato === b ? 'dice uno de los dos números (no suma)' : 'cuenta mal por uno'; },
      alAcertar: () => { $('.res', c.zona).innerHTML = numero(t, { alto: 150, traza: true, color: '#f0941a' }); } });
    apuntar(c, 'Sumar con signos hasta 5', primera, err, `${a} + ${b}`, resp);
    return primera;
  },

  // ---------- cinco y algo más: decir "cinco" de una vez y seguir contando ----------
  async cincomas(c) {
    const met = metodoDe('cincomas');
    const n = c.fijo ? c.fijo.n : (c.facil ? azar(1, 2) : [azar(1, 2), azar(2, 3), azar(3, 4), azar(2, 5), azar(1, 5)][Math.min(c.r, 4)]), t = 5 + n;
    // peldaños: A una mano llena y unos dedos más, B el cuadro de diez con una fila llena, C con signos
    c.peld = c.fijo ? (met === 'cuadro' ? 'B' : 'A') : (c.conf.peld || (c.facil ? 'A' : ['A', 'A', 'B', 'B', 'C'][Math.min(c.r, 4)]));
    const dibujos = { A: () => `<div class="manos">${Arte.mano(5)}${Arte.mano(n, true)}</div>`,
      B: () => `<div class="cuadro">${Array.from({ length: 10 }, (_, i) => `<i>${i < t ? punto(i < 5 ? 1 : 2) : ''}</i>`).join('')}</div>` };
    c.zona.innerHTML = c.peld === 'C' ? `<div class="ecu">${numero(5, { alto: 150 })}<div class="sig">${SIG('+')}</div>${numero(n, { alto: 150 })}<div class="sig">${SIG('=')}</div><div class="res"><span class="q">?</span></div></div>` : dibujos[c.peld]();
    // con signos, bajar un peldaño es mostrar las manos o el cuadro, según la manera que se le enseñó
    const bajar = () => { if ($('.manos, .cuadro', c.zona)) return; c.zona.insertAdjacentHTML('beforeend', `<div class="abajo">${dibujos[met === 'cuadro' ? 'B' : 'A']()}</div>`); c.zona.classList.add('con-abajo'); };
    // el cinco entero se dice de una vez; después se sigue: seis, siete...
    const seguir = async tocaElla => {
      bajar(); $$('.on, .lleno', c.zona).forEach(x => x.classList.remove('on', 'lleno'));
      const manos = $$('.mano', c.zona), celdas = $$('.cuadro i', c.zona);
      const lleno = manos.length ? [manos[0]] : celdas.slice(0, 5), centroLleno = manos.length ? manos[0] : celdas[2];
      if (tocaElla) await toque(c, lleno); else if (c.modo === 'mira') await senalar(c, centroLleno, false);
      lleno.forEach(x => x.classList.add('lleno')); if (manos.length) $$('.dedo', manos[0]).forEach(d => d.classList.add('on'));
      sfx.brillo(); await decir('num5', c.lupa); if (!c.ctx.vivo()) return;
      if (manos.length) { await contarDedos(c, c.zona, 5, tocaElla); return; }
      let k = 5; const resto = celdas.slice(5, t);
      if (tocaElla) await tocarTodos(c, resto, async x => { x.classList.add('on'); sfx.pop(); decir('num' + (++k), c.lupa); });
      else for (const x of resto) { if (!c.ctx.vivo()) return; if (c.modo === 'mira') await senalar(c, x, false); x.classList.add('on'); sfx.pop(); await decir('num' + (++k), c.lupa); }
    };
    const enCuadro = () => !!$('.cuadro', c.zona) || (c.peld === 'C' && met === 'cuadro');
    const pista = async () => { await decir(enCuadro() ? 'l_cin_c' : 'l_cin1', c.lupa); await seguir(false); };
    const demo = async () => { await decir(enCuadro() ? 'l_cin_c' : 'l_cin1', c.lupa); await decir('l_cin2', c.lupa); await seguir(false); };
    const guiar = async () => { await decir('l_cin2', c.lupa); await seguir(true); await espera(500); };
    const botones = opcionesNum(t, [...baraja([5, n]), ...baraja([t + 1, t - 1])]);
    let err = null, resp = '';
    const primera = await preguntar(c, { voz: c.peld === 'C' ? `q_5_${n}` : 'cuantos', dicho: c.peld === 'C' ? `mi_5_${n}` : `ys_5_${n}`, botones, pista, guiar, demo,
      alFallar: x => { resp = x.dato; err = x.dato === 5 ? 'dice cinco (no sigue contando)' : x.dato === n ? 'olvida el cinco (dice solo lo que sigue)' : 'cuenta mal por uno'; },
      alAcertar: () => { const r = $('.res', c.zona); if (r) r.innerHTML = numero(t, { alto: 150, traza: true, color: '#f0941a' }); } });
    apuntar(c, 'Cinco y algo más', primera, err, `5 + ${n}`, resp);
    return primera;
  },

  // ---------- la moneda de cinco: un nickel vale lo mismo que cinco pennies ----------
  async cambio(c) {
    const met = metodoDe('cambio'), v = c.fijo ? c.fijo.v : (c.conf.v || ['toca5', 'vale', 'grupo', 'mas', 'inv'][c.r % 5]);
    c.peld = 'A';
    const conPuntos = met === 'puntos' && c.modo !== 'sola';    // en la lección de "puntos", el nickel deja ver sus cinco
    const pila = k => `<div class="pila">${`<i>${Arte.moneda(1)}</i>`.repeat(k)}</div>`, una = val => `<div class="pila una"><i>${Arte.moneda(val)}</i></div>`;
    const grande = val => `<div class="grande">${Arte.moneda(val, conPuntos && val === 5)}</div>`;
    let voz, botones, tipoErr;
    if (v === 'toca5') { voz = 'cam_cual5'; tipoErr = 'no reconoce el nickel'; c.zona.innerHTML = `<div class="precio suelto">${numero(5, { alto: 84, color: '#fff' })}<span>¢</span></div>`; botones = baraja([1, 5]).map(k => ({ html: una(k), ok: k === 5, dato: k })); }
    else if (v === 'vale') { const m = c.fijo ? 5 : elige([5, 5, 1]); voz = 'cam_vale'; tipoErr = m === 5 ? 'no sabe cuánto vale el nickel' : 'no sabe cuánto vale el penny'; c.zona.innerHTML = grande(m); botones = baraja([1, 5, 2]).map(k => ({ html: numero(k, { alto: 110 }), ok: k === m, dato: k })); }
    else if (v === 'grupo') { voz = 'cam_igual'; tipoErr = 'no ve que cinco pennies son un nickel'; c.zona.innerHTML = grande(5); botones = baraja([3, 5, 4]).map(k => ({ html: pila(k), ok: k === 5, dato: k })); }
    else if (v === 'mas') { const k = elige([2, 3, 4]); voz = 'cam_mas'; tipoErr = 'elige donde hay más monedas, no más valor'; c.zona.innerHTML = `<div class="placa"><span class="q">?</span></div>`; botones = baraja([{ html: una(5), ok: true, dato: 5 }, { html: pila(k), ok: false, dato: k }]); }
    else { voz = 'cam_inv'; tipoErr = 'no ve que cinco pennies son un nickel'; c.zona.innerHTML = `<div class="grande ancha">${pila(5)}</div>`; botones = baraja([1, 5]).map(k => ({ html: una(k), ok: k === 5, dato: k })); }
    // manera "cambiar": cinco pennies contados se vuelven un nickel · manera "puntos": el nickel guarda cinco puntos
    const mostrar = async tocaElla => {
      const vieja = $('.trueque', c.zona); if (vieja) vieja.remove();
      if (met === 'puntos') {
        const caja = el(`<div class="trueque"><i class="grande">${Arte.moneda(5, true)}</i></div>`); c.zona.appendChild(caja);
        await decir('l_cam_p', c.lupa); let k = 0;
        for (const p of $$('.pt', caja)) { if (!c.ctx.vivo()) return; p.classList.add('on'); sfx.pop(); await decir('num' + (++k), c.lupa); }
        return;
      }
      const caja = el(`<div class="trueque">${`<i>${Arte.moneda(1)}</i>`.repeat(5)}</div>`); c.zona.appendChild(caja);
      const is = $$('i', caja); let k = 0;
      if (tocaElla) await tocarTodos(c, is, async i => { i.classList.add('on'); sfx.pop(); decir('num' + (++k), c.lupa); });
      else for (const i of is) { if (!c.ctx.vivo()) return; if (c.modo === 'mira') await senalar(c, i, false); i.classList.add('on'); sfx.pop(); await decir('num' + (++k), c.lupa); }
      if (!c.ctx.vivo()) return;
      caja.classList.add('junta'); await espera(520); caja.classList.remove('junta'); caja.innerHTML = `<i class="grande">${Arte.moneda(5)}</i>`; sfx.moneda();
      await decir('l_cam1', c.lupa);
    };
    let resp = '';
    const primera = await preguntar(c, { voz, botones, pista: () => mostrar(false), guiar: () => mostrar(true), demo: () => mostrar(false), alFallar: x => { resp = x.dato; } });
    apuntar(c, 'La moneda de cinco', primera, primera ? null : tipoErr);
    return primera;
  },

  // ---------- pagar con pennies y nickels ----------
  // Las tres primeras pistas traen el nickel ya puesto: solo hay que seguir con pennies. Las dos últimas, paga sola.
  async monedas(c) {
    const met = metodoDe('monedas');
    let [p, puesto] = [[6, true], [8, true], [7, true], [4, false], [8, false]][Math.min(c.r, 4)];
    if (c.conf.precio) [p, puesto] = [c.conf.precio, false];
    else if (c.facil) [p, puesto] = [Math.max(6, p - 1), true];
    if (c.fijo) [p, puesto] = [c.fijo.precio, false];
    c.peld = 'A';
    // apoyo a la vista mientras aprende: el camino de números o los puntos del nickel, según la manera que se le enseñó
    const apoyo = c.modo !== 'sola' || puesto, camino = apoyo && met === 'camino', conPuntos = apoyo && met === 'todas';
    const hacerPasos = () => `<div class="pasos">${Array.from({ length: 10 }, (_, i) => `<i data-n="${i + 1}" class="${i + 1 === p ? 'meta' : ''}">${numero(i + 1, { alto: 38 })}</i>`).join('')}</div>`;
    const pasos = camino ? hacerPasos() : '';
    c.zona.innerHTML = `<div class="tienda"><div class="cosa">${Arte.galleta()}<div class="precio" data-precio="${p}">${numero(p, { alto: 84, color: '#fff' })}<span>¢</span></div></div><div class="tapete" data-total="0"><div class="monedas"></div><div class="total"></div>${pasos}</div></div>`;
    c.opciones.className = 'opciones fuentes';
    const caja = $('.monedas', c.zona), tot = $('.total', c.zona), tapete = $('.tapete', c.zona), pila = [], fuentes = {};
    let total = 0, primera = true, ocupado = false;
    const pintar = () => {
      tot.innerHTML = total ? numero(total, { alto: 66 }) + '<span>¢</span>' : ''; tapete.dataset.total = total;
      $$('.pasos i', c.zona).forEach(i => { const k = +i.dataset.n; i.classList.toggle('aqui', k === total); i.classList.toggle('pasado', k < total); });
    };
    const quitar = m => { const i = pila.indexOf(m); if (i < 0) return; pila.splice(i, 1); total -= m.v; m.e.remove(); pintar(); };
    const agregar = (v, fija) => { const e = el(`<button class="puesta ${fija ? 'fija' : ''}">${Arte.moneda(v, conPuntos && v === 5)}</button>`), m = { v, e, fija }; pila.push(m); caja.appendChild(e); total += v; pintar(); sfx.moneda(); return m; };
    [1, 5].forEach(v => { fuentes[v] = el(`<button class="op fuente" data-v="${v}">${Arte.moneda(v)}</button>`); c.opciones.appendChild(fuentes[v]); });
    if (puesto) { agregar(5, true); fuentes[5].remove(); }
    if (c.modo === 'mira') { // Lupa paga: primero el nickel y después sigue con pennies
      await decir('c6_paga', c.lupa); if (!c.ctx.vivo()) return true;
      await senalar(c, fuentes[5]); const m5 = agregar(5);
      if (met === 'camino') { await decir('l_mon1', c.lupa); await decir('num5', c.lupa); }
      else { await decir('l_mon_c', c.lupa); let k = 0; for (const pt of $$('.pt', m5.e)) { if (!c.ctx.vivo()) return true; pt.classList.add('on'); sfx.pop(); await decir('num' + (++k), c.lupa); } }
      await decir('l_mon2', c.lupa);
      while (total < p && c.ctx.vivo()) { await senalar(c, fuentes[1]); agregar(1); await decir('num' + total, c.lupa); }
      if (!c.ctx.vivo()) return true;
      sfx.bien(); chispas(...centro(tot), 30); await decir('l_mon3', c.lupa); await decir(['num' + total, 'centavos'], c.lupa);
      return true;
    }
    return new Promise(resolve => {
      // en "juntas" brilla la moneda que conviene; con luz 1, solo al empezar
      // La escalera de ayudas cuando paga sola: a la primera pasada sale el camino de números; a la segunda, lo hacen juntas.
      let pasadas = 0, juntas = false;
      const conGuia = () => c.modo === 'juntas' || juntas;
      const mostrarCamino = () => { if (!$('.pasos', c.zona)) { tapete.insertAdjacentHTML('beforeend', hacerPasos()); pintar(); } };
      const guia = () => {
        $$('.fuente', c.opciones).forEach(f => f.classList.remove('luz'));
        if (!conGuia() || total >= p || (!juntas && c.luz < 2 && total > 0)) return;
        fuentes[p - total >= 5 && fuentes[5].isConnected ? 5 : 1].classList.add('luz');
      };
      const poner = async v => {
        if (ocupado || !c.ctx.vivo()) return; audioListo();
        if (conGuia() && total + v > p) { // aquí no se puede fallar: se le señala la que sirve
          sfx.casi(); fuentes[v].classList.add('mal'); setTimeout(() => fuentes[v].classList.remove('mal'), 420); fuentes[1].classList.add('luz'); return;
        }
        const m = agregar(v);
        m.e.addEventListener('click', () => { if (ocupado) return; sfx.pop(); quitar(m); decir('num' + total, c.lupa); });
        if (total === p) {
          ocupado = true; guia(); sfx.bien(); chispas(...centro(tot), 30); c.lupa.classList.add('salta'); setTimeout(() => c.lupa.classList.remove('salta'), 950);
          await decir(['num' + total, 'centavos'], c.lupa); if (!c.ctx.vivo()) return;
          await decir(elige(['contar','cincomas','monedas','juntar','signos'].includes(c.plan.tipo) ? ELOGIOS : ELOGIOS.slice(1)), c.lupa);
          const nota = !puesto && p >= 5 ? (pila.some(x => x.v === 5) ? 'usó el nickel' : 'pagó solo con pennies') : '';
          apuntar(c, 'Pagar con monedas', primera, primera ? null : 'se pasa del precio', p, '', nota); resolve(primera);
        } else if (total > p) {
          ocupado = true; primera = false; pasadas++; c.ay = Math.max(c.ay, pasadas >= 2 ? 3 : 2); sfx.casi();
          await decir('c6_pasaste', c.lupa); if (!c.ctx.vivo()) return;
          quitar(m); mostrarCamino();
          if (pasadas >= 2 && !juntas) { juntas = true; await decir('f_juntas', c.lupa); }
          else if (total) await decir('num' + total, c.lupa);
          if (!c.ctx.vivo()) return;
          ocupado = false; guia();
        } else { decir('num' + total, c.lupa); guia(); }
      };
      [1, 5].forEach(v => fuentes[v].addEventListener('click', () => poner(v)));
      const voz = puesto ? 'c6_ya5' : 'c6_paga';
      c.libre = () => !ocupado;
      c.repetir = () => { if (!ocupado) { c.ay = Math.max(c.ay, 1); decir(voz, c.lupa); } };
      decir(voz, c.lupa); guia();
    });
  },
};
