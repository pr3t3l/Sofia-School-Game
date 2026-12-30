"""Construye una copia del juego que se puede abrir en un ordenador sin conexión.
Uso en la raíz del proyecto: python -I herramientas/portatil.py /ruta/Wildstar.zip
Solo se incluyen los archivos del juego. Las partidas se importan desde el panel familiar.
"""
import base64
import json
from pathlib import Path
import re
import sys
import zipfile


def uri(path, tipo):
    return "data:" + tipo + ";base64," + base64.b64encode(Path(path).read_bytes()).decode("ascii")


def script(m):
    codigo = Path(m[1]).read_text(encoding="utf-8")
    assert "</script" not in codigo.lower()
    return "<script>\n" + codigo + "\n</script>"


sw = Path("sw.js").read_text(encoding="utf-8")
recursos = json.loads(re.search(r"const ARCHIVOS = (\[[^;]+\]);", sw)[1])
originales = json.loads(re.search(r"const ORIGINALES = (\{[^;]+\});", sw)[1])
audios = {a: uri(a, "audio/mpeg") for a in recursos if a.startswith('voces/aula/') and a.endswith('.mp3')}
audios.update({a: uri(a, "audio/mpeg") for a in originales})
pagina = Path("index.html").read_text(encoding="utf-8")
pagina = pagina.replace('<link rel="manifest" href="manifest.json">', "")
for img in ("img/icono-192.png", "img/icono-512.png"):
    pagina = pagina.replace(img, uri(img, "image/png"))
pagina = pagina.replace('<link rel="stylesheet" href="estilo.css">',
                        "<style>" + Path("estilo.css").read_text(encoding="utf-8") + "</style>")
pagina = re.sub(r'<script src="([\w./-]+)"></script>', script, pagina)
pagina = pagina.replace("<body>", "<body>\n<script>globalThis.AUDIOS_LOCALES=" +
                         json.dumps(audios, separators=(",", ":")) + ";</script>")
assert '<script src="' not in pagina
instrucciones = """WILDSTAR   /   ES

Extrae el ZIP y abre Wildstar.html con Chrome o Edge en un ordenador.
Tiene los dos idiomas y las voces incluidas. Puedes jugar sin internet desde la primera vez.

La partida de la web y la de este archivo se guardan por separado. Antes de cambiar de una a otra, mantén pulsado el engranaje 1,5 segundos y elige Descargar copia JSON en la partida que quieres conservar. En el otro juego usa Restaurar copia. Esta acción sustituye el progreso anterior. Para ver las métricas elige Métricas CSV.

Usa siempre el mismo archivo y navegador. Algunos navegadores limitan el guardado al abrir archivos locales. Al terminar descarga una copia JSON y guárdala en una carpeta privada. Los dibujos se borran al salir.

En una tableta, abre https://alfredopretelvargas.com/wildstar/aventura/ con conexión y espera el aviso de que puedes jugar sin conexión. Si ya tenías una versión anterior, vuelve a abrirla con internet para terminar de actualizar.

WILDSTAR   /   EN

Unzip and open Wildstar.html in Chrome or Edge on a computer.
Both languages and the audio are included. No connection is needed to start.

The website and this file have separate saves. To switch, hold the gear for 1.5 seconds and select Download JSON backup in the game you want to keep. In the other game, select Restore backup. This replaces the previous game. Select CSV metrics to view the results.

Use the same file and browser. Some browsers limit storage for local files. Download a JSON backup after playing and store it in a private folder. Drawings clear when you leave.

On a tablet, visit https://alfredopretelvargas.com/wildstar/aventura/ online and wait for the offline-ready message. If you already had an older version, open the page again while connected to finish updating.
"""
with zipfile.ZipFile(sys.argv[1], "w", zipfile.ZIP_DEFLATED, compresslevel=5) as z:
    z.writestr("Wildstar.html", pagina)
    z.writestr("LEEME - READ ME.txt", instrucciones)
print(len(audios), "audios en", sys.argv[1])
