#!/bin/bash
# Loudness-normalize Dino Letters audio files in place (needs ffmpeg).
# Targets by folder: voice -16 LUFS, sfx -19, sfx/notes -20, ui -22, music -16, ambience -21,
# with a -1.5 dB peak limit. The game's mixer (audio.ts) assumes these levels.
# Usage: scripts/normalize-dino-audio.sh public/dino-world/audio/voice/find/a.mp3 [...]
set -euo pipefail
for f in "$@"; do
  case "$f" in
    */voice/*) T=-16;; */sfx/notes/*) T=-20;; */sfx/*) T=-19;; */ui/*) T=-22;; */music/*) T=-16;; */ambience/*) T=-21;;
    *) echo "skip $f (unknown folder)"; continue;;
  esac
  I=$(ffmpeg -nostats -hide_banner -i "$f" -af ebur128 -f null - 2>&1 | awk '/I:/{i=$2} END{print i}')
  G=$(awk -v t="$T" -v i="$I" 'BEGIN{print t-i}')
  info=$(ffprobe -v error -select_streams a:0 -show_entries stream=sample_rate,channels -of csv=p=0 "$f")
  tmp=$(mktemp --suffix=.mp3)
  ffmpeg -nostdin -v error -y -i "$f" -map_metadata -1 -af "volume=${G}dB,alimiter=limit=0.84:attack=2:release=50:level=false" \
    -ar "${info%,*}" -ac "${info#*,}" -c:a libmp3lame -b:a 128k "$tmp"
  mv "$tmp" "$f"
  echo "$f: $I -> $T LUFS"
done
