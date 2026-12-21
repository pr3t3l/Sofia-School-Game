// Comprueba la sintaxis y que cada frase que el juego usa exista en el guion y como archivo de voz, en español y en inglés.
const fs = require('fs');
const JS = fs.readdirSync('js').filter(f => f.endsWith('.js')).map(f => 'js/' + f);
for (const f of [...JS, 'sw.js']) { try { new Function(fs.readFileSync(f, 'utf8')); console.log('sintaxis ok', f); } catch (e) { console.log('ERROR', f, e.message); process.exitCode = 1; } }
const pagina = fs.readFileSync('index.html', 'utf8');
for (const f of JS) if (!pagina.includes(`src="${f}"`)) { console.log('ERROR: index.html no carga', f); process.exitCode = 1; }
const G = JSON.parse(fs.readFileSync('voces/guion.json', 'utf8'));
const src = JS.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const usados = new Set([...src.matchAll(/'((?:pr\d|m_|el\d|casi|c\d+_|cual|cuant[ao]s|recuento|donde_|es_|centavos|idioma|f_|l_|total|toca_|cam_|dia_)[a-z0-9_]*)'/g)].map(m => m[1]));
// las frases de sumas se arman con los números: "dos y uno son tres", "¿cuánto es dos más uno?", "dos más uno es igual a tres"
const pares = []; for (let a = 1; a <= 4; a++) for (let b = 1; a + b <= 5; b++) pares.push([a, b]); for (let n = 1; n <= 5; n++) pares.push([5, n]);
for (const [a, b] of pares) for (const p of ['ys', 'q', 'mi']) usados.add(`${p}_${a}_${b}`);
const sinGuion = [...usados].filter(u => !G.frases[u]), sinUso = Object.keys(G.frases).filter(k => !usados.has(k));
console.log('frases usadas:', usados.size, '| faltan en el guion:', sinGuion.join(',') || 'ninguna', '| sin usar:', sinUso.join(',') || 'ninguna');
for (const idioma of ['es', 'en']) {
  const ids = [...Object.keys(G.frases), ...G.numeros[idioma].map((_, n) => 'num' + n)];
  const faltan = ids.filter(k => !fs.existsSync(`voces/${idioma}/${k}.mp3`));
  const vacias = Object.entries(G.frases).filter(([, f]) => !f[idioma] || !f[idioma].trim()).map(([k]) => k);
  console.log(`${idioma}: ${ids.length - faltan.length} de ${ids.length} voces con archivo` + (faltan.length ? ' | faltan: ' + faltan.slice(0, 8).join(',') + (faltan.length > 8 ? '…' : '') : '') + (vacias.length ? ' | sin texto: ' + vacias.join(',') : ''));
  if (sinGuion.length || vacias.length) process.exitCode = 1;
}
