# Wildstar y las estrellas perdidas

[Jugar en la dirección habitual](https://alfredopretelvargas.com/wildstar/aventura/)

## Antes de cambiar el juego

Lee el estándar educativo en el repositorio privado `pr3t3l/cerebro`, archivo `productos/robotito/robotito-estandar-de-casos.md`. Describe qué debe aprender la niña, la ficha de cada actividad y la prueba en familia. La tabla histórica de ese documento refleja la primera versión.

- Mantener el juego sin cuentas, rastreo, vidas, relojes, clasificaciones ni pérdida de premios. El informe describe respuestas observadas. Evitar diagnósticos.
- Usar personajes e ilustraciones propios. No encargar imágenes ni vídeos de pago. Antes de gastar créditos para voces, contar los caracteres y obtener aprobación de Alfredo. Las voces nuevas de esta entrega se prepararon localmente.
- Comprobar texto y locuciones en ambos idiomas. Una palabra de estudio del inglés se pronuncia en inglés en los dos modos.
- Mantener privados los informes, dibujos, fotografías, documentos de clase y partidas. Separar el material de apoyo familiar de la web y del repositorio. Probar con perfiles ficticios. Pedir revisión de un adulto para contenido nuevo.
- Publicar solo a petición de Alfredo, en rama con PR. El destino del juego es `public/wildstar/aventura/` en `pr3t3l/alfredo-ai-factory-guide`. Copiar los recursos de ejecución y `sw.js`. Excluir `herramientas/`, documentación, `guion.json`, `_recibo.json`, modelos, archivos de preparación y copias de usuarios.

## Recorrido y premios

La escena mide 1600 × 900 y se adapta al espacio disponible en horizontal. Los catorce niveles iniciales conservan el orden de `CASOS` y los identificadores históricos. No reutilizar identificadores ni confundirlos con la posición visible. La torre es el nivel 11 y se guarda con el identificador 7. Una primera estrella en una partida antigua también permite continuar al valle. Las partidas antiguas con huecos conservan el acceso ganado.

Desde el nivel 15, cada mapa tiene seis paradas. Cada parada alterna dos destrezas iniciales y dos escolares, y reserva otra pista para el repaso. Las primeras 14 vuelven en siete niveles. Las 46 escolares vuelven en 23 niveles. Esta cobertura se mantiene aunque siempre cueste el mismo tema. El índice de variante depende también de cuántas veces se ha practicado. El siguiente mapa reutiliza la colección sin tope de niveles configurado.

Los niveles 11, 14 y 20 devuelven las estrellas de la historia. Cada primera superación añade una insignia al álbum. La niña puede llevar una de ellas de compañera. Los animales se repiten con variaciones de color. Repetir una etapa no duplica su premio. La pantalla del premio ofrece una lectura y una misión opcionales. Rotan en ciclos de 15 y 40 niveles respectivamente. Todo está disponible desde Practicar.

## Cómo se enseña y se mide

Las pistas se resuelven en tres fases. Lupa muestra el ejemplo, la niña participa con guía y después prueba sola. La bombilla permite revisar un ejemplo. Las explicaciones, las repeticiones de una respuesta fallida y los toques de demostración quedan fuera del recuento de primeros intentos. Una pista de mezcla se anota en su destreza concreta. Las misiones y lecturas compartidas solo registran su realización. El trazo de la pizarra se descarta al salir.

Señales de repaso y estado del informe tienen fines distintos. El repaso puede adelantarse si dos de las tres últimas respuestas requieren ayuda o fallan, o si se acaba de necesitar guía completa. Considera los conocimientos previos y va alternando los temas. El informe requiere ocho observaciones para clasificar el desempeño reciente. Considera las diez últimas, distingue el dominio en dos días diferentes y vuelve a revisar una destreza dominada si falla dos veces entre las últimas cuatro respuestas. El plan familiar de siete días deja turnos para otros temas.

| Archivo | Responsabilidad |
|---|---|
| `index.html`, `estilo.css` | Orden de carga, controles y presentación. |
| `js/arte.js`, `js/paisajes.js` | Personajes, objetos, mapas y medallas SVG. |
| `js/motor.js`, `js/juego.js` | Voz, efectos, escenas y ejecución de las pistas. |
| `js/aprender.js`, `js/rondas.js`, `js/lectura.js` | Lecciones, ayudas, casos clásicos, CH y SH, reglas de repaso. |
| `js/viaje.js`, `js/mapa.js` | Siguiente nivel, rotación, escenas del recorrido y colección. |
| `js/escuela.js` | Fichas de las 46 destrezas, generadores, soluciones, ejemplos, conocimientos previos y errores. |
| `js/familia.js`, `js/biblioteca.js`, `js/cuaderno.js` | Misiones, lecturas, catálogo y pizarra. |
| `js/informe.js`, `js/progreso.js` | Informe bilingüe, plan, guardado, importación y exportación. |
| `sw.js`, `manifest.json` | Instalación web y recursos sin conexión. |

El orden de los scripts importa. `viaje.js` captura las catorce destrezas iniciales después de cargar lectura y antes de registrar las de escuela. Para añadir una ficha, documentar el objetivo, requisitos, ejemplo y ayuda en el catálogo, registrar su generador, sus variantes y su solución, y comprobar la rotación y las pruebas. Mantener estables los nombres de destrezas, claves de misiones y el orden de las lecturas guardadas. Si cambian, migrar también las copias anteriores.

## Guardado y recuperación

Se conserva la clave `aventura-estado-v1` de localStorage. Se escribe una copia `wildstar-progreso.json` en el sistema de archivos privado del navegador cuando está disponible. Al abrir, se toma la más reciente de las copias válidas. Se guarda el avance tras cada respuesta, incluida la lista de destrezas y las rondas ya hechas del nivel en curso. Se limitan los detalles a las últimas 900 respuestas y 60 días de sesión. Los contadores por destreza son acumulativos. Una pestaña abierta en el mismo perfil recoge los cambios de otra.

Mantener pulsado el engranaje de la portada 1,5 segundos. El CSV contiene métricas y el siguiente nivel. El JSON restaura la partida completa con confirmación y sustituye el estado anterior. En navegadores compatibles, un adulto puede elegir un archivo JSON externo. Se actualiza durante esa visita y se desconecta si se detectan cambios en el archivo. Los datos locales se pueden perder al borrar datos del sitio o cambiar de navegador. Llevar el JSON a otro dispositivo de forma privada. El juego no tiene un servicio de sincronización remota.

## Construir y probar

El juego se ejecuta con JavaScript nativo. Para reconstruir los recursos desde la carpeta del juego se necesitan Python 3 y Node.js.

```sh
python -I herramientas/armar.py
node herramientas/comprobar.cjs
python -m http.server 8767 --bind 127.0.0.1
```

Abrir http://127.0.0.1:8767/. Ejecutar `armar.py` después de cambiar código, estilos, recursos o audios. Regenera las duraciones, las agrupaciones de los audios originales y la cabecera del trabajador de servicio. La huella de la versión incluye el contenido del juego. No editar las listas generadas. Esperar el aviso de que la descarga en ambos idiomas está lista antes de desconectar. Si se interrumpe una actualización se conserva la instalación anterior. Volver a abrir con internet para completarla. Si hay un trabajador de servicio de la carpeta superior, debe respetar tanto el ámbito como las cachés de la aventura.

La copia portátil se crea con `python -I herramientas/portatil.py ../Wildstar-offline.zip`. El ZIP reúne el juego y las voces en un HTML autónomo y añade instrucciones. Se descomprime en un ordenador. El almacenamiento de archivos locales depende del navegador y está separado del de la web. Usar la exportación JSON para trasladar una partida.

### Pruebas de navegador

Usar perfiles aislados, con datos desechables. Las pruebas crean y borran partidas. Con Playwright y Chromium disponibles, en otra terminal y con el servidor en funcionamiento, ejecutar lo siguiente. Es posible indicar el ejecutable del navegador mediante la variable `CHROMIUM`.

```sh
node herramientas/prueba_respaldo.cjs http://127.0.0.1:8767/
node herramientas/prueba_audio.cjs http://127.0.0.1:8767/
```

La primera prueba migra una estrella, restaura una partida a mitad de nivel sin red, descarga CSV y JSON, comprueba copias inválidas, simula la elección de un archivo con un archivo privado real y abre dos pestañas. La segunda desconecta la red, decodifica cada clip, reproduce muestras en los dos idiomas y verifica respuestas parciales de audio.

En una página de prueba nueva, cargar uno de estos archivos como script después del juego. Usar una página nueva por prueba e idioma.

- `herramientas/prueba_completa.js` permite ejecutar `await __prueba('es')` o `await __prueba('en')` para recorrer las 14 etapas iniciales. Buscar FALLA en el resultado. También incluye `__pruebaViejo()`, `__pruebaSemana()`, `__pruebaRotacion()`, `__pruebaTorre()`, `__pruebaToques()` y `__pruebaSonido()`.
- `herramientas/prueba_viaje.js` incluye `__catalogo()` para variantes y cobertura, `__refuerzo()` para la selección y retirada de ayudas, `await __ruta('es')` para los niveles 15 a 38 y `await __practicar('es')` para todas las actividades directas y las misiones. Repetir las dos últimas con `'en'`.

### Actualizar las voces

Los archivos de audio del juego ya están preparados. Para cambiar el aula, la narración o las lecturas, usar una carpeta de trabajo aparte. El libreto se obtiene del catálogo bilingüe. Una opción es grabar los archivos `es/clave.mp3` y `en/clave.mp3` en mono, a 32 kb/s constantes, sin etiquetas ni cabeceras Xing, y guardar junto a cada uno el texto exacto en `clave.txt`. Dejar las claves sin texto para ese idioma sin grabar.

También se incluye `locutar.py`, una alternativa local para generar las voces nuevas. Requiere FFmpeg con libmp3lame, NumPy, ONNX Runtime y piper-tts 1.9.3. No descarga nada. Preparar estos archivos en una carpeta de modelos separada y comprobar sus licencias si se van a distribuir.

- [Kokoro v1.0 ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) con `onnx/model.onnx` como `kokoro.onnx`, perfiles `ef_dora.bin` y `af_heart.bin`, y `kokoro_onnx/config.json` de kokoro-onnx 0.7.0 como `tokens.json`.
- [Piper en_US-ljspeech-high](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/high) con el modelo y la configuración como `en.onnx` y `en.onnx.json`.

```sh
mkdir -p ../preparo
node herramientas/libreto.cjs > ../preparo/frases.json
python herramientas/locutar.py ../preparo ../modelos
python -I herramientas/empacar.py ../preparo
python -I herramientas/armar.py
node herramientas/comprobar.cjs
```

La síntesis se puede limitar con `--idioma` y `--clave`. Escuchar los resultados, sobre todo las palabras aisladas, los nombres y las letras, y comprobarlos con reconocimiento de voz antes de publicar. Las locuciones originales siguen en `voces/es` y `voces/en`, con los tiempos en `_recibo.json`. Los índices agrupan los clips por idioma. Cada MP3 de `voces/aula` y `voces/base` lleva una huella de su contenido. Solo conservar en la entrega los paquetes referidos desde el inventario de `sw.js`.
