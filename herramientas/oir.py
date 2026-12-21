# Escucha cada mp3 de una carpeta con el reconocedor local (faster-whisper) y devuelve lo que entendió.
# Sirve para comprobar que las voces dicen lo que el guion pide, sin oído humano. No sale a internet.
# Uso: python (el 3.12, que es el que tiene faster-whisper) -I herramientas/oir.py voces/es es [id1,id2] > oido.json
import sys, json, os, subprocess
import numpy as np
from faster_whisper import WhisperModel
carpeta, lengua = sys.argv[1], sys.argv[2]
solo = set(sys.argv[3].split(",")) if len(sys.argv) > 3 else None
m = WhisperModel("medium", device="cpu", compute_type="int8")
out = {}
for f in sorted(os.listdir(carpeta)):
    if not f.endswith(".mp3") or (solo and f[:-4] not in solo): continue
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", os.path.join(carpeta, f), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    segs, _ = m.transcribe(np.frombuffer(raw, dtype=np.float32), language=lengua, beam_size=3)
    out[f[:-4]] = " ".join(s.text.strip() for s in segs)
sys.stdout.buffer.write(json.dumps(out, ensure_ascii=False, indent=0).encode("utf-8"))
