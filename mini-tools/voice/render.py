import concurrent.futures
import hashlib
import json
import subprocess
import time
from pathlib import Path

import numpy as np
import onnxruntime as ort
from kokoro_onnx.tokenizer import Tokenizer
from misaki import ja

root = Path(__file__).resolve().parents[2] / "mini"


def js(name):
    return json.loads((root / name).read_text().split("=", 1)[1])


lines = js("i18n-lines.js")
base = js("clips.js")
tok = Tokenizer()
j = ja.JAG2P()
vocab = json.load(open("tokenizer.json"))["model"]["vocab"]
opts = ort.SessionOptions()
opts.intra_op_num_threads = 2
opts.inter_op_num_threads = 1
opts.add_session_config_entry("session.intra_op.allow_spinning", "0")
s = ort.InferenceSession(
    "model_quantized.onnx", sess_options=opts, providers=["CPUExecutionProvider"]
)
packs = {"en": ["af_heart", "am_michael"], "ja": ["jf_alpha", "jm_kumo"]}
files = {}
jobs = {}
for lang, voices in packs.items():
    for key, line in lines[lang].items():
        phones = (
            tok.phonemize(line, "en-us")
            if lang == "en"
            else j(line.replace("！", "。").replace("!", "。"))[0]
        )
        ids = [vocab[p] for p in phones if p in vocab]
        assert 1 < len(ids) < 508, (key, line, phones)
        for v in voices:
            filename = Path("raw") / (
                v + "-" + hashlib.sha1(phones.encode()).hexdigest() + ".npy"
            )
            files[v, key] = filename
            if not filename.exists():
                jobs[filename] = (v, ids)
Path("raw").mkdir(exist_ok=True)
styles = {
    v: np.fromfile(v + ".bin", dtype="float32").reshape(-1, 256)
    for vs in packs.values()
    for v in vs
}


def synth(item):
    path, (v, ids) = item
    speed = 1.08 if len(ids) > 45 else 1.01
    wav = s.run(
        None,
        dict(
            input_ids=np.array([[0] + ids + [0]], dtype="int64"),
            style=styles[v][len(ids) : len(ids) + 1],
            speed=np.array([speed], "float32"),
        ),
    )[0].flatten()
    assert np.isfinite(wav).all() and np.max(np.abs(wav)) > 0.01
    np.save(path, wav)


start = time.time()
print("Generating", len(jobs), flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    for i, _ in enumerate(pool.map(synth, jobs.items())):
        if i % 40 == 0:
            print(i, round(time.time() - start, 2), flush=True)


def finish_count(x, voice, key):
    # Fade out before the trailing vowel that Kokoro adds to some isolated counts.
    if voice not in ("jf_alpha", "jm_kumo") or not key.startswith(("down", "n_")):
        return x
    n = int(key.removeprefix("down").removeprefix("n_"))
    tails = {
        "jf_alpha": [
            213,
            194,
            0,
            140,
            95,
            85,
            65,
            100,
            90,
            100,
            145,
            162,
            85,
            85,
            50,
            0,
        ],
        "jm_kumo": [
            180,
            165,
            85,
            105,
            95,
            100,
            100,
            110,
            80,
            90,
            130,
            100,
            75,
            80,
            50,
            0,
        ],
    }
    ms = tails[voice][n - 1]
    if ms:
        end = np.flatnonzero(abs(x) > 0.008)[-1] - 24 * ms
        assert end > 4800
        x = x[:end].copy()
        x[-1320:] *= np.linspace(1, 0, 1320)
    return x


def process(wav, key):
    active = np.flatnonzero(abs(wav) > max(0.001, np.max(abs(wav)) * 0.009))
    assert active.size, key
    x = wav[max(0, active[0] - 720) : active[-1] + 1440]
    limit = (
        0.81
        if key.startswith(("down", "n_"))
        else 1.26
        if key in ("start", "go", "turn", "side", "nextSide")
        else 10.2
        if key.startswith("next")
        else 4.8
    )
    sec = len(x) / 24000
    if sec > limit:
        tempo = sec / limit * 1.035
        if tempo > 1.36:
            print("tempo", key, round(tempo, 2))
        x = np.frombuffer(
            subprocess.check_output(
                [
                    "ffmpeg",
                    "-hide_banner",
                    "-loglevel",
                    "error",
                    "-f",
                    "f32le",
                    "-ar",
                    "24000",
                    "-ac",
                    "1",
                    "-i",
                    "pipe:0",
                    "-af",
                    "atempo=" + str(tempo),
                    "-f",
                    "f32le",
                    "pipe:1",
                ],
                input=x.tobytes(),
            ),
            dtype="float32",
        )
    assert 0.13 < len(x) / 24000 < limit + 0.07, (key, len(x) / 24000)
    return x * min(0.089 / np.sqrt((x**2).mean()), 0.92 / np.max(abs(x)))


silence = np.zeros(3360, "float32")
out = {}
for lang, voices in packs.items():
    out[lang] = {}
    for gender, v in zip(["female", "male"], voices):
        cues = out[lang][gender] = {}
        assert lines[lang].keys() == base.keys()
        for bank in sorted(set(meta[0] for meta in base.values())):
            name = lang + "-" + ("male-" if gender == "male" else "") + bank
            chunks = [silence]
            offset = len(silence)
            for key, meta in base.items():
                if meta[0] != bank:
                    continue
                x = process(finish_count(np.load(files[v, key]), v, key), key)
                cues[key] = [name, round(offset / 24000, 5), round(len(x) / 24000, 5)]
                chunks.extend([x, silence])
                offset += len(x) + len(silence)
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-loglevel",
                    "error",
                    "-f",
                    "f32le",
                    "-ar",
                    "24000",
                    "-ac",
                    "1",
                    "-i",
                    "pipe:0",
                    "-b:a",
                    "64k",
                    "-codec:a",
                    "libmp3lame",
                    str(root / ("voice-" + name + ".mp3")),
                ],
                input=np.concatenate(chunks).tobytes(),
                check=True,
            )
        print("Packed", v, len(cues), flush=True)
(root / "i18n-clips.js").write_text(
    "export const voicePacks=" + json.dumps(out, separators=(",", ":")) + "\n"
)
