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
  if (faltan.length || sinGuion.length || vacias.length) process.exitCode = 1;
}

// Comprueba los fragmentos de voz, las locuciones de inglés y el inventario offline.
const vm = require('node:vm'), assert = require('node:assert/strict');
const leerJS=(archivo,nombre)=>vm.runInNewContext(fs.readFileSync(archivo,'utf8')+'\n;'+nombre);
const frases=require('./libreto.cjs');
const huella=bytes=>require('node:crypto').createHash('sha256').update(bytes).digest('hex');
assert.ok(fs.readFileSync('voces/aula.js','utf8').includes('libreto '+huella(JSON.stringify(frases))), 'Se modificó el libreto. Revisar las grabaciones y volver a empacar.');

const indice=leerJS('voces/aula.js','AUDIO_AULA'),duraciones=leerJS('voces/duraciones.js','DUR');
const archivos=JSON.parse(fs.readFileSync('sw.js','utf8').match(/const ARCHIVOS = (\[[^;]+\]);/)[1]);
const originales=JSON.parse(fs.readFileSync('sw.js','utf8').match(/const ORIGINALES = (\{[^;]+\});/)[1]);
const offline=new Set(archivos);
assert.equal(archivos.length,offline.size,'Ruta repetida en sw.js');
for (const a of archivos)assert.ok(fs.statSync(a).size>0||a==='./',a);
for (const a of [...JS,'voces/aula.js','voces/duraciones.js','index.html','manifest.json','estilo.css'])assert.ok(offline.has(a),a);
for (const archivo of archivos.filter(f=>f.endsWith('.mp3'))) {
  const hash=huella(fs.readFileSync(archivo)).slice(0,12);
  assert.ok(archivo.endsWith('-'+hash+'.mp3'),archivo+' · la huella del paquete no coincide');
}
for (const idioma of Object.keys(duraciones)){
  const j=idioma==='es'?0:1;
  const llaves=Object.keys(frases).filter(k=>frases[k][j]);
  assert.deepEqual(Object.keys(indice[idioma]).sort(),llaves.sort(),idioma+' · revisar el libreto');
  const partes=new Map();
  for(const [clave,[parte,inicio,tamano]] of Object.entries(indice[idioma])){
    const archivo=`voces/aula/${idioma}${parte}.mp3`;
    assert.ok(offline.has(archivo),archivo);
    if(!partes.has(archivo))partes.set(archivo,{bytes:fs.readFileSync(archivo),fin:0});
    const p=partes.get(archivo);
    assert.equal(p.fin,inicio,clave+' · posición incorrecta');
    assert.ok(tamano>=800 && inicio+tamano<=p.bytes.length && p.bytes[inicio]===255 && (p.bytes[inicio+1]&224)===224,clave+' · fragmento inválido');
    p.fin+=tamano;
  }
  for(const [archivo,p] of partes)assert.equal(p.fin,p.bytes.length,archivo);
  const bloques=new Map();
  for(const k of Object.keys(duraciones[idioma])){
    const ruta=`voces/${idioma}/${k}.mp3`;
    const [nombre,inicio,tamano]=originales[ruta],paquete='voces/base/'+nombre;
    assert.ok(offline.has(paquete),paquete);
    if(!bloques.has(paquete))bloques.set(paquete,fs.readFileSync(paquete));
    assert.ok(bloques.get(paquete).subarray(inicio,inicio+tamano).equals(fs.readFileSync(ruta)),ruta);
  }
  console.log(idioma, Object.keys(duraciones[idioma]).length,'voces individuales y',llaves.length,'frases en',partes.size,'paquetes');
}
