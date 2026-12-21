"""Genera las voces del juego con ElevenLabs, en español y en inglés (lee ELEVENLABS_API_KEY del sistema).

Uso (desde la carpeta del juego):
  python -I herramientas/voces_eleven.py                       -> crea lo que falta o cambió en voces/es y voces/en
  python -I herramientas/voces_eleven.py --solo es/num11,en/num3 --semilla 7   -> rehace esas, con otra toma
  python -I herramientas/voces_eleven.py --contar              -> solo dice cuántas letras se pedirían, sin gastar

El guion está en voces/guion.json. Cada frase se paga una sola vez: el recibo guarda su huella y no se vuelve a pedir
si el texto y la voz no cambiaron. La llave nunca se escribe en ningún archivo ni se muestra.
"""
import hashlib
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
VOCES = RAIZ / "voces"
MODELO = "eleven_multilingual_v2"
AJUSTE = {"stability": 0.45, "similarity_boost": 0.8, "style": 0.35}
AJUSTE_CORTA = {"stability": 0.7, "similarity_boost": 0.8, "style": 0.1}   # números y frases de una palabra: más parejas

arg = sys.argv[1:]
solo = set(arg[arg.index("--solo") + 1].split(",")) if "--solo" in arg else None
semilla = int(arg[arg.index("--semilla") + 1]) if "--semilla" in arg else None
contar = "--contar" in arg

guion = json.loads((VOCES / "guion.json").read_text(encoding="utf-8"))
recibo_ruta = VOCES / "_recibo.json"
recibo = json.loads(recibo_ruta.read_text(encoding="utf-8")) if recibo_ruta.exists() else {}

# lista de trabajos: (clave "es/id", voz, texto, contexto antes, ajuste)
trabajos = []
for idioma in ("es", "en"):
    for fid, f in guion["frases"].items():
        ctx = guion["contexto"][f["ctx"]][idioma] if f.get("ctx") else None
        trabajos.append((f"{idioma}/{fid}", f["q"], f[idioma], ctx, AJUSTE_CORTA if f.get("ctx") else AJUSTE))
    for n, palabra in enumerate(guion["numeros"][idioma]):
        trabajos.append((f"{idioma}/num{n}", "lupa", palabra.capitalize() + ".", guion["contexto"]["numero"][idioma], AJUSTE_CORTA))


def pedir(texto, voz_id, antes, ajuste):
    cuerpo = {"text": texto, "model_id": MODELO, "voice_settings": ajuste}
    if antes:
        cuerpo["previous_text"] = antes      # da el idioma y el tono; no se pronuncia
    if semilla is not None:
        cuerpo["seed"] = semilla
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voz_id}?output_format=mp3_44100_128",
        data=json.dumps(cuerpo).encode("utf-8"),
        headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json", "Accept": "audio/mpeg"},
    )
    with urllib.request.urlopen(req, timeout=90) as r:      # tiempo máximo: nada se queda esperando sin límite
        return r.read()


def segundos(ruta):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ruta)], capture_output=True, text=True).stdout.strip()
    return round(float(out), 2) if out else 0.0


if not contar and not os.environ.get("ELEVENLABS_API_KEY"):
    sys.exit("Falta ELEVENLABS_API_KEY en el sistema.")

hechas = saltadas = letras = 0
for clave, quien, texto, antes, ajuste in trabajos:
    if solo and clave not in solo:
        continue
    voz = guion["voces"][quien]
    huella = hashlib.sha256(json.dumps([texto, voz["id"], voz.get("tono", 1), antes, ajuste, MODELO], ensure_ascii=False).encode("utf-8")).hexdigest()[:16]
    destino = VOCES / (clave + ".mp3")
    if not solo and recibo.get(clave, {}).get("huella") == huella and destino.exists():
        saltadas += 1
        continue
    letras += len(texto)
    if contar:
        continue
    destino.parent.mkdir(parents=True, exist_ok=True)
    crudo = destino.with_suffix(".crudo.mp3")
    try:
        crudo.write_bytes(pedir(texto, voz["id"], antes, ajuste))
    except urllib.error.HTTPError as e:
        detalle = e.read().decode("utf-8", "replace")[:300]
        recibo_ruta.write_text(json.dumps(recibo, ensure_ascii=False, indent=1), encoding="utf-8")
        sys.exit(f"ElevenLabs rechazó {clave} (código {e.code}): {detalle}")
    tono = voz.get("tono", 1)
    filtro = (f"asetrate={round(44100 * tono)},aresample=44100,atempo={1 / tono:.4f}," if tono != 1 else "") + "loudnorm=I=-16:TP=-1.5:LRA=11,apad=pad_dur=0.12"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(crudo), "-af", filtro, "-ar", "44100", "-ac", "1", "-b:a", "64k", str(destino)], check=True)
    crudo.unlink()
    recibo[clave] = {"huella": huella, "texto": texto, "voz": voz["nombre"], "letras": len(texto), "segundos": segundos(destino), "semilla": semilla}
    hechas += 1
    if hechas % 20 == 0:
        print("…", hechas, flush=True)
        recibo_ruta.write_text(json.dumps(recibo, ensure_ascii=False, indent=1), encoding="utf-8")

if not contar:
    recibo_ruta.write_text(json.dumps(recibo, ensure_ascii=False, indent=1), encoding="utf-8")
print(json.dumps({"hechas": hechas, "saltadas": saltadas, "letras_pedidas": letras, "solo_conteo": contar}))
