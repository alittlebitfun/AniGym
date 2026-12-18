# Coach audio

Playback uses the shipped MP3s. No synthesis service, API key or model download is needed at runtime. Use `?lang=en`, `?lang=ja` or `?lang=zh` on the player URL. This single setting controls both the interface and coach audio. It persists in this browser. It does not override mute.

## Editing the recordings

- Chinese text comes from `mini/lines.js` and the movement catalog. The original two sets of recordings have separate indexes in `clips.js` and `male-clips.js`.
- Edit the English and Japanese prompts in `lines.mjs` and the movement names and directions in [moves.txt](../seo/moves.txt). The introduction uses the name and full cue. The reminder repeats the last form cue, with an override for hip circles.
- At the repository root, run `node mini-tools/voice/lines.mjs`. Changes to the guide text also require `npm run build:seo`. Regenerate audio and its index together when changing spoken text.

## Rebuilding English and Japanese

Use a separate working directory outside the repository, with FFmpeg (libmp3lame) on PATH. The reference build used Python 3.12, numpy, onnxruntime, kokoro-onnx 0.6.1 and misaki[ja] 0.9.4. From [Kokoro ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/tree/1939ad2a8e416c0acfeecc08a694d14ef25f2231) place these files together in that directory, keeping the basenames.

- `onnx/model_quantized.onnx` and `tokenizer.json`
- `voices/af_heart.bin`, `voices/am_michael.bin`, `voices/jf_alpha.bin`, `voices/jm_kumo.bin`

Run `python /path/to/AniGym/mini-tools/voice/render.py` from that directory. The script caches 24 kHz waveforms under `raw/` by phoneme sequence and voice. Use a fresh directory if you change the model, speed or tokenizer. The packer trims silence, fits the countdown and preparation windows, and writes 84 MP3 banks plus `mini/i18n-clips.js`. The Chinese banks are left intact.

Run `python3 dev.py` and then `node mini-tools/check-voice.mjs http://127.0.0.1:8737` with the project development dependencies and Chrome installed. Listen to examples of countdowns, movement names, coaching and switching sides before publishing. See [credits](../../NOTICE.md).
