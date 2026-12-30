'use strict';
// El informe para papá, mamá y la maestra, y el panel de papás. Todo sale de reglas fijas sobre lo que quedó anotado
// en este aparato: ningún modelo de IA decide ni redacta nada aquí. Describe lo que ella hizo; no le pone nombre.

const ESTADOS = { dominada: ['ya la domina', 'mastered'], camino: ['va en camino', 'on the way'], apoyo: ['necesita apoyo', 'needs support'], olvido: ['se le está olvidando', 'slipping'], sin: ['aún sin datos suficientes', 'not enough data yet'] };
const ERRORES_EN = {
  'orden de las palabras':'word order','otra opción': 'another option','otro valor de moneda':'another coin value','otro grupo de monedas':'a different coin count',
  'eligió una cantidad menor':'chose a smaller number','eligió una cantidad mayor':'chose a larger number',
  'otra letra o sonido':'a different letter or sound','otra palabra':'a different word',
  'confunde ch y sh': 'confuses CH and SH', 'elige otro sonido inicial': 'picks a different beginning sound',
  'se pasa o le falta uno': 'off by one', 'olvida la decena': 'drops the ten', 'otro número': 'another number',
  'cuando se pide más': 'when asked for "more"', 'cuando se pide menos': 'when asked for "less"', 'entre 11 y 20': 'between 11 and 20', 'hasta 10': 'up to 10',
  'se pasa del precio': 'goes over the price', 'dice un solo grupo (no los junta)': 'says only one group (does not combine them)', 'cuenta mal por uno': 'miscounts by one',
  'no reconoce el más': 'does not recognize the plus sign', 'no reconoce el igual': 'does not recognize the equals sign',
  'dice uno de los dos números (no suma)': 'says one of the two numbers (does not add)', 'dice cinco (no sigue contando)': 'says five (does not count on)',
  'olvida el cinco (dice solo lo que sigue)': 'drops the five (says only what comes after)', 'no reconoce el nickel': 'does not recognize the nickel',
  'no sabe cuánto vale el nickel': 'does not know what the nickel is worth', 'no sabe cuánto vale el penny': 'does not know what the penny is worth',
  'no ve que cinco pennies son un nickel': 'does not see that five pennies make a nickel', 'elige donde hay más monedas, no más valor': 'picks more coins, not more value',
};
const errorEn = e => ERRORES_EN[e] || e.replace(/^escoge el (\d) volteado$/, 'picks the backwards $1').replace(/^no ve el (\d) volteado$/, 'misses the backwards $1');

// Con qué manera de explicar le va mejor, tema por tema, y si alguna familia se repite.
function resumenMetodos(id) {
  const t = (es, en) => id === 'en' ? en : es, lineas = [], gana = {};
  for (const tema of Object.keys(TEMAS)) {
    const T = TEMAS[tema]; if (T.metodos.length < 2) continue;
    const c = compararMetodos(tema); if (!c.filas.some(f => f.n)) continue;
    const desc = c.filas.map(f => `${METODOS[f.m][id]}: ${f.ok} ${t('de', 'of')} ${f.n}`).join(' · ');
    const concl = c.filas.some(f => f.n < 5) ? t('faltan datos (mínimo 5 respuestas con cada manera)', 'not enough data yet (at least 5 answers with each way)')
      : !c.mejor ? t('le va parecido con las dos', 'about the same with both')
        : t(`le va mejor con "${METODOS[c.mejor].es}"`, `does better with "${METODOS[c.mejor].en}"`) + (c.firme ? '' : t(' (primera impresión, pocos datos)', ' (first impression, little data)'));
    lineas.push(`${id === 'en' ? DESTREZAS[T.destreza].en : T.destreza}: ${desc}. ${concl[0].toUpperCase() + concl.slice(1)}.`);
    if (c.mejor) gana[METODOS[c.mejor].fam] = (gana[METODOS[c.mejor].fam] || 0) + 1;
  }
  const top = Object.entries(gana).sort((a, b) => b[1] - a[1])[0];
  if (top && top[1] >= 2) lineas.push(t(`Lo que se repite: en ${top[1]} temas le fue mejor con explicaciones de "${FAMILIAS[top[0]][0]}".`, `A pattern: in ${top[1]} topics she did better with explanations based on "${FAMILIAS[top[0]][1]}".`));
  return lineas;
}

// El informe, en español ('es') o en inglés ('en'). Devuelve secciones: [{ h: título, l: [líneas] }].
function informe(id) {
  const t = (es, en) => id === 'en' ? en : es, k = id === 'en' ? 1 : 0, nom = n => id === 'en' ? DESTREZAS[n].en : n;
  const todas = Object.keys(DESTREZAS).map(n => Object.assign({ nombre: n }, estadoDe(n)));
  const dom = todas.filter(e => e.est === 'dominada'), flojas = todas.filter(e => e.est === 'apoyo' || e.est === 'olvido');
  const raices = [...new Set(flojas.map(e => raizDe(e.nombre)))].slice(0, 3), S = [];
  S.push({ h: t('Lo que ya domina', 'What she has mastered'), l: dom.length ? dom.map(e => `${nom(e.nombre)} (${t('desde el', 'since')} ${E.dominadas[e.nombre] || hoy()})`)
    : [t('Todavía ninguna destreza cumple la regla: 4 de 5 a la primera, en dos días distintos.', 'No skill meets the rule yet: 4 out of 5 on the first try, on two different days.')] });
  const ap = [];
  for (const f of flojas.slice(0, 3)) {
    const n = f.nombre, e = f, malas = e.rs.filter(r => !r.ok), ej = malas.filter(r => r.n && r.r).pop(), g = E.destrezas[n], raiz = raizDe(n);
    const top = g ? Object.entries(g.errores).sort((x, y) => y[1] - x[1])[0] : null;
    ap.push(`• ${nom(n)} (${ESTADOS[e.est][k]}): ` + t(`acertó ${e.ok} de ${e.n} a la primera.`, `${e.ok} of ${e.n} correct on the first try.`));
    if (ej) ap.push('   ' + t(`Un ejemplo real: con ${ej.n} respondió ${ej.r}.`, `A real example: for ${ej.n} she answered ${ej.r}.`));
    if (top) ap.push('   ' + t(`Lo más frecuente: ${top[0]} (${top[1]} veces).`, `Most frequent: ${errorEn(top[0])} (${top[1]} times).`));
    if (e.ay3) ap.push('   ' + t(`En ${e.ay3} de las últimas ${e.n} hubo que hacerlo juntas.`, `In ${e.ay3} of the last ${e.n}, it had to be done together.`));
    const usoN = e.rs.filter(r => r.no === 'usó el nickel').length, soloP = e.rs.filter(r => r.no === 'pagó solo con pennies').length;
    if (usoN + soloP) ap.push('   ' + t(`Cuando pagó sola 5 centavos o más, usó el nickel ${usoN} de ${usoN + soloP} veces.`, `When paying 5 cents or more on her own, she used the nickel ${usoN} of ${usoN + soloP} times.`));
    if (raiz !== n) { const er = estadoDe(raiz); ap.push('   ' + t(`Primero hace falta: ${raiz} (${er.nunca ? 'todavía no la ha practicado en el juego' : ESTADOS[er.est][0]}). El juego empieza por ahí.`, `What comes first: ${DESTREZAS[raiz].en} (${er.nunca ? 'not practiced in the game yet' : ESTADOS[er.est][1]}). The game starts there.`)); }
  }
  if (!ap.length) ap.push(t('Con las reglas del juego, hoy ninguna destreza aparece como "necesita apoyo". Si alguna tiene menos de ocho respuestas, todavía no se opina.', 'By the game\'s rules, no skill shows as "needs support" today. A skill with fewer than eight answers is not judged yet.'));
  S.push({ h: t('Lo que necesita apoyo', 'What needs support'), l: ap });
  if (raices.length) {
    S.push({ h: t('Lo que el juego está haciendo', 'What the game is doing'), l: [t('Se lo vuelve a explicar antes de practicar, lo incluye en la práctica del día (nunca más de dos pistas seguidas de lo difícil) y prueba otra manera de explicarlo.', 'It explains it again before practice, adds it to the daily practice (never more than two hard clues in a row), and tries another way of explaining it.')] });
    S.push({ h: t('Para hacer en casa (5 minutos)', 'To do at home (5 minutes)'), l: raices.slice(0, 2).map(n => '• ' + DESTREZAS[n].casa[k]) });
    S.push({ h: t('Para preguntarle a la maestra', 'To ask the teacher'), l: raices.slice(0, 2).map(n => '• ' + t(`¿Ve lo mismo en clase con "${n}"? ¿Cómo lo trabajan allá, para hacerlo igual en casa?`, `Do you see the same in class with "${DESTREZAS[n].en}"? How do you practice it there, so we can do the same at home?`)) });
  }
  const met = resumenMetodos(id);
  S.push({ h: t('Con qué manera de explicar le va mejor', 'Which way of explaining works better'), l: met.length ? met.concat(t('Ojo: lo que se ve de segundo suele salir mejor, porque ya practicó. Por eso el juego alterna cuál manera va primero en cada tema.', 'Note: whatever comes second tends to go better, because she has practiced. That is why the game alternates which way comes first in each topic.'))
    : [t('Todavía no hay datos. El juego alterna dos maneras de explicar cada tema y compara cómo responde después de cada una.', 'No data yet. The game alternates two ways of explaining each topic and compares how she answers after each one.')] });
  const fechas = E.registro.map(r => r.f).sort(), intentos = Object.values(E.destrezas).reduce((a, d) => a + d.intentos, 0);
  S.push({ h: t('De dónde sale esto', 'Where this comes from'), l: [t(`${intentos} respuestas en ${E.sesiones.length} ${E.sesiones.length === 1 ? 'día' : 'días'} de juego` + (fechas.length ? `, entre el ${fechas[0]} y el ${fechas[fechas.length - 1]}` : '') + '. Cuenta solo la primera respuesta de cada pregunta. El juego ve unos minutos al día: describe lo que ella hizo, no dice por qué.',
    `${intentos} answers over ${E.sesiones.length} ${E.sesiones.length === 1 ? 'day' : 'days'} of play` + (fechas.length ? `, from ${fechas[0]} to ${fechas[fechas.length - 1]}` : '') + '. Only the first answer to each question counts. The game sees a few minutes a day: it describes what she did, not why.')] });
  return S;
}
const informeTexto = id => [
  id==='en'?'Wildstar · Kindergarten practice report':'Wildstar · Informe de práctica de kínder',
  (id==='en'?'Next level ':'Siguiente nivel ')+nivelActual(E)+' · '+(id==='en'?'Badges ':'Insignias ')+cantidadPremios(),
  informe(id).map(s => '\n' + s.h.toUpperCase() + '\n' + s.l.join('\n')).join('\n')
].join('\n');

function semanaColegio(id) {
  const et = (es,en) => id === 'en' ? en : es;
  const sugeridas = ['Reconocer el sonido inicial', 'Reconocer CH al inicio', 'Reconocer SH al inicio',
    'La moneda de cinco','Pagar con monedas',FICHAS.frecuentes[1],FICHAS.dictado[1]];
  const vigente = E.semana && E.semana.fecha <= hoy() && hoy() < E.semana.hasta;
  const seleccion = vigente ? E.semana.destrezas : sugeridas;
  const temas = Object.keys(DESTREZAS);
  const orden = [...new Set([...seleccion, ...temas])];
  return `<h3>${et('Esta semana','This week')}</h3>
    <p>${vigente ? et(`Plan de 7 días desde el ${E.semana.fecha}.`,`Seven-day plan starting ${E.semana.fecha}.`) : et('Propuesta para esta semana.','Suggested activities for this week.')}
    ${et('El repaso combina los temas elegidos con los que necesitan refuerzo. Para incluir un tema nuevo, practíquenlo primero en Practicar.','Review mixes selected topics with skills that need practice. For a new topic, play it in Practice first.')}</p>
    <fieldset class="rd-semana"><legend>${et('Elegir actividades','Choose activities')}</legend>
    ${orden.map(n => `<label><input type="checkbox" name="semana" value="${temas.indexOf(n)}" ${seleccion.includes(n) ? 'checked' : ''}> ${et(n,DESTREZAS[n].en)} · ${ESTADOS[estadoDe(n).est][id==='en'?1:0]}</label>`).join('')}
    </fieldset>
    <div class="fila-b"><button class="b" data-a="semana">${et('Guardar plan de 7 días','Save 7-day plan')}</button></div>`;
}

function panelPapas(id=E.idioma) {
  const et=(es,en)=>id==='en'?en:es;
  const filas = Object.keys(DESTREZAS).filter(n => E.destrezas[n]).map(n => {
    const d = E.destrezas[n], e = estadoDe(n);
    return `<tr><td>${et(n,DESTREZAS[n].en)}</td><td class="e-${e.est}">${ESTADOS[e.est][id==='en'?1:0]}${e.viejo?' *':''}</td><td>${d.aciertos} / ${d.intentos}</td><td>${Object.entries(d.errores).map(([a,b])=>`${et(a,errorEn(a))} (${b})`).join(', ')||'—'}</td><td>${d.ultimo||''}</td></tr>`;
  }).join('');
  const dig = Object.entries(E.digitos).filter(([,g])=>g.volteado>0).map(([d,g])=>`${d} (${g.volteado} / ${g.bien+g.volteado})`).join(', ');
  const ses = E.sesiones.slice(-7).map(s=>`<tr><td>${s.fecha}</td><td>${s.casos}</td><td>${s.minutos}</td></tr>`).join('');
  const hechas=Object.keys(FAMILIA).filter(k=>E.viaje.familia[k]>0);
  const pendientes=casoDelDia().flojas.map(k=>et(k,DESTREZAS[k].en));
  const inf = informe(id).map(s=>`<h4>${s.h}</h4>${s.l.map(x=>`<p>${x.replace(/^ +/,m=>'&nbsp;'.repeat(m.length*2))}</p>`).join('')}`).join('');
  const boton=(a,es,en,clase='')=>`<button class="b ${clase}" data-a="${a}">${et(es,en)}</button>`;
  const p=el(`<div class="papas" lang="${id}" role="dialog" aria-modal="true">
    <div class="familia-cab"><h2>${et('Para la familia','For the family')}</h2>
    ${boton('idioma','English','Español','gris')}${boton('cerrar','Cerrar','Close')}</div>
    <div class="resumen">
      <strong>${et('Siguiente nivel','Next level')} ${nivelActual(E)}</strong>
      <span>${cantidadPremios()} ${et('insignias','badges')}</span>
      <span>${E.estrellas} / 3 ${et('estrellas','stars')}</span>
      <span>${hechas.length} / ${Object.keys(FAMILIA).length} ${et('en familia','together')}</span>
    </div>
    <p class="nota estado-copia" role="status"></p>
    <div class="fila-b">${boton('descargar','Descargar copia JSON','Download JSON backup')}${boton('restaurar','Restaurar copia','Restore backup')}${boton('csv','Métricas CSV','CSV metrics','gris')}<input class="archivo" type="file" accept=".json,application/json" hidden></div>
    <button type="button" class="nota offline" data-idioma="${id}"></button>
    ${pendientes.length?`<div class="proximo-repaso"><strong>${et('Próximo repaso','Next review')}</strong><p>${pendientes.join(' · ')}</p>
      <p class="nota">${et('El juego propone otra explicación si hubo errores recientes, ayuda paso a paso o una dificultad en un tema anterior. Puede sugerir una práctica antes de tener datos para evaluar la destreza.','The game offers another example after recent mistakes, guided help or difficulty with an earlier skill. It can suggest practice before there is enough data to assess the skill.')}</p>
      ${boton('practicar','Empezar repaso','Start review')}</div>`:''}
    <h3>${et('Informe de práctica','Practice report')}</h3>
    <div class="inf">${inf}</div>
    <div class="fila-b">${boton('copiar','Copiar el informe','Copy report')}</div>
    <p class="nota">${et('Revisa el informe antes de compartirlo. Los resultados se guardan solo en este dispositivo.','Read the report before sharing it. Results are saved on this device only.')}</p>
    ${semanaColegio(id)}
    <h3>${et('Cómo le va en cada destreza','Progress by skill')}</h3>
    ${filas?`<table><tr><th>${et('Destreza','Skill')}</th><th>${et('Cómo va','Progress')}</th><th>${et('A la primera','First try')}</th><th>${et('Qué le cuesta','Challenges')}</th><th>${et('Última vez','Last played')}</th></tr>${filas}</table>`:`<p>${et('Todavía no hay respuestas.','No answers yet.')}</p>`}
    <p class="nota">${et('Cuenta solo el primer intento. El dominio requiere al menos un 80 % sin ayuda importante en dos días distintos, con un mínimo de ocho respuestas. El asterisco identifica un cálculo basado en el historial acumulado.','Only first attempts count. Mastery takes at least 80% without major help on two separate days and at least eight answers. An asterisk marks an estimate based on lifetime totals.')}</p>
    <h3>${et('Números que escogió volteados','Reversed numbers chosen')}</h3><p>${dig||et('Ninguno hasta ahora.','None so far.')}</p>
    <h3>${et('Misiones en familia','Family missions')}</h3>
    <p>${hechas.map(k=>`${FAMILIA[k][id==='en'?2:1]} × ${E.viaje.familia[k]}`).join(' · ')||et('En Practicar, entra en En familia.','In Practice, select Together.')}</p>
    <p class="nota">${et('Las misiones se marcan juntas. Los dibujos se borran al salir y no se califican.','Mark missions together. Drawings clear when you leave and are never graded.')}</p>
    <p>${et('Lecturas en familia','Read together')} · ${Object.keys(E.viaje.lecturas).length} / ${LECTURAS.length}</p>
    <h3>${et('Últimos días de juego','Recent play days')}</h3>
    ${ses?`<table><tr><th>${et('Día','Day')}</th><th>${et('Sesiones completadas','Completed activities')}</th><th>${et('Minutos (aprox.)','Minutes (approx.)')}</th></tr>${ses}</table>`:`<p>${et('Sin datos todavía.','No data yet.')}</p>`}
    <div class="fila-b">${boton('cerrar','Cerrar','Close')}${boton('abrir',E.todoAbierto?'Recuperar orden del camino':'Abrir los 14 niveles iniciales',E.todoAbierto?'Restore level order':'Open first 14 levels','gris')}${boton('prologo','Repetir el prólogo','Replay intro','gris')}${boton('borrar','Borrar todo el progreso','Erase all progress','rojo')}</div>
  </div>`);
  p.addEventListener('click', ev => {
    const a = ev.target.dataset?.a; if (!a) return;
    if (a === 'cerrar') {p.remove();$('.tenue')?.focus();}
    if (a === 'practicar') {p.remove();audioListo();ir('caso',{id:'dia',regreso:{volver:'titulo',grupo:0,lote:0}});return;}
    if (a === 'semana') {
      const temas=Object.keys(DESTREZAS);
      const destrezas=$$('input[name="semana"]:checked',p).map(input=>temas[Number(input.value)]);
      const fecha=hoy(),corte=new Date(fecha+'T00:00:00Z');
      corte.setUTCDate(corte.getUTCDate()+7);
      E.semana={fecha,hasta:corte.toISOString().slice(0,10),destrezas};
      guardar();p.remove();panelPapas(id);
    }
    if (a === 'idioma') { p.remove(); panelPapas(id === 'en' ? 'es' : 'en'); }
    if (a === 'copiar') {
      const listo=()=>{ev.target.textContent=et('Copiado','Copied');};
      const manual=()=>{ev.target.textContent=et('Selecciona el informe para copiarlo','Select the report to copy');};
      if(navigator.clipboard?.writeText)navigator.clipboard.writeText(informeTexto(id)).then(listo,manual);
      else manual();
    }
    if (a === 'abrir') { E.todoAbierto=!E.todoAbierto;guardar();p.remove();panelPapas(id); }
    if (a === 'prologo') { E.visto.prologo=false;guardar();p.remove();ir('titulo'); }
    if (a === 'borrar') {
      if(ev.target.dataset.seguro){ desconectarArchivo();const revision=E.guardado;E=nuevoEstado();E.guardado=revision;guardar();p.remove();ir('titulo'); }
      else {ev.target.dataset.seguro='1';ev.target.textContent=et('Toca otra vez para borrar','Tap again to erase');}
    }
  });
  conectarCopias(p,id);
  const estado=$('.offline',p);actualizarAviso(estado);estado.onclick=prepararOffline;
  $('#marco').appendChild(p);
  $('[data-a="cerrar"]',p).focus();
}
