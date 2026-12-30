"""Calcula las duraciones, agrupa las voces individuales y prepara el modo sin conexión.
Ejecutar desde la raíz del juego con python -I herramientas/armar.py.
"""
import hashlib
import json
import re
from pathlib import Path


def compacto(datos):
    return json.dumps(datos, separators=(",", ":"))


recibo = json.loads(Path("voces/_recibo.json").read_text(encoding="utf-8"))
dur = {"es": {}, "en": {}}
for clave, voz in recibo.items():
    idioma, fid = clave.split("/")
    dur[idioma][fid] = voz["segundos"]
texto = "// Hecho por herramientas/armar.py: segundos de cada frase, por idioma.\r\nconst DUR = " + compacto(dur) + ";\r\n"
Path("voces/duraciones.js").write_bytes(texto.encode())

# Se conservan los nombres y los bytes originales. La instalación hace una
# petición por paquete, incluso en Safari cuando el reproductor pide rangos.
base = Path("voces/base")
base.mkdir(exist_ok=True)
originales = {}
bloques = set()


def empaquetar(idioma, lote):
    datos = b"".join(audio for _, audio in lote)
    huella = hashlib.sha256(datos).hexdigest()[:12]
    paquete = base / f"{idioma}-{huella}.mp3"
    paquete.write_bytes(datos)
    bloques.add(paquete.as_posix())
    inicio = 0
    for ruta, audio in lote:
        originales[ruta] = [paquete.name, inicio, len(audio)]
        inicio += len(audio)


for idioma in dur:
    lote = []
    tamano = 0
    for clave in sorted(dur[idioma]):
        ruta = f"voces/{idioma}/{clave}.mp3"
        audio = Path(ruta).read_bytes()
        if lote and tamano + len(audio) > 425000:
            empaquetar(idioma, lote)
            lote, tamano = [], 0
        lote.append((ruta, audio))
        tamano += len(audio)
    if lote:
        empaquetar(idioma, lote)

archivos = ["./", "index.html", "estilo.css", "manifest.json"]
archivos.extend(sorted(f.as_posix() for f in Path("js").glob("*.js")))
archivos.extend(["voces/duraciones.js", "voces/aula.js", "img/icono-192.png", "img/icono-512.png"])
aula = json.loads(Path("voces/aula.js").read_text(encoding="utf-8").split("const AUDIO_AULA = ")[1].strip().rstrip(";"))
partes = {f"voces/aula/{idioma}{valores[0]}.mp3" for idioma, tablas in aula.items() for valores in tablas.values()}
archivos.extend(sorted(partes | bloques))
sw = Path("sw.js").read_text(encoding="utf-8")
cuerpo = sw[sw.index("// Instalación de la aventura."):]
huella = hashlib.sha256(cuerpo.encode() + compacto(originales).encode())
for ruta in archivos[1:]:
    huella.update(ruta.encode() + b"\0")
    huella.update(Path(ruta).read_bytes())
version = huella.hexdigest()[:12]
cabecera = (f"const VERSION = 'aventura-{version}';\n"
            f"const ARCHIVOS = {json.dumps(archivos,indent=0)};\n"
            f"const ORIGINALES = {compacto(originales)};\n")
Path("sw.js").write_bytes((cabecera + cuerpo).encode())
print(f"versión {version}, {len(archivos)-1} descargas, {len(bloques)} paquetes originales y {len(partes)} del aula")
