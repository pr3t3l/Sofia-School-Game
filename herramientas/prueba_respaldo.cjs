'use strict';
// Ejecutar con Playwright en una carpeta servida desde localhost. El perfil temporal
// se destruye al terminar, sin tocar los datos guardados en el navegador de la familia.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
  const url=process.argv[2] || 'http://localhost:8080/';
  const browser=await chromium.launch(process.env.CHROMIUM ? {executablePath:process.env.CHROMIUM}: {});
  try {
    const contexto=await browser.newContext({viewport:{width:1024,height:640},reducedMotion:'reduce',acceptDownloads:true});
    const p=await contexto.newPage();
    const errores=[];
    p.on('pageerror',e=>errores.push(e.message));
    p.on('dialog',d=>d.accept());
    const lista=async()=>{await p.waitForSelector('.jugar');await p.evaluate(()=>pendiente);};
    const reabrir=async()=>{await p.reload();await lista();};
    const estado=()=>p.evaluate(()=>[siguiente(E),E.viaje.paso?.hechos.length||0,E.registro.length,cantidadPremios(),E.estrellas]);
    const menu=async()=>{
      const b=await p.locator('.tenue').boundingBox();
      await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
      await p.waitForSelector('[data-a="csv"]',{timeout:5000});await p.mouse.up();
    };
    const obtener=async nombre=>{
      const listo=p.waitForEvent('download');
      await p.click(`[data-a="${nombre}"]`);
      const descarga=await listo;
      return fs.readFile(await descarga.path());
    };
    await p.goto(url);await lista();
    await p.waitForFunction(()=>estadoOffline==='listo'&&navigator.serviceWorker.controller!==null,null,{timeout:240000});
    console.log('Offline',await p.evaluate(()=>$('.offline').textContent));
    await p.evaluate(()=>{
      const anterior=nuevoEstado(); delete anterior.viaje; anterior.estrellas=1;
      localStorage.setItem(CLAVE,JSON.stringify(anterior));
    });
    await reabrir();assert.deepEqual(await estado(),[12,0,0,1,1]);
    assert.match(await p.innerText('.jugar'),/12/);
    await p.evaluate(async()=>{
      const anterior=nuevoEstado(); delete anterior.viaje; anterior.estrellas=1; anterior.visto.prologo=true;
      for (const c of CASOS)if(![10,11].includes(c.id))anterior.casos[c.id]={hecho:true,veces:1};
      anterior.guardado=E.guardado+100;
      localStorage.setItem(CLAVE,JSON.stringify(anterior));
    });
    await p.context().setOffline(true);
    await reabrir();
    assert.deepEqual(await estado(),[15,0,0,12,2]);
    const iniciar=async()=>{
      await p.evaluate(()=>{J.rapido=true;});
      await p.click('.jugar');await p.click('.meta-mapa');
    };
    await iniciar();
    await p.evaluate(async()=>{
      const tope=Date.now()+20000;
      while(E.registro.length<2){
        if(Date.now()>tope)throw Error('No se pudo avanzar');
        await espera(10);
        const c=J.c;
        if(!c||c.modo==='mira'||c.enPizarra)continue;
        const luz=$('#escena .luz');
        if(luz)luz.dispatchEvent(new MouseEvent('click',{bubbles:true}));
        else if(c.libre?.())$('.op[data-ok="1"]:not(.bien)')?.click();
      }
      await pendiente;
    });
    assert.deepEqual(await estado(),[15,2,2,12,2]);
    const plan=await p.evaluate(()=>E.viaje.paso.planes);
    await reabrir();
    assert.match(await p.innerText('.jugar'),/2\/5/);
    await iniciar();
    await p.waitForFunction(()=>J.c?.indice===2&&J.c?.caso.planes[2].destreza===E.viaje.paso.planes[2].destreza);
    assert.equal(await p.locator('.pips i.bien,.pips i.ayuda').count(),2);
    assert.deepEqual(await p.evaluate(()=>E.viaje.paso.planes),plan);
    assert.deepEqual(await estado(),[15,2,2,12,2]);
    await p.evaluate(async()=>{await pendiente;localStorage.removeItem(CLAVE);});
    await reabrir();
    assert.deepEqual(await estado(),[15,2,2,12,2]);
    // Simular una selección del adulto en una carpeta privada de este perfil.
    await p.evaluate(async()=>{
      const dir=await navigator.storage.getDirectory();
      const handle=await dir.getFileHandle('prueba-externa.json',{create:true});
      window.showSaveFilePicker=async()=>handle;
      window.__archivoPrueba=handle;
    });
    await menu();
    await p.click('[data-a="archivo"]');
    await p.waitForFunction(()=>resultadoExterno==='listo');
    const externa=()=>p.evaluate(async()=>JSON.parse(await (await window.__archivoPrueba.getFile()).text()));
    assert.equal((await externa()).nivel,15);
    await p.evaluate(async()=>{E.viaje.lecturas.lib_0=2;guardar();await pendiente;});
    assert.equal((await externa()).viaje.lecturas.lib_0,2);
    await p.evaluate(async()=>{await escribir('Otra versión',window.__archivoPrueba);guardar();await pendiente;});
    assert.equal(await p.evaluate(()=>resultadoExterno),'error');
    assert.equal(await p.evaluate(async()=>await (await window.__archivoPrueba.getFile()).text()),'Otra versión');
    const json=await obtener('descargar'),csv=await obtener('csv');
    assert.equal(JSON.parse(json).nivel,15);
    assert.equal(JSON.parse(json).registro.length,2);
    assert.equal(csv.toString().trim().split(/\r?\n/).length,116);
    assert.match(csv.toString(),/Siguiente nivel/);
    assert.match(csv.toString(),/La rima del ratón/);
    await p.click('[data-a="idioma"]');
    assert.match((await obtener('csv')).toString(),/Next level/);
    await p.locator('.archivo').setInputFiles({name:'error.json',mimeType:'application/json',buffer:Buffer.from('{"v":1}')});
    await p.waitForFunction(()=>$('.estado-copia')?.textContent.includes('Invalid'));
    assert.deepEqual(await estado(),[15,2,2,12,2]);
    await p.click('[data-a="borrar"]');await p.click('[data-a="borrar"]');await lista();
    assert.deepEqual(await estado(),[1,0,0,0,0]);
    await menu();
    await p.locator('.archivo').setInputFiles({name:'prueba.json',mimeType:'application/json',buffer:json});
    await p.waitForFunction(()=>siguiente(E)===15);
    await p.evaluate(()=>pendiente);
    await reabrir();
    assert.deepEqual(await estado(),[15,2,2,12,2]);
    const invalidas=await p.evaluate(()=>{
      const resultados=[];
      for(const cambio of [s=>s.viaje.paso.hechos.push('no'),s=>s.viaje.paso.planes[0].destreza='no existe',s=>s.viaje.extra=-1,s=>s.estrellas=-1,s=>s.visto.prologo='<tag>',s=>s.viaje.familia=null]){
        const s=structuredClone(E);cambio(s);
        try{leerCopia(JSON.stringify(s));resultados.push('aceptada');}catch{}
      }
      return resultados;
    });
    assert.deepEqual(invalidas,[]);
    // Dos pestañas usan la misma partida incluso sin red. Abrir la segunda no
    // interrumpe el mapa y la primera recoge los cambios antes de volver a jugar.
    await p.click('.jugar');
    await p.waitForSelector('.meta-mapa');
    const otra=await p.context().newPage();
    otra.on('pageerror',e=>errores.push(e.message));
    await otra.goto(url);
    await otra.waitForSelector('.jugar');
    await otra.evaluate(()=>pendiente);
    assert.equal(await p.evaluate(()=>J.escena),'mapa');
    await otra.evaluate(async()=>{E.viaje.lecturas.lib_2=3;guardar();await pendiente;});
    await p.waitForFunction(()=>E.viaje.lecturas.lib_2===3 && J.escena==='titulo');
    await p.evaluate(async()=>{E.viaje.familia.numeros=5;guardar();await pendiente;});
    await otra.waitForFunction(()=>E.viaje.familia.numeros===5);
    await otra.close();
    await reabrir();
    assert.deepEqual(await p.evaluate(()=>[E.viaje.lecturas.lib_2,E.viaje.familia.numeros]),[3,5]);
    assert.deepEqual(await estado(),[15,2,2,12,2]);
    assert.deepEqual(errores,[]);
    console.log('Partida recuperada',await estado(),'CSV, JSON y dos pestañas correctos');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
