"""Crea las locuciones nuevas del aula en local, sin servicios de pago.

    node herramientas/libreto.cjs > preparo/frases.json
    python herramientas/locutar.py preparo modelos [--idioma es] [--clave wd_chip]
    python -I herramientas/empacar.py preparo

Ver LEEME.md para los modelos y las dependencias opcionales. Guarda al lado de
cada MP3 una copia del texto para detectar frases pendientes de actualizar.
"""
import argparse
from functools import lru_cache
import json
from pathlib import Path
import subprocess

import numpy as np
import onnxruntime as ort
from piper_tts import PiperVoice, SynthesisConfig
from piper_tts.config import PiperConfig
from piper_tts.phonemize_espeak import EspeakPhonemizer


def modelo(nombre):
    opciones = ort.SessionOptions()
    opciones.intra_op_num_threads = 1
    opciones.inter_op_num_threads = 1
    return ort.InferenceSession(str(modelos / nombre), sess_options=opciones, providers=["CPUExecutionProvider"])


@lru_cache
def kokoro():
    tabla = json.loads((modelos / "tokens.json").read_text(encoding="utf-8"))["vocab"]
    return modelo("kokoro.onnx"), tabla, EspeakPhonemizer()


@lru_cache
def perfil(idioma):
    archivo = "ef_dora.bin" if idioma == "es" else "af_heart.bin"
    return np.fromfile(modelos / archivo, dtype="float32").reshape(-1, 256)


@lru_cache
def narradora():
    datos = json.loads((modelos / "en.onnx.json").read_text(encoding="utf-8"))
    return PiperVoice(config=PiperConfig.from_dict(datos), session=modelo("en.onnx"))


def narrar(texto):
    config = SynthesisConfig(length_scale=1.04, noise_scale=.43, noise_w_scale=.28)
    audio = np.concatenate([trozo.audio_int16_array for trozo in narradora().synthesize(texto, syn_config=config)])
    return mp3(audio, ["-f", "s16le", "-ar", "22050"], ["-af", "apad=pad_dur=0.12"])


LETRAS = [
    "ˈA", "bˈiː", "sˈiː", "dˈiː", "ˈiː", "ˈɛf", "ʤˈiː", "ˈAʧ", "ˈI", "ʤˈA",
    "kˈA", "ˈɛl", "ˈɛm", "ˈɛn", "ˈO", "pˈiː", "kjˈuː", "ˈɑːɹ", "ˈɛs", "tˈiː",
    "jˈuː", "vˈiː", "dˈʌbəljuː", "ˈɛks", "wˈI", "zˈiː",
]
PALABRAS = {
    "dog.": "dˈɔːɡ.", "fog.": "fˈɔːɡ.", "frog.": "fɹˈɔːɡ.", "log.": "lˈɔːɡ.",
    "little.": "lˈɪtəl.", "wind.": "wˈɪnd.",
}


def ingles(texto, fonemas):
    if texto == "Ay." or len(texto) == 2 and texto[1] == "." and "B" <= texto[0] <= "Z":
        return LETRAS[ord(texto[0])-65] + "."
    for a, b in (("aɪ", "I"), ("aʊ", "W"), ("oʊ", "O"), ("eɪ", "A"), ("ɔɪ", "Y"), ("ɜː", "ɜɹ")):
        fonemas = fonemas.replace(a, b)
    return PALABRAS.get(texto, fonemas)


def ajustar(audio):
    pico = np.max(np.abs(audio))
    if pico < .01:
        raise ValueError("Revisar la grabación, volumen demasiado bajo")
    return audio * (.85 / pico) if pico < .85 else audio


def recortar(audio):
    # Las palabras inglesas aisladas suenan más claras con una entrada de voz.
    # Buscar la pausa después de "Listen" y descartar la entrada completa.
    bloques = audio[:len(audio)//120*120].reshape(-1, 120)
    energia = np.sqrt(np.mean(bloques**2, axis=1))
    media = np.convolve(energia, [.2]*5, mode="same")
    a, b = 133, 189
    valle = media[a:b] * (1 + .035 * np.abs(np.arange(a, b) - 168))
    corte = int(np.argmin(valle) + a)
    voz = audio[corte*120:].copy()
    voz[:320] *= np.linspace(0, 1, 320)
    return ajustar(np.pad(voz, (1440, 0)))


def locutar(idioma, clave, texto):
    corto = (clave.startswith(("wd_", "abc_", "line_")) and clave != "wd_mini"
             or clave.startswith("op_") and len(texto) < 17)
    if idioma == "en" and not corto:
        return narrar(texto)
    motor, tabla, conversor = kokoro()
    en = idioma == "en"
    dialecto = "en-us" if en else "es-419"
    fonemas = " ".join("".join(f) for f in conversor.phonemize(dialecto, texto))
    fonemas = fonemas.replace("tʃ", "ʧ").replace("dʒ", "ʤ")
    if en:
        fonemas = "lˈɪsən... " + ingles(texto, fonemas)
    secuencia = [tabla[p] for p in fonemas if p in tabla]
    velocidad = .92 if en else (.97 if clave.startswith("op_") else .98)
    parametros = {
        "input_ids": np.array([[0]+secuencia+[0]], dtype=np.int64),
        "style": perfil(idioma)[50 if en else len(secuencia)][None, :],
        "speed": np.array([velocidad], dtype=np.float32),
    }
    audio = motor.run(None, parametros)[0].reshape(-1)
    puntos = np.flatnonzero(np.abs(audio) > .003)
    if len(puntos) < 100:
        raise ValueError(clave)
    senal = audio[max(0, puntos[0]-2200):min(len(audio), puntos[-1]+3300)]
    senal = ajustar(np.pad(senal, (1150, 2500)))
    if en:
        senal = recortar(senal)
    return mp3(senal.astype("float32"), ["-f", "f32le", "-ar", "24000"], [])


def mp3(audio, formato, filtros):
    if len(audio) < 2000:
        raise ValueError("Fragmento demasiado corto")
    cmd = ["ffmpeg", "-loglevel", "error", "-threads", "1", *formato, "-ac", "1", "-i", "-",
           *filtros, "-codec:a", "libmp3lame", "-b:a", "32k", "-write_xing", "0",
           "-id3v2_version", "0", "-f", "mp3", "-"]
    return subprocess.run(cmd, input=audio.tobytes(), stdout=subprocess.PIPE, check=True).stdout


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("preparo", type=Path)
    p.add_argument("modelos", type=Path)
    p.add_argument("--idioma", choices=["es", "en"])
    p.add_argument("--clave", action="append", help="Generar solo esta clave. Se puede repetir.")
    args = p.parse_args()
    modelos = args.modelos
    frases = json.loads((args.preparo / "frases.json").read_text(encoding="utf-8"))
    if args.clave and not set(args.clave).issubset(frases):
        p.error("Clave desconocida")
    for j, idioma in enumerate(("es", "en")):
        if args.idioma and idioma != args.idioma:
            continue
        carpeta = args.preparo / idioma
        carpeta.mkdir(exist_ok=True)
        for clave, par in frases.items():
            texto = par[j]
            if not texto or args.clave and clave not in args.clave:
                continue
            archivo = carpeta / (clave + ".mp3")
            nota = archivo.with_suffix(".txt")
            if archivo.is_file() and nota.is_file() and nota.read_text(encoding="utf-8") == texto:
                continue
            print(idioma, clave, flush=True)
            sonido = locutar(idioma, clave, texto)
            archivo.write_bytes(sonido)
            nota.write_text(texto, encoding="utf-8")
