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

## Video style: "Midnight Light" (use for every video)
Animated blueprint: glowing line drawings on a dark navy grid. Reference build: `src/StyleTests/Blueprint.tsx` (reuse its `D` draw-on path and `Label` typewriter helpers). 1920×1080, 30 fps.

**Colours** (nothing else):
| Role | Hex |
|---|---|
| Background | `#0A1F3D` + 40 px grid lines `#163563` |
| Main lines | `#8FDCFF` |
| Secondary / background objects | `#4F8FC0` |
| Text | `#EAF6FF` |
| Accent (key object, numbers that matter, danger) | `#FF8A3D`. One accented thing per shot. |

**Drawing**
- Everything is outline only: rounded caps and joins, 3 px strokes (2 px for annotations). No fills, gradients, shadows or textures.
- Characters: circle head, trapezoid body, dot eyes, a one-line mouth. "You" has no hair and no accessories. Each other character gets one shape that identifies them (a hair bun, glasses, a cap) and keeps it in every video.
- Label a character in caps the first time they appear (for example `SUBJECT: YOU`).
- Never use filled black figures, hoodies or purple night gradients. Those belong to the channel we're modelling.

**Text**
- One monospace font (JetBrains Mono via `@remotion/google-fonts`), all caps, letter-spacing 2–3.
- Text types on at about 1 character per frame. No burned-in subtitles.
- Numbers are shown as instrument readouts: a top-right HUD box for timers and counters, angles with arcs, callouts with leader lines.
- Label sizes: 18–28 px. The title or question: 44–64 px.

**Motion**
- A new object draws itself on over 15–25 frames, cascading 4–8 frames apart.
- The camera only moves in smooth pushes and pans (`Easing.inOut(Easing.cubic)`), scaled 1×–4×. A hard cut is allowed only for a time jump.
- Fast movement leaves a dashed white trail. Rotations and tilts show a live angle readout.
- Powers or slow motion: the key object turns orange, a callout appears, and the readout slows down.

**Pacing**
- Cut every beat to the whisperX word timings.
- Something visibly changes every 2–4 s, and the camera moves on every new sentence.
- Hold a frozen or dramatic moment for 2–3 s with almost no sound underneath.
- A small number readout on screen in the first 10 s. The title question at 0:20–0:40.

**Sound** (`public/sfx/`, rebuild with `scripts/make_sfx.py`)
- Voiceover at 1.0.
- Ambience at 0.12–0.22 (`amb-cafe`, `amb-lab`, `amb-street`, `amb-room`, `amb-crowd`, `amb-engine`, `amb-night`), ducked to 0.03 at freezes, silent for the climax choice.
- Sound effects at 0.25–0.6, landing on the exact frame of the action:
  - `switch` when a new scene draws on
  - `tick` for running readouts
  - `whoosh` / `whip` for fast moves
  - `rattle` / `slide` / `clink` for object hits
  - `timestop` when time slows
  - `shimmer` for reveals
  - `ding` for arrivals
  - `beep` (start lights, UI), `buzzer` (fouls), `bang` (start gun), `hit` (ball strikes), `door`, `keys`, `rev`, `screech`, `crash`, `alarm`, `heartbeat`, `cheer` (keep quiet, 0.3)
- No meme sounds, and never more than two effects at once.
