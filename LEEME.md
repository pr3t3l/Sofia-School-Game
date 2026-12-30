# Wildstar y las estrellas perdidas

Juego web de práctica para una niña de 6 años: una historia por mundos y casos. Publicado para probar en
https://alfredopretelvargas.com/wildstar/aventura/ (página escondida).

## Antes de crear o cambiar un caso

Lee el estándar. Vive en el cerebro de Pretel Ventures (repo privado `pr3t3l/cerebro`), no en este repositorio:
`productos/robotito/robotito-estandar-de-casos.md`. Dice cómo se enseña, se practica y se mide
cada caso, trae la ficha que hay que llenar y la lista para darlo por terminado. Su tabla "Qué existe hoy y qué falta"
dice qué partes del estándar todavía no están en este código.

## Qué hay aquí

| Archivo | Qué es |
|---|---|
| `index.html`, `estilo.css` | La página y su aspecto. Escenario fijo de 1600 x 900 que se escala. |
| `js/arte.js` | Personajes, objetos, números y fondos, dibujados con código (SVG). No hay imágenes. |
| `js/motor.js` | Escenas, voz, sonidos generados, chispas, idioma y lo que se guarda en el aparato. |
| `js/aprender.js` | Enseñar antes de practicar: los temas y sus maneras de explicar (`TEMAS`, `METODOS`), las destrezas y lo que necesitan antes (`DESTREZAS`), la lección (mira y juntas), la bombilla, las reglas de cómo va cada destreza y la práctica del día. |
| `js/rondas.js` | Las pistas de cada tipo de caso. Cada una sirve en tres modos: `mira` (Lupa la resuelve), `juntas` (ella, guiada) y `sola`. |
| `js/informe.js` | El informe para papás y maestra (español e inglés) y el panel de papás. Sale de reglas fijas, sin IA. |
| `js/juego.js` | Título, prólogo, mapas, la escena de un caso y el final. La lista `CASOS` define el camino (14 casos). |
| `js/lectura.js` | Casos 12 a 14: sonidos iniciales en inglés, CH y SH. Las palabras completas `rd_*` se generaron con la voz inglesa de Windows y se reproducen en ambos idiomas. |
| `voces/guion.json` | Todas las frases, en español y en inglés, y qué voz dice cada una. |
| `voces/es`, `voces/en` | Los mp3. `voces/_recibo.json` dice qué se pagó; `voces/duraciones.js` lo arma `armar.py`. |
| `sw.js`, `manifest.json` | Para instalarlo y jugar sin internet. `armar.py` actualiza la lista de archivos. |
| `herramientas/` | No se publica. Ver abajo. |

## Comandos (desde esta carpeta)

```
python -I herramientas/voces_eleven.py --contar     # cuántas letras de ElevenLabs costaría lo nuevo (no gasta)
python -I herramientas/voces_eleven.py              # genera solo las voces que faltan o cambiaron (gasta)
python -I herramientas/armar.py                     # duraciones y lista de archivos; correr tras cambiar voces o archivos
node herramientas/comprobar.cjs                     # sintaxis y que cada frase tenga su voz en los dos idiomas
python -m http.server 8767 --bind 127.0.0.1         # servirlo para probar en el navegador
```

Prueba de punta a punta: con el juego servido, cargar `herramientas/prueba_completa.js` en la página y correr
`__prueba('es')` y `__prueba('en')`. Juega los 14 casos con sus lecciones y con errores a propósito, prueba la bombilla,
la práctica del día, el paso a "ya la domina" y el informe, y devuelve una lista de ok o FALLA.
`__pruebaViejo()` comprueba que un progreso guardado con la versión anterior se conserva.
`__pruebaSemana()` comprueba que terminar la torre habilita lectura y que el plan aprobado prioriza destrezas enseñadas y vence a los siete días.
`__pruebaToques()` toca como una niña: la galleta en vez de la bandeja, y todo mientras Lupa explica. La prueba grande toca
solo lo que brilla y no ve esos fallos.
`__pruebaSonido()` va a velocidad normal (un minuto): sale con la casita en medio de una lección y esconde la página, y
comprueba que nada siga sonando y que al volver siga donde iba.
`__pruebaTorre()` juega el caso final (la torre, de noche): que los números de la suma se vean y que pagar sola tenga
su escalera de ayudas. Recarga la página entre `__prueba('es')` y `__prueba('en')`: el aviso de descanso sale una vez por visita.
Ojo: el navegador guarda copia de los `.js`; tras un cambio, recargar sin caché antes de probar.

Comprobar voces sin oído humano: `herramientas/oir.py` (necesita el Python 3.12, que tiene faster-whisper) y
`herramientas/comparar_oido.py`. No reemplaza que alguien las oiga.

## Para añadir un caso o un tema

1. Llenar la ficha del estándar (destreza, qué necesita antes, escalones, dos maneras de explicar, errores típicos).
2. En `js/aprender.js`: la destreza en `DESTREZAS`, el tema en `TEMAS` (sus maneras y los ejemplos fijos de mira y de juntas) y, si son nuevas, las maneras en `METODOS`.
3. En `js/rondas.js`: la pista, con `demo` (lo que hace Lupa), `guiar` (lo que hace ella guiada) y `pista` (la ayuda tras un tropiezo), y `apuntar(...)` al final.
4. En `js/juego.js`: el caso en `CASOS`, con un `id` nuevo que no se reutiliza nunca (con él se guarda el progreso), y su lugar en `NODOS`.
5. Las frases, en español y en inglés, en `voces/guion.json`; contar letras, avisar la cifra, generar y correr `armar.py`.
6. Correr `comprobar.cjs` y la prueba de punta a punta en los dos idiomas.

## Reglas que no se discuten

- Cada gasto se dice antes: las voces cuestan letras de ElevenLabs; correr `--contar` y decirle la cifra a Alfredo.
- No se usan imágenes ni video generados de pago. Los personajes son propios y se dibujan con código.
- Todo texto hablado va en español y en inglés.
- El progreso se guarda solo en el aparato. Nada sale a internet.
- Publicar: copiar los archivos del juego (sin `herramientas/`, `guion.json` ni `_recibo.json`) a
  `20-productos/alfredo-ai-factory-guide/public/wildstar/aventura/`, en una rama, con PR. Solo cuando Alfredo lo pida.

## Copias y uso sin conexión

Entra en la misma dirección y navegador de siempre. Espera el aviso «Listo para jugar sin conexión» antes de desconectar la red. La instalación guarda el código y las voces de ambos idiomas. Para actualizar, vuelve a abrir con internet. Si se interrumpe la descarga, se conserva la versión anterior.

El nivel se calcula por el orden del camino, no por el identificador de cada caso. Tras la torre, el mapa de lectura permite continuar aunque falten casos de matemáticas en una partida antigua. La estrella Practicar alterna destrezas según el orden de las respuestas y reserva espacio para repasar aun con un plan semanal activo.

El juego mantiene la clave antigua de localStorage y escribe wildstar-progreso.json en el sistema de archivos privado del navegador cuando está disponible. Ambos se pueden perder al borrar datos del sitio. En el título mantén pulsado el engranaje 1,5 segundos y usa Descargar copia JSON. Restaurar copia pide confirmación y sustituye la partida completa, sin mezclar historiales. No hay sincronización remota.

En un perfil vacío de prueba, __pruebaRotacion() comprueba las partidas con huecos, la alternancia del refuerzo y la cobertura de todas las destrezas.
