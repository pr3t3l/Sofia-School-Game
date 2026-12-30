'use strict';
// Todo el arte del juego está dibujado con código (SVG). No hay imágenes generadas ni compradas.
// Wildstar sale del dibujo de la autora: cuerpo morado redondo, detalles dorados y tres estrellas en el costado.

const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="gLav" cx="38%" cy="28%" r="85%"><stop offset="0" stop-color="#f1e9ff"/><stop offset=".45" stop-color="#bfa6fb"/><stop offset="1" stop-color="#8a6be6"/></radialGradient>
<linearGradient id="gLav2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a0f8"/><stop offset="1" stop-color="#8f73e6"/></linearGradient>
<linearGradient id="gLavOsc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#977de6"/><stop offset="1" stop-color="#6e54c8"/></linearGradient>
<linearGradient id="gOro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffc93d"/><stop offset="1" stop-color="#ee8f16"/></linearGradient>
<radialGradient id="gPelo" cx="40%" cy="30%" r="85%"><stop offset="0" stop-color="#ffe2b0"/><stop offset=".5" stop-color="#f3ae5c"/><stop offset="1" stop-color="#d4832f"/></radialGradient>
<linearGradient id="gOreja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a86c3d"/><stop offset="1" stop-color="#744422"/></linearGradient>
<radialGradient id="gCrema" cx="45%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffe6bd"/></radialGradient>
<linearGradient id="gTeal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fe7d6"/><stop offset=".5" stop-color="#22b3a2"/><stop offset="1" stop-color="#12857c"/></linearGradient>
<radialGradient id="gTinta" cx="35%" cy="28%" r="85%"><stop offset="0" stop-color="#7d62d6"/><stop offset=".5" stop-color="#3f2b8c"/><stop offset="1" stop-color="#1d1250"/></radialGradient>
<radialGradient id="gCobre" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffd7b0"/><stop offset=".55" stop-color="#d9823f"/><stop offset="1" stop-color="#9c5220"/></radialGradient>
<radialGradient id="gPlata" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#cdd5de"/><stop offset="1" stop-color="#8d98a5"/></radialGradient>
<radialGradient id="gGalleta" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#ffe2a6"/><stop offset=".6" stop-color="#dfa85a"/><stop offset="1" stop-color="#b47a34"/></radialGradient>
<radialGradient id="gPiedra" cx="38%" cy="28%" r="85%"><stop offset="0" stop-color="#f4f6fa"/><stop offset=".6" stop-color="#b9c3d2"/><stop offset="1" stop-color="#8794a8"/></radialGradient>
<linearGradient id="gNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a4f"/><stop offset=".6" stop-color="#3a2f85"/><stop offset="1" stop-color="#7a58b8"/></linearGradient>
<linearGradient id="gDia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd8ff"/><stop offset=".7" stop-color="#d8f4ff"/><stop offset="1" stop-color="#fff6d8"/></linearGradient>
<linearGradient id="gPasto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9e56b"/><stop offset="1" stop-color="#5fbf4a"/></linearGradient>
<linearGradient id="gPasto2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdc6a"/><stop offset="1" stop-color="#3fa84d"/></linearGradient>
<linearGradient id="gAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd8ff"/><stop offset="1" stop-color="#3aa3e6"/></linearGradient>
<linearGradient id="gMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2a86a"/><stop offset="1" stop-color="#a96a34"/></linearGradient>
<filter id="fBrillo" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs></svg>`;

function estrellaPath(cx, cy, R, r) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? (r || R * 0.46) : R;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * q).toFixed(1) + ' ' + (cy + Math.sin(a) * q).toFixed(1) + ' ';
  }
  return d + 'Z';
}

const Arte = {
  // ---------- Wildstar ----------
  wildstar(estrellas = 3, extra = '') {
    const st = (i, cx, cy) => `<path class="ws-st ws-st${i} ${i <= estrellas ? 'viva' : ''}" d="${estrellaPath(cx, cy, 17)}"/>`;
    return `<svg class="pj wildstar ${extra}" viewBox="0 -14 344 314">
    <ellipse cx="170" cy="286" rx="108" ry="11" fill="#000" opacity=".16"/>
    <g class="ws-todo">
      <g class="ws-cola"><path d="M84 168 C40 148 6 190 30 252 C40 228 52 214 70 206 C58 230 66 252 86 260 C82 232 94 200 102 184 Z" fill="url(#gOro)"/>
        <path d="M48 196 C40 212 38 226 40 238" stroke="#fff6c4" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/></g>
      <rect x="112" y="200" width="28" height="72" rx="14" fill="url(#gLavOsc)"/><rect x="110" y="258" width="32" height="20" rx="9" fill="#e79a1c"/>
      <rect x="206" y="200" width="28" height="72" rx="14" fill="url(#gLavOsc)"/><rect x="204" y="258" width="32" height="20" rx="9" fill="#e79a1c"/>
      <ellipse cx="168" cy="172" rx="97" ry="65" fill="url(#gLav)"/>
      <ellipse cx="168" cy="224" rx="70" ry="12" fill="#5c43b8" opacity=".16"/>
      <rect x="88" y="204" width="30" height="74" rx="15" fill="url(#gLav2)"/><rect x="86" y="264" width="34" height="20" rx="9" fill="url(#gOro)"/>
      <rect x="228" y="204" width="30" height="74" rx="15" fill="url(#gLav2)"/><rect x="226" y="264" width="34" height="20" rx="9" fill="url(#gOro)"/>
      <g class="ws-estrellas">${st(1, 108, 168)}${st(2, 148, 190)}${st(3, 188, 166)}</g>
      <g class="ws-cabeza">
        <path d="M222 192 C212 150 226 112 254 94 L296 120 C274 142 264 170 264 204 Z" fill="url(#gLav)"/>
        <path d="M240 90 C212 104 200 142 206 180 C216 162 224 148 234 140 C226 124 234 106 250 98 Z" fill="url(#gOro)"/>
        <path d="M250 58 L243 22 L274 46 Z" fill="#b59bf6"/><path d="M253 52 L250 34 L265 46 Z" fill="#ff9ecb" opacity=".75"/>
        <path d="M279 50 L297 -6 L304 52 Z" fill="url(#gOro)"/>
        <path d="M285 34 L301 28 M289 18 L300 13" stroke="#d97f0c" stroke-width="3.5" stroke-linecap="round" opacity=".65"/>
        <ellipse cx="278" cy="90" rx="51" ry="45" fill="url(#gLav)"/>
        <ellipse cx="308" cy="106" rx="28" ry="22" fill="#f1e9ff"/>
        <ellipse cx="320" cy="101" rx="3" ry="4.5" fill="#7459cf"/>
        <path class="ws-sonrisa" d="M296 118 Q309 129 324 116" stroke="#6347c4" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <path d="M258 46 C276 36 304 44 304 66 C290 54 274 56 260 66 Z" fill="url(#gOro)"/>
        <ellipse cx="293" cy="110" rx="10" ry="6" fill="#ff9ecb" opacity=".55"/>
        <g class="ws-ojo"><ellipse cx="282" cy="86" rx="13" ry="15.5" fill="#fff"/><ellipse cx="285" cy="88" rx="9.5" ry="11.5" fill="#2a1a4a"/>
          <circle cx="288.5" cy="83" r="4.2" fill="#fff"/><circle cx="282" cy="93.5" r="2" fill="#fff" opacity=".85"/>
          <ellipse class="ws-parpado" cx="282" cy="86" rx="14.5" ry="17" fill="#b59bf6"/></g>
        <path class="ws-dormido" d="M270 88 Q282 97 295 88" stroke="#4a3590" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      </g>
    </g></svg>`;
  },

  // ---------- Lupa, la detective ----------
  lupa(extra = '') {
    return `<svg class="pj lupa ${extra}" viewBox="0 0 280 330">
    <ellipse cx="132" cy="316" rx="84" ry="11" fill="#000" opacity=".16"/>
    <g class="lp-todo">
      <g class="lp-cola"><path d="M176 258 C214 250 232 216 220 190 C210 210 198 224 176 232 Z" fill="url(#gPelo)"/></g>
      <ellipse cx="104" cy="306" rx="25" ry="13" fill="url(#gCrema)"/><ellipse cx="158" cy="306" rx="25" ry="13" fill="url(#gCrema)"/>
      <path d="M88 196 C68 240 64 282 72 302 L190 302 C198 282 192 240 174 196 Z" fill="url(#gTeal)"/>
      <path d="M108 198 L131 240 L154 198 Z" fill="#fff6dd"/>
      <path d="M118 204 L131 214 L144 204 L144 226 L131 216 L118 226 Z" fill="url(#gOro)"/>
      <circle cx="131" cy="256" r="6" fill="url(#gOro)"/><circle cx="131" cy="280" r="6" fill="url(#gOro)"/>
      <path d="M94 212 C72 226 62 250 70 266" stroke="#1ea697" stroke-width="24" stroke-linecap="round" fill="none"/><circle cx="71" cy="268" r="14" fill="url(#gCrema)"/>
      <g class="lp-brazo"><path d="M170 212 C198 220 212 206 218 184" stroke="#1ea697" stroke-width="24" stroke-linecap="round" fill="none"/>
        <g class="lp-lente"><path d="M220 180 L238 146" stroke="#8a5a33" stroke-width="11" stroke-linecap="round"/>
          <circle cx="250" cy="120" r="29" fill="#bfeaff" opacity=".6"/><circle cx="250" cy="120" r="29" fill="none" stroke="url(#gOro)" stroke-width="9"/>
          <path d="M234 112 C238 102 246 98 254 98" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".9"/></g>
        <circle cx="219" cy="182" r="14" fill="url(#gCrema)"/></g>
      <g class="lp-cabeza">
        <path class="lp-oreja lp-oi" d="M66 96 C38 100 30 152 48 186 C66 178 82 152 88 116 Z" fill="url(#gOreja)"/>
        <path class="lp-oreja lp-od" d="M196 96 C224 100 232 152 214 186 C196 178 180 152 174 116 Z" fill="url(#gOreja)"/>
        <ellipse cx="131" cy="118" rx="77" ry="71" fill="url(#gPelo)"/>
        <ellipse cx="100" cy="108" rx="27" ry="29" fill="#c07f3a" opacity=".5"/>
        <ellipse cx="131" cy="148" rx="45" ry="33" fill="url(#gCrema)"/>
        <ellipse cx="80" cy="138" rx="11" ry="7" fill="#ff8f7a" opacity=".45"/><ellipse cx="182" cy="138" rx="11" ry="7" fill="#ff8f7a" opacity=".45"/>
        <g class="lp-boca-c"><path d="M131 141 L131 151 M113 153 Q131 169 149 153" stroke="#5a3a2a" stroke-width="3.8" stroke-linecap="round" fill="none"/></g>
        <g class="lp-boca-a"><ellipse cx="131" cy="160" rx="15" ry="12" fill="#7a2638"/><ellipse cx="131" cy="166" rx="9.5" ry="6" fill="#ff8fa8"/></g>
        <ellipse cx="131" cy="131" rx="14.5" ry="10.5" fill="#3b2b2b"/><ellipse cx="127" cy="128" rx="5" ry="3" fill="#fff" opacity=".55"/>
        <g class="lp-ojos"><ellipse cx="101" cy="106" rx="14.5" ry="17.5" fill="#fff"/><ellipse cx="161" cy="106" rx="14.5" ry="17.5" fill="#fff"/>
          <ellipse cx="103" cy="108" rx="9.5" ry="12.5" fill="#3a2416"/><ellipse cx="159" cy="108" rx="9.5" ry="12.5" fill="#3a2416"/>
          <circle cx="106.5" cy="103" r="4" fill="#fff"/><circle cx="162.5" cy="103" r="4" fill="#fff"/>
          <circle cx="100" cy="114" r="1.9" fill="#fff" opacity=".85"/><circle cx="156" cy="114" r="1.9" fill="#fff" opacity=".85"/>
          <ellipse class="lp-parpado" cx="101" cy="106" rx="16" ry="19" fill="#d99548"/><ellipse class="lp-parpado" cx="161" cy="106" rx="16" ry="19" fill="#f0a955"/></g>
        <path d="M60 86 C58 26 204 26 202 86 C170 70 92 70 60 86 Z" fill="url(#gTeal)"/>
        <path d="M60 86 C92 70 170 70 202 86" stroke="url(#gOro)" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="M150 72 C192 62 228 74 236 96 C206 86 176 84 152 88 Z" fill="#12857c"/>
        <circle cx="131" cy="40" r="8" fill="url(#gOro)"/>
      </g>
    </g></svg>`;
  },

  // ---------- Borrón, la manchita traviesa ----------
  borron(extra = '') {
    return `<svg class="pj borron ${extra}" viewBox="0 0 200 210">
    <ellipse cx="100" cy="198" rx="62" ry="9" fill="#000" opacity=".16"/>
    <g class="br-todo">
      <path d="M100 22 C150 18 186 62 180 112 C178 154 150 184 100 182 C52 184 20 152 20 110 C16 60 52 22 100 22 Z" fill="url(#gTinta)"/>
      <circle cx="42" cy="170" r="9" fill="#2a1a66"/><circle cx="162" cy="172" r="7" fill="#2a1a66"/><circle cx="24" cy="150" r="5" fill="#2a1a66"/>
      <ellipse cx="66" cy="60" rx="26" ry="14" fill="#fff" opacity=".16" transform="rotate(-28 66 60)"/>
      <ellipse cx="22" cy="118" rx="12" ry="9" fill="#3f2b8c"/><ellipse cx="180" cy="118" rx="12" ry="9" fill="#3f2b8c"/>
      <g class="br-ojos"><ellipse cx="74" cy="96" rx="21" ry="25" fill="#fff"/><ellipse cx="128" cy="96" rx="21" ry="25" fill="#fff"/>
        <circle cx="79" cy="100" r="11" fill="#1a1030"/><circle cx="123" cy="100" r="11" fill="#1a1030"/>
        <circle cx="83" cy="95" r="4" fill="#fff"/><circle cx="127" cy="95" r="4" fill="#fff"/></g>
      <path d="M78 138 Q101 160 126 136" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M96 148 L104 148 L103 157 L97 157 Z" fill="#fff"/>
    </g></svg>`;
  },

  // ---------- Objetos ----------
  estrella(viva = true, t = 100) {
    return `<svg class="estrella ${viva ? 'viva' : ''}" width="${t}" height="${t}" viewBox="0 0 100 100"><path d="${estrellaPath(50, 53, 44)}" stroke-linejoin="round"/></svg>`;
  },
  galleta() {
    return `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="90" rx="34" ry="6" fill="#000" opacity=".14"/><circle cx="50" cy="48" r="42" fill="url(#gGalleta)"/>
    <circle cx="34" cy="36" r="6" fill="#6b3d1c"/><circle cx="60" cy="30" r="5" fill="#6b3d1c"/><circle cx="68" cy="54" r="6.5" fill="#6b3d1c"/><circle cx="42" cy="62" r="6" fill="#6b3d1c"/><circle cx="52" cy="46" r="4" fill="#6b3d1c"/>
    <ellipse cx="34" cy="26" rx="12" ry="5" fill="#fff" opacity=".3" transform="rotate(-25 34 26)"/></svg>`;
  },
  huella() {
    return `<svg viewBox="0 0 100 100"><g fill="#6a4fc0"><ellipse cx="50" cy="66" rx="24" ry="20"/><ellipse cx="22" cy="40" rx="10" ry="13"/><ellipse cx="41" cy="24" rx="10" ry="13"/><ellipse cx="62" cy="24" rx="10" ry="13"/><ellipse cx="80" cy="40" rx="10" ry="13"/></g>
    <ellipse cx="44" cy="60" rx="8" ry="5" fill="#fff" opacity=".2"/></svg>`;
  },
  hueso() {
    return `<svg viewBox="0 0 100 60"><g fill="#fff3d6" stroke="#b98a4a" stroke-width="4"><circle cx="16" cy="18" r="11"/><circle cx="16" cy="42" r="11"/><circle cx="84" cy="18" r="11"/><circle cx="84" cy="42" r="11"/></g>
    <rect x="16" y="20" width="68" height="20" rx="8" fill="#fff3d6"/><path d="M24 20 H76 M24 40 H76" stroke="#b98a4a" stroke-width="4"/></svg>`;
  },
  // puntos: el nickel deja ver los cinco centavos que guarda, como una ficha de dominó
  moneda(v, puntos) {
    const g = v === 5 ? 'gPlata' : 'gCobre', borde = v === 5 ? '#7f8a97' : '#8a4a1c', tinta = v === 5 ? '#4d5661' : '#6a3510';
    const cara = puntos && v === 5
      ? [[32, 30], [68, 30], [50, 48], [32, 66], [68, 66]].map(([x, y]) => `<circle class="pt" cx="${x}" cy="${y}" r="8" fill="${tinta}"/>`).join('')
      : `<g transform="translate(${v === 5 ? 24 : 26} 22) scale(.36)" fill="none" stroke="${tinta}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="${DIGITOS[v]}"/></g>
    <text x="68" y="66" font-family="Arial, sans-serif" font-weight="700" font-size="30" fill="${tinta}">¢</text>`;
    return `<svg class="moneda m${v}" viewBox="0 0 100 100"><ellipse cx="50" cy="92" rx="34" ry="5" fill="#000" opacity=".14"/>
    <circle cx="50" cy="48" r="44" fill="url(#${g})" stroke="${borde}" stroke-width="4"/><circle cx="50" cy="48" r="35" fill="none" stroke="${borde}" stroke-width="2" opacity=".5"/>
    <circle cx="50" cy="48" r="40" fill="none" stroke="${borde}" stroke-width="3" stroke-dasharray="1.5 4.78" opacity=".65"/>
    <path d="M18 43 A33 33 0 0 1 71 23" stroke="white" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>
    ${cara}</svg>`;
  },
  // Una mano con n dedos levantados (0 a 5). Se levantan en este orden: índice, medio, anular, meñique y pulgar.
  mano(n, espejo) {
    const xs = [40, 60, 80, 99], altos = [66, 76, 68, 54];
    const dedos = xs.map((x, i) => { const h = i < n ? altos[i] : 14; return `<rect class="dedo ${i < n ? 'arriba' : ''}" x="${x - 9.5}" y="${98 - h}" width="19" height="${h + 16}" rx="9.5"/>`; }).join('');
    const pulgar = n >= 5 ? `<rect class="dedo arriba" x="-4" y="88" width="46" height="19" rx="9.5" transform="rotate(-30 20 97)"/>` : `<rect class="dedo" x="20" y="100" width="24" height="17" rx="8.5"/>`;
    return `<svg class="mano" viewBox="-12 14 134 152"><g ${espejo ? 'transform="translate(110 0) scale(-1 1)"' : ''}>${dedos}${pulgar}<path class="palma" d="M28 95 Q67 86 110 94 V124 Q110 159 79 159 H61 Q28 159 28 126Z"/>
    <path d="M39 107 Q61 114 63 141 M52 105 Q78 113 96 103" fill="none" stroke="#af592a" opacity=".38" stroke-width="3" stroke-linecap="round"/>
    <path d="M39 144 Q67 164 100 141" stroke="#fff" stroke-width="4" opacity=".45" fill="none" stroke-linecap="round"/></g></svg>`;
  },
  piedra(contenido) {
    return `<div class="piedra"><svg viewBox="0 0 200 150"><ellipse cx="100" cy="134" rx="84" ry="10" fill="#1d6aa8" opacity=".3"/><path d="M30 104 C16 60 52 20 100 20 C150 20 186 58 172 104 C164 128 38 128 30 104 Z" fill="url(#gPiedra)"/><ellipse cx="72" cy="46" rx="26" ry="10" fill="#fff" opacity=".45" transform="rotate(-16 72 46)"/></svg><div class="dentro">${contenido}</div></div>`;
  },
  sello(n) {
    return `<svg class="sello" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#fff8e1" stroke="url(#gOro)" stroke-width="12"/><circle cx="100" cy="100" r="74" fill="none" stroke="#f0a020" stroke-width="3" stroke-dasharray="6 9"/>
    <g fill="#f0941a"><ellipse cx="100" cy="118" rx="34" ry="28"/><ellipse cx="60" cy="82" rx="14" ry="18"/><ellipse cx="86" cy="58" rx="14" ry="18"/><ellipse cx="116" cy="58" rx="14" ry="18"/><ellipse cx="142" cy="82" rx="14" ry="18"/></g></svg>`;
  },
  nube(c = '#fff') { return `<svg class="nube" viewBox="0 0 240 110"><g fill="${c}"><ellipse cx="70" cy="70" rx="60" ry="34"/><ellipse cx="130" cy="52" rx="58" ry="42"/><ellipse cx="180" cy="74" rx="50" ry="30"/></g></svg>`; },

  // ---------- Iconos de los botones (ella no lee: todo es dibujo) ----------
  ico: {
    casa: `<svg viewBox="0 0 100 100"><path d="M14 52 L50 18 L86 52" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 50 V84 H74 V50" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    oir: `<svg viewBox="0 0 100 100"><path d="M16 40 H34 L56 22 V78 L34 60 H16 Z" fill="#fff"/><path d="M68 36 C78 44 78 56 68 64 M78 24 C96 38 96 62 78 76" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>`,
    saltar: `<svg viewBox="0 0 100 100"><path d="M14 22 L48 50 L14 78 Z M50 22 L84 50 L50 78 Z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></svg>`,
    jugar: `<svg viewBox="0 0 100 100"><path d="M32 18 L84 50 L32 82 Z" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/></svg>`,
    nota: `<svg viewBox="0 0 100 100"><path d="M38 72 V24 L78 16 V64" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="28" cy="74" rx="14" ry="11" fill="#fff"/><ellipse cx="68" cy="66" rx="14" ry="11" fill="#fff"/></svg>`,
    luna: `<svg viewBox="0 0 100 100"><path d="M66 14 C40 18 24 42 30 66 C36 88 62 96 82 82 C54 84 38 52 66 14 Z" fill="#fff"/></svg>`,
    candado: `<svg viewBox="0 0 100 100"><rect x="22" y="46" width="56" height="42" rx="10" fill="#fff"/><path d="M34 46 V34 C34 12 66 12 66 34 V46" fill="none" stroke="#fff" stroke-width="10"/></svg>`,
    tuerca: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="15" fill="none" stroke="#fff" stroke-width="10"/><g stroke="#fff" stroke-width="12" stroke-linecap="round"><path d="M50 12 V22 M50 78 V88 M12 50 H22 M78 50 H88 M23 23 L30 30 M70 70 L77 77 M23 77 L30 70 M70 30 L77 23"/></g></svg>`,
    pata: `<svg viewBox="0 0 100 100"><g fill="currentColor"><ellipse cx="50" cy="64" rx="22" ry="18"/><ellipse cx="24" cy="42" rx="9" ry="12"/><ellipse cx="41" cy="27" rx="9" ry="12"/><ellipse cx="60" cy="27" rx="9" ry="12"/><ellipse cx="77" cy="42" rx="9" ry="12"/></g></svg>`,
    quitar: `<svg viewBox="0 0 100 100"><path d="M24 24 L76 76 M76 24 L24 76" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>`,
    // los tres momentos de un caso: mira (ojo), juntas (dos patas) y tú sola (estrella); y la bombilla, que repite la explicación
    ojo: `<svg viewBox="0 0 100 100"><path d="M8 50 C26 22 74 22 92 50 C74 78 26 78 8 50 Z" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><circle cx="50" cy="50" r="14" fill="#fff"/></svg>`,
    manos: `<svg viewBox="0 0 100 100"><g fill="#fff"><g transform="translate(-6 16) scale(.58)"><ellipse cx="50" cy="64" rx="22" ry="18"/><ellipse cx="24" cy="42" rx="9" ry="12"/><ellipse cx="41" cy="27" rx="9" ry="12"/><ellipse cx="60" cy="27" rx="9" ry="12"/><ellipse cx="77" cy="42" rx="9" ry="12"/></g><g transform="translate(48 16) scale(.58)"><ellipse cx="50" cy="64" rx="22" ry="18"/><ellipse cx="24" cy="42" rx="9" ry="12"/><ellipse cx="41" cy="27" rx="9" ry="12"/><ellipse cx="60" cy="27" rx="9" ry="12"/><ellipse cx="77" cy="42" rx="9" ry="12"/></g></g></svg>`,
    sola: `<svg viewBox="0 0 100 100"><path d="${estrellaPath(50, 53, 42)}" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`,
    bombilla: `<svg viewBox="0 0 100 100"><path d="M50 10 C28 10 15 28 19 46 C22 58 34 62 36 74 H64 C66 62 78 58 81 46 C85 28 72 10 50 10 Z" fill="#fff"/><rect x="37" y="78" width="26" height="8" rx="4" fill="#fff"/><rect x="42" y="89" width="16" height="6" rx="3" fill="#fff"/></svg>`,
  },
};

// ---------- Los números, con la forma en que se escriben en el colegio ----------
// Cada dígito es un trazo en una caja de 100 x 140: sirve para mostrarlo, voltearlo y enseñar cómo se escribe.
const DIGITOS = {
  0: 'M50 16 C24 16 14 44 14 70 C14 98 24 124 50 124 C76 124 86 98 86 70 C86 44 76 16 50 16 Z',
  1: 'M50 16 L50 124',
  2: 'M20 44 C22 24 38 15 54 16 C76 17 86 36 80 56 C73 78 40 100 18 124 L86 124',
  3: 'M22 30 C34 14 62 12 74 28 C86 46 70 64 46 66 C72 68 90 88 78 108 C66 128 32 128 18 110',
  4: 'M34 16 L18 82 L88 82 M68 16 L68 124',
  5: 'M80 16 L30 16 L22 62 C36 52 62 50 76 66 C90 84 82 112 60 122 C44 129 26 124 16 110',
  6: 'M74 20 C48 22 22 52 18 86 C16 110 32 126 52 125 C72 124 84 108 82 92 C80 76 66 66 50 67 C34 68 22 80 18 92',
  7: 'M16 16 L86 16 L44 124',
  8: 'M50 68 C30 62 22 48 26 34 C30 20 42 15 50 16 C60 15 72 22 74 36 C76 50 66 62 50 68 C32 74 18 88 20 104 C22 118 36 125 50 124 C64 125 80 116 80 102 C80 88 68 74 50 68 Z',
  9: 'M80 48 C78 30 64 15 48 16 C30 17 18 30 20 48 C22 64 36 74 52 72 C68 70 80 58 80 44 L80 124',
  // los dos signos, con el mismo trazo que los números
  '+': 'M50 34 L50 106 M14 70 L86 70',
  '=': 'M16 52 L84 52 M16 88 L84 88',
};
// numero(7) dibuja el número; {volteado:true} lo pone en espejo; {traza:true} lo anima como si se escribiera.
function numero(n, o = {}) {
  const ds = String(n).split(''), w = ds.length * 100 + (ds.length - 1) * 4;
  const color = o.color || '#3b2a7a';
  const cuerpo = ds.map((d, i) => `<path class="${o.traza ? 'traza' : ''}" style="${o.traza ? 'animation-delay:' + (i * 1.3) + 's' : ''}" pathLength="100" transform="translate(${i * 104} 0)" d="${DIGITOS[d]}"/>`).join('');
  return `<svg class="num ${o.volteado ? 'volteado' : ''} ${o.clase || ''}" viewBox="0 0 ${w} 140" style="height:${o.alto || 120}px" fill="none" stroke="${color}" stroke-width="${o.grueso || 15}" stroke-linecap="round" stroke-linejoin="round">${cuerpo}</svg>`;
}

// ---------- Fondos ----------
const Fondo = {
  noche(tiendas = true) {
    let est = '';
    for (let i = 0; i < 70; i++) est += `<circle class="titila" style="animation-delay:${(i * 0.37 % 4).toFixed(2)}s" cx="${(i * 197) % 1600}" cy="${(i * 89) % 520}" r="${1.5 + (i % 4) * 0.8}" fill="#fff"/>`;
    return `<svg class="fondo" viewBox="0 0 1600 900" preserveAspectRatio="none"><rect width="1600" height="900" fill="url(#gNoche)"/>${est}
    <circle cx="1340" cy="150" r="74" fill="#fff6c8"/><circle cx="1312" cy="132" r="74" fill="#1b2160" opacity=".0"/><circle cx="1366" cy="128" r="12" fill="#f0e3a0" opacity=".7"/><circle cx="1318" cy="170" r="18" fill="#f0e3a0" opacity=".6"/>
    <path d="M0 640 C220 540 420 600 640 620 C900 640 1100 540 1600 610 L1600 900 L0 900 Z" fill="#2c2470"/>
    <path d="M0 720 C300 650 560 700 820 700 C1100 700 1300 660 1600 700 L1600 900 L0 900 Z" fill="#3b2f8f"/>
    ${tiendas ? `<g><path d="M1180 700 L1270 540 L1360 700 Z" fill="#ff8fb0"/><path d="M1270 540 L1250 700 L1290 700 Z" fill="#c9507a"/><path d="M1255 700 L1270 630 L1285 700 Z" fill="#ffe9a8"/></g>
    <g><path d="M160 716 L240 580 L320 716 Z" fill="#7ee0d2"/><path d="M240 580 L224 716 L256 716 Z" fill="#2f9f93"/><path d="M228 716 L240 656 L252 716 Z" fill="#ffe9a8"/></g>` : ''}
    <path d="M0 800 C400 760 1200 760 1600 800 L1600 900 L0 900 Z" fill="#4a3aa6"/></svg>`;
  },
  dia(tierra = 'pasto') {
    return `<svg class="fondo" viewBox="0 0 1600 900" preserveAspectRatio="none"><rect width="1600" height="900" fill="url(#gDia)"/>
    <circle cx="1420" cy="130" r="70" fill="#fff2a8"/><circle cx="1420" cy="130" r="100" fill="#fff2a8" opacity=".3"/>
    <path d="M0 560 C260 470 460 520 700 540 C980 560 1240 470 1600 540 L1600 900 L0 900 Z" fill="#bfeeb0"/>
    <path d="M0 660 C300 600 620 640 900 640 C1200 640 1380 610 1600 640 L1600 900 L0 900 Z" fill="url(#gPasto)"/></svg>`;
  },
  // decorado sencillo de cada lugar del caso
  lugar(l) {
    const base = {
      panaderia: `<rect width="1600" height="900" fill="#ffe9c9"/><rect y="0" width="1600" height="150" fill="#ffd3a0"/>
        <g opacity=".55">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 200}" y="0" width="100" height="150" fill="#ffb877"/>`).join('')}</g>
        <path d="M0 150 Q100 190 200 150 Q300 190 400 150 Q500 190 600 150 Q700 190 800 150 Q900 190 1000 150 Q1100 190 1200 150 Q1300 190 1400 150 Q1500 190 1600 150 Z" fill="#ffd3a0"/>
        <rect x="270" y="610" width="1330" height="34" rx="12" fill="#a96a34"/><rect x="270" y="170" width="1330" height="450" rx="26" fill="#fff8ea" stroke="#f0cf9a" stroke-width="6"/>`,
      calle: `<rect width="1600" height="900" fill="url(#gDia)"/><rect y="640" width="1600" height="260" fill="#cfd8e6"/><rect y="640" width="1600" height="18" fill="#aab6c8"/>
        ${[0, 1, 2, 3].map(i => `<g transform="translate(${300 + i * 330} 150)"><rect width="270" height="490" rx="18" fill="${['#ffd0dc', '#c9ecff', '#fff0b8', '#d8ccff'][i]}"/><path d="M-16 10 L135 -90 L286 10 Z" fill="${['#f06f92', '#4aa8e0', '#f0b93a', '#8a6be6'][i]}"/><rect x="40" y="70" width="80" height="80" rx="10" fill="#fff" opacity=".8"/><rect x="150" y="70" width="80" height="80" rx="10" fill="#fff" opacity=".8"/></g>`).join('')}`,
      parque: `<rect width="1600" height="900" fill="url(#gDia)"/><path d="M0 520 C400 440 1200 440 1600 520 L1600 900 L0 900 Z" fill="url(#gPasto)"/>
        ${[330, 1480].map(x => `<g transform="translate(${x} 250)"><rect x="-16" y="120" width="32" height="150" rx="10" fill="url(#gMadera)"/><circle cx="0" cy="70" r="100" fill="#58b84f"/><circle cx="-50" cy="110" r="64" fill="#6fcc5c"/><circle cx="56" cy="104" r="60" fill="#4fae4a"/></g>`).join('')}`,
      jardin: `<rect width="1600" height="900" fill="url(#gPasto2)"/><rect x="270" y="110" width="1290" height="540" rx="40" fill="#f6e3b8" stroke="#dcbf86" stroke-width="8"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${300 + i * 150}" cy="80" r="26" fill="${['#ff8fb0', '#ffd166', '#b79cf7'][i % 3]}"/><circle cx="${300 + i * 150}" cy="80" r="10" fill="#fff6c8"/>`).join('')}`,
      rio: `<rect width="1600" height="900" fill="url(#gDia)"/><rect y="250" width="1600" height="420" fill="url(#gAgua)"/>
        <path d="M0 250 Q200 220 400 250 T800 250 T1200 250 T1600 250 V200 H0 Z" fill="#8fdc6a"/><path d="M0 670 Q200 700 400 670 T800 670 T1200 670 T1600 670 V900 H0 Z" fill="url(#gPasto)"/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<path class="ola" style="animation-delay:${i * 0.5}s" d="M${120 + i * 260} ${320 + (i % 3) * 110} q30 -16 60 0 t60 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>`).join('')}`,
      mercado: `<rect width="1600" height="900" fill="#fff4dc"/><rect y="0" width="1600" height="140" fill="#ff8fb0"/>
        <g>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 200} 0 H${i * 200 + 200} V140 Q${i * 200 + 100} 200 ${i * 200} 140 Z" fill="${i % 2 ? '#fff' : '#ff6f98'}"/>`).join('')}</g>
        <rect x="270" y="620" width="1330" height="30" rx="12" fill="#a96a34"/>`,
      torre: `<rect width="1600" height="900" fill="url(#gNoche)"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle class="titila" style="animation-delay:${i * 0.4}s" cx="${(i * 311) % 1600}" cy="${(i * 67) % 300}" r="3" fill="#fff"/>`).join('')}
        <g transform="translate(1330 60)"><rect x="0" y="120" width="190" height="640" rx="12" fill="#5a4bb0"/><path d="M-20 130 L95 0 L210 130 Z" fill="#ff8fb0"/><circle cx="95" cy="250" r="66" fill="#fff8e1" stroke="url(#gOro)" stroke-width="10"/><path d="M95 250 V206 M95 250 L124 266" stroke="#3b2a7a" stroke-width="8" stroke-linecap="round"/></g>
        <path d="M0 720 C400 660 1200 660 1600 720 L1600 900 L0 900 Z" fill="#3b2f8f"/>`,
    }[l] || `<rect width="1600" height="900" fill="url(#gDia)"/>`;
    return `<svg class="fondo" viewBox="0 0 1600 900" preserveAspectRatio="none">${base}</svg>`;
  },
};
