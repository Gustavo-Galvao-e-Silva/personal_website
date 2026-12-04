#!/usr/bin/env bash
# Re-renders the Panchi page samples in both site palettes (Seca and Chuva).
#
# Needs a Python with panchi[manim], matplotlib and Pillow, plus ffmpeg and LaTeX:
#   uv venv -p 3.12 .venv-panchi && uv pip install -p .venv-panchi/bin/python "panchi[manim]" matplotlib
#   PY=.venv-panchi/bin/python scripts/panchi-samples/render.sh
set -euo pipefail

PY=${PY:-python3}
HERE=$(cd "$(dirname "$0")" && pwd)
ROOT=$(cd "$HERE/../.." && pwd)
VIDEOS="$ROOT/public/troop/panchi"
ASSETS="$ROOT/src/assets/panchi/samples"
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$VIDEOS" "$ASSETS"
cd "$HERE"

for mode in seca chuva; do
  "$PY" s1_collapse.py "$mode" "$TMP/$mode"
  mp4="$TMP/$mode/transform_collapse.mp4"
  cp "$mp4" "$VIDEOS/collapse-$mode.mp4"
  ffmpeg -v error -y -i "$mp4" -c:v libvpx-vp9 -crf 38 -b:v 0 -an "$VIDEOS/collapse-$mode.webm"
  ffmpeg -v error -y -sseof -0.1 -i "$mp4" -frames:v 1 -q:v 3 "$VIDEOS/collapse-$mode-poster.jpg"

  "$PY" s3_svd.py "$mode" "$ASSETS/svd-$mode.png"
done

"$PY" s2_exact.py > "$ASSETS/fibonacci-eigen.txt"
