"""Agrupa las voces del aula y de las lecturas en paquetes para jugar sin conexión.

    node herramientas/libreto.cjs > carpeta/frases.json
    python -I herramientas/empacar.py carpeta

Cada carpeta/{es,en}/clave.mp3 contiene una frase en mono a 32 kb/s.
El índice indica el paquete y los bytes exactos de cada frase. Solo se
incluyen los paquetes referenciados desde el índice en la instalación.
"""
import hashlib
import json
import sys
from pathlib import Path


raiz = Path(sys.argv[1])
voces = json.loads((raiz / "frases.json").read_text(encoding="utf-8"))
salida = Path("voces/aula")
salida.mkdir(parents=True, exist_ok=True)
indice = {}


def bloque(idioma, lote):
    datos = b"".join(audio for _, audio in lote)
    codigo = "-" + hashlib.sha256(datos).hexdigest()[:12]
    (salida / f"{idioma}{codigo}.mp3").write_bytes(datos)
    inicio = 0
    for clave, audio in lote:
        indice[idioma][clave] = [codigo, inicio, len(audio)]
        inicio += len(audio)


for j, idioma in enumerate(["es", "en"]):
    indice[idioma] = {}
    lote, tamano = [], 0
    for clave, par in voces.items():
        if not par[j]:
            continue
        fuente = raiz / idioma / (clave + ".mp3")
        nota = fuente.with_suffix(".txt")
        if nota.exists() and nota.read_text(encoding="utf-8") != par[j]:
            raise ValueError(f"Locución pendiente de actualizar: {idioma}/{clave}")
        audio = fuente.read_bytes()
        if not audio:
            raise ValueError(clave)
        if lote and (tamano + len(audio) > 425000 or clave in ("lib_0", "wd_bat", "mis_numeros")):
            bloque(idioma, lote)
            lote, tamano = [], 0
        lote.append((clave, audio))
        tamano += len(audio)
    if lote:
        bloque(idioma, lote)
    print(idioma, len(indice[idioma]), "frases en", len({v[0] for v in indice[idioma].values()}), "paquetes")
libreto = json.dumps(voces, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
sello = hashlib.sha256(libreto).hexdigest()
codigo = f"// Índice generado por herramientas/empacar.py · libreto {sello}\n"
codigo += "const AUDIO_AULA = " + json.dumps(indice, separators=(",", ":")) + ";\n"
Path("voces/aula.js").write_bytes(codigo.encode())
