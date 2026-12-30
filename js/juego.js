'use strict';
// Wildstar y las estrellas perdidas. Mundo 1: la Ciudad de las Pistas (matemáticas de kínder). En español y en inglés.
// La historia avanza por casos; cada caso enseña y practica una destreza del colegio. Sin relojes, sin vidas y sin castigos.

// El orden de la lista es el orden del camino. El id no cambia nunca: con él se guarda el progreso.
// Los casos 8 a 11 enseñan lo que hace falta antes de pagar con monedas: juntar, los signos, seguir desde el cinco y el nickel.
const CASOS = [
  { id: 1, lugar: 'panaderia', tipo: 'contar', conf: { max: 10, arte: 'galleta' }, intro: ['c1_i1', 'c1_i2'], fin: 'c1_f', rondas: 5 },
  { id: 2, lugar: 'calle', tipo: 'volteados', conf: {}, intro: ['c2_i1', 'c2_i2'], fin: 'c2_f', rondas: 6 },
  { id: 3, lugar: 'parque', tipo: 'comparar', conf: {}, intro: ['c3_i1', 'c3_i2'], fin: 'c3_f', rondas: 5 },
  { id: 8, lugar: 'panaderia', tipo: 'juntar', conf: {}, intro: ['c8_i1'], fin: 'c8_f', rondas: 5 },
  { id: 9, lugar: 'jardin', tipo: 'signos', conf: { presenta: true }, intro: ['c9_i1'], fin: 'c9_f', rondas: 6 },
  { id: 4, lugar: 'jardin', tipo: 'contar', conf: { max: 20, arte: 'huella' }, intro: ['c4_i1', 'c4_i2'], fin: 'c4_f', rondas: 5 },
  { id: 5, lugar: 'rio', tipo: 'falta', conf: {}, intro: ['c5_i1', 'c5_i2'], fin: 'c5_f', rondas: 5 },
  { id: 10, lugar: 'jardin', tipo: 'cincomas', conf: {}, intro: ['c10_i1'], fin: 'c10_f', rondas: 5 },
  { id: 11, lugar: 'mercado', tipo: 'cambio', conf: {}, intro: ['c11_i1', 'c6_i2'], fin: 'c11_f', rondas: 5 },
  { id: 6, lugar: 'mercado', tipo: 'monedas', conf: {}, intro: ['c6_i1', 'c6_i2', 'c6_i3'], fin: 'c6_f', rondas: 5 },
  { id: 7, lugar: 'torre', tipo: 'mezcla', conf: {}, intro: ['c7_i1', 'c7_i2'], fin: 'c7_f', rondas: 7 },
  ...CASOS_LECTURA,
];
const CASOS_CIUDAD = CASOS.slice(0, -CASOS_LECTURA.length);
// El caso final repasa todo lo del mundo
const MEZCLA = [
  { tipo: 'contar', conf: { max: 10, arte: 'galleta', rango: [7, 10] } },
  { tipo: 'volteados', conf: { tipoB: false, digito: 7 } },
  { tipo: 'comparar', conf: { dif: 1, pide: 'mas' } },
  { tipo: 'falta', conf: { max: 20 } },
  { tipo: 'signos', conf: { peld: 'C' } },
  { tipo: 'cincomas', conf: { peld: 'A' } },
  { tipo: 'monedas', conf: { precio: 7 } },
];
const NODOS = [[340, 740], [470, 610], [390, 460], [540, 330], [730, 260], [910, 350], [860, 530], [800, 680], [1010, 770], [1290, 640], [1300, 270]];
const NODOS_LECTURA = [[420, 620], [800, 460], [1190, 590]];
const ELOGIOS = ['el1', 'el2', 'el3', 'el4'];
const TEXTO = { es: { sub: 'y las estrellas perdidas' }, en: { sub: 'and the lost stars' } };
const casoHecho = id => !!(E.casos[id] && E.casos[id].hecho);

// ======================= TÍTULO =======================
ESCENAS.titulo = (esc) => {
  musica(false);
  esc.innerHTML = Fondo.noche(false) + `<div class="titulo-logo"><span>Wildstar</span><small>${TEXTO[E.idioma].sub}</small></div>
    <div class="ti-ws">${Arte.wildstar(E.visto.prologo ? E.estrellas : 3)}</div><div class="ti-lupa">${Arte.lupa()}</div>`;
  const estado = el('<div class="offline"></div>');
  estado.textContent = estadoOffline;
  esc.appendChild(estado);
  const jugar = el(`<button class="jugar late">${Arte.ico.jugar}</button>`);
  jugar.addEventListener('click', () => { audioListo(); sfx.brillo(); musica(true); ir(E.visto.prologo ? 'mapa' : 'prologo', { vuelve: true }); });
  esc.appendChild(jugar);
  const nota = botonIco('nota', 'esq-ii' + (E.musica ? '' : ' apagado'), () => { E.musica = !E.musica; guardar(); nota.classList.toggle('apagado', !E.musica); });
  esc.appendChild(nota);
  esc.appendChild(botonIdioma($('.ti-lupa', esc), () => { $('.titulo-logo small', esc).textContent = TEXTO[E.idioma].sub; }));
  // La tuerca es para papá y mamá: hay que dejarla apretada un momento
  const tuerca = el(`<button class="ico esq-sd tenue">${Arte.ico.tuerca}</button>`); let t = null;
  const soltar = () => { clearTimeout(t); tuerca.classList.remove('cargando'); };
  tuerca.addEventListener('pointerdown', () => { tuerca.classList.add('cargando'); t = setTimeout(() => { soltar(); panelPapas(); }, 1500); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => tuerca.addEventListener(n, soltar));
  esc.appendChild(tuerca);
};

// ======================= PRÓLOGO =======================
ESCENAS.prologo = async (esc, ctx) => {
  const terminar = () => { E.visto.prologo = true; guardar(); ir('mapa'); };
  esc.innerHTML = Fondo.noche() + `<div class="pr-ws">${Arte.wildstar(3, 'dormida')}</div><div class="pr-zzz">z z z</div>`;
  $('#capa').appendChild(botonIco('saltar', 'esq-sd', terminar));
  const ws = $('.pr-ws', esc);
  await espera(700); if (!ctx.vivo()) return;
  await decir('pr1'); if (!ctx.vivo()) return;
  const bs = [0, 1, 2].map(i => { const b = el(`<div class="pr-bor b${i}">${Arte.borron()}</div>`); esc.appendChild(b); return b; });
  sfx.travesura(); await espera(60); bs.forEach(b => b.classList.add('entra'));
  await decir('pr2'); if (!ctx.vivo()) return;
  await decir('pr3', bs[1]); if (!ctx.vivo()) return;
  $$('.ws-st', ws).forEach(s => s.classList.remove('viva')); sfx.brillo();
  bs.forEach(b => { b.insertAdjacentHTML('beforeend', `<div class="pr-est">${Arte.estrella(true, 70)}</div>`); });
  await espera(500); bs.forEach(b => b.classList.add('huye')); sfx.travesura();
  await decir('pr4'); if (!ctx.vivo()) return;
  bs.forEach(b => b.remove());
  $('.wildstar', ws).classList.remove('dormida'); $('.pr-zzz', esc).remove(); ws.classList.add('susto');
  await decir('pr5'); if (!ctx.vivo()) return;
  const lu = el(`<div class="pr-lupa">${Arte.lupa()}</div>`); esc.appendChild(lu); await espera(60); lu.classList.add('entra'); sfx.paso();
  await espera(800); if (!ctx.vivo()) return;
  await decir('pr6', lu); if (!ctx.vivo()) return;
  await decir('pr7', lu); if (!ctx.vivo()) return;
  const va = el(`<button class="jugar late peq">${Arte.ico.jugar}</button>`);
  va.addEventListener('click', () => { sfx.brillo(); terminar(); }); esc.appendChild(va);
};

// ======================= MAPA =======================
function decoMapa() {
  return `<svg class="fondo" viewBox="0 0 1600 900" preserveAspectRatio="none">
    <g fill="none" stroke-linecap="round">
      <path d="M1100 436 Q1148 520 1127 643 T1150 930" stroke="#ffe0a4" stroke-width="98"/>
      <path d="M1100 436 Q1148 520 1127 643 T1150 930" stroke="url(#gAgua)" stroke-width="80"/>
      <path d="M1093 435 Q1120 475 1118 516 M1147 544 l-3 34 M1110 610 l-5 32 M1135 823 l8 32" stroke="#ccf7ff" stroke-width="8"/>
    </g>
    <g transform="translate(1100 410)">
      <ellipse rx="109" ry="49" fill="#73d0fc"/><path d="M-65 4 q20 -7 40 0 t40 0 M24 22 q16 -6 36 0" fill="none" stroke="#dfffff" stroke-width="6"/>
      <path d="M-91 -5 Q-110 -58 -79 -30 Q-63 -77 -54 -14 Q-31 -37 -35 -6Z" fill="#45965c"/>
    </g>
    <g transform="translate(1205 20)"><rect x="40" y="110" width="110" height="170" rx="10" fill="#8a6be6"/><path d="M26 118 L95 30 L164 118 Z" fill="#ff8fb0"/><circle cx="95" cy="170" r="34" fill="#fff8e1" stroke="#ffc93d" stroke-width="7"/><path d="M95 170 V148 M95 170 L110 178" stroke="#3b2a7a" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(170 500)"><rect x="0" y="50" width="120" height="90" rx="10" fill="#fff0c8"/><path d="M-12 56 L60 0 L132 56 Z" fill="#ff8a5c"/><rect x="44" y="86" width="32" height="54" rx="6" fill="#a96a34"/></g>
    <g transform="translate(560 400)"><rect x="0" y="40" width="90" height="80" rx="8" fill="#fff6dc"/><path d="M-10 46 L45 0 L100 46 Z" fill="#4aa8e0"/><rect x="100" y="56" width="80" height="64" rx="8" fill="#ffd0dc"/><path d="M92 62 L140 22 L188 62 Z" fill="#f06f92"/></g>
    <g fill="#579ed0" stroke="#fff" stroke-width="4">
      <rect x="578" y="462" width="22" height="26" rx="4"/><rect x="670" y="472" width="22" height="23" rx="4"/>
      <rect x="191" y="569" width="25" height="30" rx="5"/><rect x="250" y="569" width="25" height="30" rx="5"/>
    </g>
    <path d="M612 520v-27a12 12 0 0 1 24 0v27 M707 520v-23a10 10 0 0 1 20 0v23" fill="#aa6146"/>
    ${[[700, 790], [880, 800], [620, 840]].map(([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-8" y="0" width="16" height="50" rx="5" fill="#a96a34"/><circle cx="0" cy="-20" r="44" fill="#58b84f"/><circle cx="-24" cy="0" r="28" fill="#6fcc5c"/></g>`).join('')}
    ${[[930, 620], [1010, 650], [960, 690]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="${['#ff8fb0', '#ffd166', '#b79cf7'][i]}"/><circle cx="${x}" cy="${y}" r="5" fill="#fff6c8"/>`).join('')}
    <g transform="translate(1450 560)"><path d="M0 60 H150 L130 0 H20 Z" fill="#ff6f98"/><rect x="14" y="60" width="122" height="60" fill="#fff4dc"/><path d="M20 0 H56 L50 60 H0 Z M94 0 H130 L150 60 H100 Z" fill="#fff"/></g>
  </svg>`;
}
ESCENAS.mapa = async (esc, ctx) => {
  musica(true);

  const lecturaAbierta = casoHecho(7) || E.todoAbierto;
  const en = E.idioma === 'en';
  const lectura = lecturaAbierta && (ctx.datos.lectura ?? casoHecho(7));
  const casos = lectura ? CASOS_LECTURA : CASOS_CIUDAD;
  const nodos = lectura ? NODOS_LECTURA : NODOS;
  // Cada mapa tiene su propio siguiente nivel, incluso en partidas antiguas con huecos.
  const actualId = casos.find(c => !casoHecho(c.id))?.id;
  const fichaId = casos.some(c => c.id === actualId) ? actualId : casos.at(-1).id;
  const d = nodos.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
  const titulo = en ? 'The Sound Trail' : 'El sendero de los sonidos';
  esc.innerHTML = Fondo.dia() + (lectura ? `<h1 class="rd-mapa-titulo">${titulo}</h1>` : decoMapa()) + `<div class="nubes"><div>${Arte.nube()}</div><div>${Arte.nube()}</div></div>
    <svg class="camino" viewBox="0 0 1600 900"><path class="c0" d="${d}"/><path class="c1" d="${d}"/><path class="c2" d="${d}"/></svg>
    <div class="mapa-guia">${Arte.lupa()}</div>
    <div class="marcador">${[1, 2, 3].map(i => Arte.estrella(i <= E.estrellas, 70)).join('')}</div>`;
  $$('.nubes .nube', esc).forEach((n, i) => { n.style.top = (i ? 90 : 230) + 'px'; n.style.animationDelay = (-i * 36 - 10) + 's'; });
  const lupa = $('.mapa-guia', esc);
  $('#capa').appendChild(botonIco('casa', 'esq-si', () => ir('titulo')));
  $('#capa').appendChild(botonIdioma(lupa, () => ir('mapa', { lectura })));
  const destino = lectura ? (en ? 'Clue City' : 'Ciudad de las pistas') : titulo;
  const portal = el(`<button class="pronto rd-portal" ${lecturaAbierta ? '' : 'aria-disabled="true"'}>${lecturaAbierta ? (lectura ? '← ' : '♫ ') : ''}${destino}</button>`);
  portal.addEventListener('click', () => {
    audioListo();
    if (lecturaAbierta) { sfx.pop(); ir('mapa', { lectura: !lectura }); }
    else { sfx.casi(); decir('m_bloq', lupa); }
  });
  esc.appendChild(portal);
  casos.forEach((c, i) => {
    const [x, y] = nodos[i];   // el número del botón es su lugar en el camino
    const numeroCaso = CASOS.indexOf(c) + 1;
    const est = casoHecho(c.id) ? 'hecho' : (c.id === actualId ? 'actual' : (E.todoAbierto ? 'abierto' : 'cerrado'));
    const etiqueta = `${en ? 'Level' : 'Nivel'} ${numeroCaso}${c.titulo ? ' · ' + c.titulo[en ? 1 : 0] : ''}`;
    const b = el(`<button class="nodo ${est}" aria-label="${etiqueta}" data-caso="${c.id}" style="left:${x - 62}px;top:${y - 62}px">${est === 'cerrado' ? Arte.ico.candado : numero(numeroCaso, { alto: 66, color: '#fff', grueso: 18 })}${est === 'hecho' ? `<span class="patita">${Arte.ico.pata}</span>` : ''}</button>`);
    b.addEventListener('click', () => {
      audioListo();
      if (est === 'cerrado') { sfx.casi(); decir('m_bloq', lupa); b.classList.add('tiembla'); setTimeout(() => b.classList.remove('tiembla'), 500); }
      else { sfx.pop(); ir('caso', { id: c.id }); }
    });
    if (['cincomas', 'cambio', 'monedas'].includes(c.tipo) && est !== 'cerrado') {
      const icono = c.tipo === 'cincomas' ? Arte.mano(5) : Arte.moneda(5, c.tipo === 'cambio');
      b.insertAdjacentHTML('beforeend', `<span class="insignia">${icono}</span>`);
    }
    esc.appendChild(b);
  });
  // la estrella junto a Lupa es la práctica del día: aparece cuando ya resolvió tres casos
  let dia = null;
  if (CASOS.filter(k => casoHecho(k.id)).length >= 3) {
    const hecha = E.dia.fecha === hoy();
    dia = el(`<button aria-label="${en ? 'Daily practice' : 'Práctica del día'}" class="dia ${hecha ? 'hecha' : 'late'}">${Arte.estrella(true, 96)}<strong>${en ? 'Practice' : 'Practicar'}</strong>${hecha ? `<span class="patita">${Arte.ico.pata}</span>` : ''}</button>`);
    dia.addEventListener('click', () => { audioListo(); sfx.brillo(); ir('caso', { id: 'dia' }); }); esc.appendChild(dia);
  }
  // Wildstar camina por el mapa
  const recien = ctx.datos.recien;
  const desde = casos.some(c => c.id === recien) ? recien : fichaId;
  const pos = id => { const [x, y] = nodos[casos.findIndex(k => k.id === id)]; return [x - 150, y - 200]; };
  const ficha = el(`<div class="ficha" style="left:${pos(desde)[0]}px;top:${pos(desde)[1]}px">${Arte.wildstar(E.estrellas)}</div>`); esc.appendChild(ficha);
  await espera(500); if (!ctx.vivo()) return;
  if (recien && actualId === fichaId && actualId !== desde) {
    ficha.style.left = pos(actualId)[0] + 'px'; ficha.style.top = pos(actualId)[1] + 'px';
    sfx.paso(); setTimeout(() => sfx.paso(), 350); setTimeout(() => sfx.paso(), 700);
    await espera(1500); if (!ctx.vivo()) return;
    if (J.casosSesion >= 2 && !J.avisoDescanso) {
      // después de dos casos, Lupa propone descansar; ella decide
      J.avisoDescanso = true;
      const caja = el(`<div class="descanso"></div>`);
      caja.appendChild(botonIco('jugar', 'oro', () => { caja.remove(); decir('m_sig', lupa); }));
      caja.appendChild(botonIco('luna', '', async () => { caja.remove(); await decir('m_adios', lupa); if (ctx.vivo()) ir('titulo'); }));
      esc.appendChild(caja);
      await decir('m_descanso', lupa);
    } else await decir('m_sig', lupa);
  } else if (!E.visto.mapa) { E.visto.mapa = true; guardar(); await decir('m_hola', lupa); }
  else if (ctx.datos.vuelve) await decir('m_volver', lupa);
  if (dia && !E.visto.dia && ctx.vivo()) { E.visto.dia = true; guardar(); dia.classList.add('luz'); await decir('m_dia', lupa); dia.classList.remove('luz'); }
};

// ======================= UN CASO =======================
// Momentos: la historia, la lección (mira y juntas), tú sola y el cierre. La bombilla repite la explicación cuando ella quiera.
ESCENAS.caso = async (esc, ctx) => {
  const caso = ctx.datos.id === 'dia' ? casoDelDia() : CASOS.find(c => c.id === ctx.datos.id);
  esc.innerHTML = Fondo.lugar(caso.lugar) + `<div class="zona"></div><div class="opciones"></div><div class="guia">${Arte.lupa()}</div><div class="pips">${'<i></i>'.repeat(caso.rondas)}</div>`;
  if (caso.lugar === 'torre') esc.classList.add('de-noche');   // de noche, los números sueltos se pintan claros
  const c = { esc, ctx, caso, zona: $('.zona', esc), opciones: $('.opciones', esc), lupa: $('.guia', esc), repetir: null, libre: null, fallosSeguidos: 0, facil: 0, r: 0, conf: {}, modo: 'sola', fijo: null, luz: 0, ay: 0, peld: 'A', plan: null };
  J.c = c;
  const volverMapa = caso.id === 'dia' ? {} : { lectura: CASOS_LECTURA.includes(caso) };
  $('#capa').appendChild(botonIco('casa', 'esq-si', () => ir('mapa', volverMapa)));
  $('#capa').appendChild(botonIco('oir', 'esq-sd', () => { if (c.repetir && !c.enPizarra) c.repetir(); }));
  const planDe = r => caso.planes ? caso.planes[r] : (caso.tipo === 'mezcla' ? MEZCLA[r] : caso);
  const yaJugado = caso.id !== 'dia' && !!E.casos[caso.id];
  const saltar = botonIco('saltar', 'esq-id', () => pararVoz()); $('#capa').appendChild(saltar);
  await espera(450); if (!ctx.vivo()) return;
  await decir(yaJugado ? caso.intro.slice(-1) : caso.intro, c.lupa);
  saltar.remove(); if (!ctx.vivo()) return;
  if (caso.id !== 'dia' && !E.casos[caso.id]) { E.casos[caso.id] = { hecho: false, veces: 0 }; guardar(); }
  const bomb = botonIco('bombilla', 'esq-id', () => bombilla(c)); $('#capa').appendChild(bomb);
  const explicar = async (plan, completa) => {
    await leccion(c, plan, completa); if (!ctx.vivo()) return;
    await decir('f_sola', c.lupa); if (!ctx.vivo()) return;
    if (!E.visto.bombilla) { E.visto.bombilla = true; guardar(); bomb.classList.add('luz'); await decir('f_bombilla', c.lupa); bomb.classList.remove('luz'); }
  };
  // La lección va completa (mira y juntas) la primera vez o si le está costando; solo "mira" cuando toca probar otra manera.
  const tema = caso.tipo !== 'mezcla' && TEMAS[temaDe(caso)] ? temaDe(caso) : null;
  if (tema) {
    const L = E.lecciones[tema], T = TEMAS[tema], primeraVez = !L || !Object.keys(L.vistas).length;
    const cuesta = estadoDe(T.destreza).est === 'apoyo', faltaVer = T.metodos.some(m => !(L && L.vistas[m]));
    if (primeraVez || cuesta || faltaVer) { await explicar(caso, primeraVez || cuesta); if (!ctx.vivo()) return; } else fase(c, 'sola');
  }
  const pips = $$('.pips i', esc);
  for (let r = 0; r < caso.rondas; r++) {
    const plan = planDe(r);
    if (plan.mira && TEMAS[temaDe(plan)]) { await explicar(plan, false); if (!ctx.vivo()) return; }
    c.r = plan.nivel != null ? plan.nivel : r;
    pips[r].classList.add('ahora');
    const primera = await pistaEn(c, plan, 'sola');
    if (!ctx.vivo()) return;
    pips[r].classList.remove('ahora'); pips[r].classList.add(primera ? 'bien' : 'ayuda');   // verde: a la primera; amarillo: con ayuda
    // dos tropiezos seguidos: la siguiente pista es más fácil y baja un peldaño
    if (primera) { c.fallosSeguidos = 0; c.facil = 0; } else if (++c.fallosSeguidos >= 2) c.facil = 1;
    await espera(400); if (!ctx.vivo()) return;
  }
  // caso resuelto
  bomb.remove(); c.zona.innerHTML = ''; c.opciones.innerHTML = ''; c.repetir = null; c.plan = null;
  if (caso.id === 'dia') E.dia = { fecha: hoy(), veces: (E.dia.veces || 0) + 1 };
  else {
    E.casos[caso.id].hecho = true; E.casos[caso.id].veces++;
    if (CASOS_LECTURA.every(k => casoHecho(k.id))) E.estrellas = Math.max(E.estrellas, 2);
  }
  J.casosSesion++; anotarSesion();
  esc.appendChild(el(`<div class="cierre"><div class="sello-caja">${Arte.sello()}</div></div>`));
  sfx.fanfarria(); confeti(); c.lupa.classList.add('salta');
  await decir(caso.fin, c.lupa); if (!ctx.vivo()) return;
  await espera(900); if (!ctx.vivo()) return;
  if (caso.id === 7 && !E.visto.final1) ir('final');
  else ir('mapa', { ...(caso.id === 7 ? { lectura: true } : volverMapa), recien: caso.id });
};

// ======================= FINAL DEL MUNDO 1 =======================
ESCENAS.final = async (esc, ctx) => {
  const cerrar = () => { E.estrellas = Math.max(E.estrellas, 1); E.visto.final1 = true; guardar(); ir('mapa', { recien: 7 }); };
  esc.innerHTML = Fondo.lugar('torre') + `<div class="fi-lupa">${Arte.lupa()}</div><div class="fi-ws">${Arte.wildstar(E.estrellas)}</div>
    <div class="fi-bor">${Arte.borron()}<div class="fi-est">${Arte.estrella(true, 120)}</div></div>`;
  $('#capa').appendChild(botonIco('saltar', 'esq-sd', cerrar));
  const bor = $('.fi-bor', esc), ws = $('.fi-ws', esc), lu = $('.fi-lupa', esc);
  await espera(600); if (!ctx.vivo()) return;
  sfx.travesura(); await decir('c7_b1', bor); if (!ctx.vivo()) return;
  await decir('c7_b2', bor); if (!ctx.vivo()) return;
  const est = $('.fi-est', esc); est.classList.add('vuela'); sfx.brillo();
  await espera(1400); if (!ctx.vivo()) return;
  est.remove(); const s1 = $('.ws-st1', ws); s1.classList.add('viva'); chispas(...centro(s1), 44); confeti(); sfx.fanfarria(); ws.classList.add('salta');
  E.estrellas = Math.max(E.estrellas, 1); E.visto.final1 = true; guardar();
  await decir('c7_n1'); if (!ctx.vivo()) return;
  await decir('c7_l1', lu); if (!ctx.vivo()) return;
  await decir('c7_l2', lu); if (!ctx.vivo()) return;
  const va = el(`<button class="jugar late peq">${Arte.ico.jugar}</button>`);
  va.addEventListener('click', () => { sfx.brillo(); cerrar(); }); esc.appendChild(va);
};

// Para probar el juego de punta a punta sin esperar las voces
window.__juego = { J, ir, estado: () => E, CASOS, TEMAS, DESTREZAS, panelPapas, informe, informeTexto, estadoDe, raizDe, compararMetodos, casoDelDia, cargar: () => cargar(), reiniciar: () => { E = nuevoEstado(); guardar(); } };
