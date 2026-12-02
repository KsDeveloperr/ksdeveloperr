#!/usr/bin/env bash
# Rebuild the whisperX environment (Python 3.12, CPU PyTorch) inside this folder.
# Usage: bash scripts/setup-whisperx.sh
set -euo pipefail
cd "$(dirname "$0")/.."
command -v ffmpeg >/dev/null || { echo "ffmpeg missing: install it (apt-get install -y ffmpeg / brew install ffmpeg)"; exit 1; }
uv venv .venv-whisperx --python 3.12
VIRTUAL_ENV=.venv-whisperx uv pip install whisperx \
  --extra-index-url https://download.pytorch.org/whl/cpu --index-strategy unsafe-best-match
# Sentence tokenizer whisperX's aligner needs (kept inside the venv).
NLTK_ALLOW_PROXIED_URLOPEN=1 .venv-whisperx/bin/python -c \
  "import nltk; nltk.download('punkt_tab', download_dir='.venv-whisperx/nltk_data', quiet=True)"
.venv-whisperx/bin/python -c "import whisperx; print('whisperX ready')"
