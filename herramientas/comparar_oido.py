# Compara lo que entendió el reconocedor de voz con el guion, frase por frase, en un idioma.
# Uso: python -I comparar_oido.py <oido.json> <voces/guion.json> <es|en>
# oido.json lo produce un reconocedor local (faster-whisper) con {"id": "lo que entendió"}.
import json, sys, re, unicodedata
from pathlib import Path

crudo = Path(sys.argv[1]).read_bytes()
try:
    oido = json.loads(crudo.decode("utf-8"))
except UnicodeDecodeError:
    oido = json.loads(crudo.decode("cp1252"))      # la consola de Windows escribe así
guion = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8")); idioma = sys.argv[3]
esperado = {k: f[idioma] for k, f in guion["frases"].items()}
esperado.update({f"num{n}": w for n, w in enumerate(guion["numeros"][idioma])})
NUM = {str(n): w for n, w in enumerate(guion["numeros"][idioma])}

def norm(s):
    s = unicodedata.normalize("NFD", s.lower()); s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = re.sub(r"[^a-z0-9ñ ]", " ", s.replace("'", ""))
    return " ".join(unicodedata.normalize("NFD", NUM.get(w, w)).encode("ascii", "ignore").decode() for w in s.split())

bien, mal = 0, []
for k, texto in esperado.items():
    if k not in oido: continue
    if norm(texto) == norm(oido[k]): bien += 1
    else: mal.append((k, texto, oido[k]))
print(f"{idioma}: iguales palabra por palabra {bien} de {bien + len(mal)}")
for k, a, b in mal: print(f"  {k}: «{a}» → oyó «{b}»")
print(json.dumps({"dudosas": [k for k, _, _ in mal]}))
