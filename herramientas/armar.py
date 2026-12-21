# Deja el juego listo después de cambiar voces o archivos: duraciones de las frases y lista para jugar sin internet.
# Uso (desde la carpeta del juego): python -I herramientas/armar.py
import json, hashlib, re
from pathlib import Path
rec = json.loads(Path("voces/_recibo.json").read_text(encoding="utf-8"))
dur = {"es": {}, "en": {}}
for clave, v in rec.items():
    idioma, fid = clave.split("/")
    dur[idioma][fid] = v["segundos"]
Path("voces/duraciones.js").write_text("// Hecho por herramientas/armar.py: segundos de cada frase, por idioma.\nconst DUR = " + json.dumps(dur, separators=(",", ":")) + ";\n", encoding="utf-8")
archivos = ["./", "index.html", "estilo.css", "manifest.json"] + sorted(f.as_posix() for f in Path("js").glob("*.js")) + ["voces/duraciones.js", "img/icono-192.png", "img/icono-512.png"]
archivos += sorted(f.as_posix() for f in Path("voces").glob("*/*.mp3"))
huella = hashlib.sha256(b"".join(Path(a).read_bytes() for a in archivos if a != "./")).hexdigest()[:8]
sw = Path("sw.js").read_text(encoding="utf-8")
sw = re.sub(r"const VERSION = 'aventura-[0-9a-f]+';", f"const VERSION = 'aventura-{huella}';", sw)
sw = re.sub(r"const ARCHIVOS = \[.*?\];", lambda m: "const ARCHIVOS = " + json.dumps(archivos, indent=0) + ";", sw, flags=re.S)
Path("sw.js").write_text(sw, encoding="utf-8")
print(f"listo: {len(dur['es'])} frases en español y {len(dur['en'])} en inglés, {len(archivos)} archivos para jugar sin internet, versión {huella}")
