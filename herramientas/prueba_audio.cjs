'use strict';
// Prueba la web servida desde la raíz del juego con un perfil de Chromium independiente.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']});
 try {
 const p=await browser.newPage({viewport:{width:1024,height:690},reducedMotion:'reduce'});
 const issues=[];
 p.on('pageerror',e=>issues.push(e.message));
 p.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url())});
 const url=(process.argv[2]||'http://127.0.0.1:8767/').replace(/\/?$/,'/');
 const started=Date.now();
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 await p.waitForSelector('.jugar',{timeout:24000});
 console.log(p.url(),await p.title(),await p.evaluate('[CASOS.length,Object.keys(DESTREZAS).length,Object.keys(FAMILIA).length,LECTURAS.length]'));
 await p.waitForFunction(()=>estadoOffline==='listo'&&navigator.serviceWorker.controller,null,{timeout:280000});
 console.log(await p.evaluate('caches.keys()'),(Date.now()-started)/1000);
 await p.context().setOffline(true);
 await p.goto(url+'index.html?prueba=1');await p.waitForSelector('.jugar');
 await p.waitForFunction(()=>estadoOffline==='listo',null,{timeout:10000});
 console.log(await p.evaluate(async()=>{
 const ac=new AudioContext();
 const est={es:0,en:0},errores=[];
 let corto=100,largo=0;
 for(const id of ['es','en']){
  const clips={};
  for(const [nombre,[parte,inicio,largo]] of Object.entries(AUDIO_AULA[id])){
    const url=`voces/aula/${id}${parte}.mp3`;
    (clips[url]||=[]).push([nombre,inicio,largo]);
  }
  for(const clave of Object.keys(DUR[id]))clips[`voces/${id}/${clave}.mp3`]=[[clave,0]];
  for(const [url,lista] of Object.entries(clips)) {
   const x=await fetch(url); if(!x.ok){errores.push(url);continue;}
   const datos=await x.arrayBuffer();
   for(const [nombre,inicio,tamano] of lista) {
    try{
     const clip=await ac.decodeAudioData(datos.slice(inicio,tamano==null?undefined:inicio+tamano));
     const d=clip.duration;
     if(!d||d<.12||!clip.getChannelData(0).some(v=>Math.abs(v)>.008))errores.push(nombre+' vacío '+d);
     corto=Math.min(corto,d);largo=Math.max(largo,d);est[id]++;
    }catch(e){errores.push(id+' '+nombre+' '+String(e))}
   }
  }
 }
 await ac.close();
 if(errores.length)throw Error('Voces '+errores.join(','));
 return [est,corto,largo,estadoOffline];
 }));
 const muestras=await p.evaluate(async()=>{
   abrirVoz();
   const funcion=async(id,clave)=>{
     E.idioma=id;
     await decir(clave);
     if(!Voz.a.ended||Voz.a.error||!Voz.a.duration)throw Error(clave+' '+Voz.a.error?.message);
     return [id,clave,Voz.a.duration];
   };
   const resultados=[];
   for(const par of [['es','au_presupuesto'],['es','wd_chip'],['en','au_ordenar'],['en','rd_bat'],['es','num5'],['en','lib_10']])resultados.push(await funcion(...par));
   return resultados;
 });
 console.log('Play',muestras);
 const stats=await p.evaluate(async()=>{
  const tests=[];
  for(const ruta of ['voces/en/rd_bat.mp3',`voces/aula/es${AUDIO_AULA.es.av_premio[0]}.mp3`]) {
   const res=await fetch(ruta,{headers:{Range:'bytes=4-9'}});
   tests.push([res.status,(await res.arrayBuffer()).byteLength]);
  }
  return tests;
 });
 assert.deepEqual(stats,[[206,6],[206,6]]);
 console.log('Rangos offline',stats,issues);
 assert.deepEqual(issues,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
