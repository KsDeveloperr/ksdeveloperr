"""Transcribe a voiceover with whisperX and get word-level timestamps.

Usage (from the project root):
    .venv-whisperx/bin/python scripts/transcribe.py public/voiceover.mp3
    .venv-whisperx/bin/python scripts/transcribe.py voice.wav --model small --language en

Writes next to the audio file (or into --out-dir):
    <name>.words.json     raw whisperX segments with per-word start/end/score
    <name>.captions.json  Remotion `Caption[]` (text, startMs, endMs, timestampMs, confidence)
"""

import argparse
import json
import os
from pathlib import Path

import whisperx


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("audio")
    p.add_argument("--model", default="large-v3", help="tiny|base|small|medium|large-v3")
    p.add_argument("--language", default=None, help="e.g. en; auto-detected if omitted")
    p.add_argument("--device", default="cpu")
    p.add_argument("--compute-type", default="int8", help="int8 on CPU, float16 on GPU")
    p.add_argument("--batch-size", type=int, default=8)
    p.add_argument("--out-dir", default=None)
    args = p.parse_args()

    audio_path = Path(args.audio)
    out_dir = Path(args.out_dir) if args.out_dir else audio_path.parent
    out_dir.mkdir(parents=True, exist_ok=True)

    audio = whisperx.load_audio(str(audio_path))
    model = whisperx.load_model(
        args.model, args.device, compute_type=args.compute_type, language=args.language,
        threads=os.cpu_count() or 4,
    )
    result = model.transcribe(audio, batch_size=args.batch_size, language=args.language)
    language = result["language"]

    align_model, metadata = whisperx.load_align_model(language_code=language, device=args.device)
    aligned = whisperx.align(
        result["segments"], align_model, metadata, audio, args.device, return_char_alignments=False
    )

    # Remotion Caption[]: leading space on every word after the first (Remotion convention).
    captions = []
    words = [w for seg in aligned["segments"] for w in seg.get("words", [])]
    last_end = 0.0
    for i, w in enumerate(words):
        # Numbers/symbols whisperX can't align have no timing; pin them to the previous word's end.
        start = w.get("start", last_end)
        end = w.get("end", start)
        last_end = end
        captions.append({
            "text": (" " if i else "") + w["word"].strip(),
            "startMs": round(start * 1000),
            "endMs": round(end * 1000),
            "timestampMs": round((start + end) / 2 * 1000),
            "confidence": w.get("score"),
        })

    stem = audio_path.stem
    (out_dir / f"{stem}.words.json").write_text(
        json.dumps({"language": language, "segments": aligned["segments"]}, indent=2, ensure_ascii=False)
    )
    (out_dir / f"{stem}.captions.json").write_text(json.dumps(captions, indent=2, ensure_ascii=False))

    print(f"Language: {language} | {len(captions)} words")
    for c in captions:
        print(f"{c['startMs']/1000:7.3f}s -> {c['endMs']/1000:7.3f}s  {c['text'].strip()}")
    print(f"Wrote {out_dir / (stem + '.words.json')} and {out_dir / (stem + '.captions.json')}")


if __name__ == "__main__":
    main()
