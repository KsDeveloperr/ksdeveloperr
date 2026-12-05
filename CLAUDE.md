# YouTube video workspace

Videos are built with **Remotion** (React → MP4). Voiceovers are transcribed with **whisperX** for word-level timing.

## Skills
Official Remotion agent skills live in `.agents/skills/` (symlinked to `.claude/skills/`). Load the relevant one before writing Remotion code:
`remotion-best-practices` (always), `remotion-captions` (subtitles/word timing), `remotion-multimedia` (audio/video/images),
`remotion-render`, `remotion-studio`, `remotion-create`, `remotion-elements`, `remotion-docs`.

## Scripts
When writing a video script, follow `channel/script-rules.md` (hook, structure, sentence style, twist placement, ending).

## Commands
- Studio (preview): `npm run dev` → http://localhost:3000
- Render: `npx remotion render <CompositionId> out/<name>.mp4`
- Lint/typecheck: `npm run lint`

## Voiceover → word timings
1. Put the audio in `public/` (e.g. `public/voiceover.mp3`).
2. `.venv-whisperx/bin/python scripts/transcribe.py public/voiceover.mp3` (add `--language en` to skip detection; `--model small` for speed).
3. Outputs next to the audio:
   - `voiceover.captions.json`: Remotion `Caption[]` (`text`, `startMs`, `endMs`, `timestampMs`, `confidence`), load via `staticFile()` and use with `@remotion/captions` (`createTikTokStyleCaptions`).
   - `voiceover.words.json`: raw whisperX segments.
4. Convert ms → frames with the composition's fps: `Math.round(ms / 1000 * fps)`.

## Environment
- whisperX 3.8.x in `.venv-whisperx/` (Python 3.12, CPU torch, int8). Not committed; rebuild with `bash scripts/setup-whisperx.sh`.
- Default model `large-v3` (~30 s for 11 s of audio on 4 CPUs). Models cache in `~/.cache/huggingface`.
- ffmpeg is required (system install).
