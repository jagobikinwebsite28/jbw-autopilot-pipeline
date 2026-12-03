#!/usr/bin/env bash
# Reel stick-figure JBW (standar reel harian sejak 3 Des 2026).
#   bash build_sf.sh <folder> stills 0.6,3,6.5   -> <folder>/qa/s_<t>.jpg + <folder>/qa/sheet.png (QA)
#   bash build_sf.sh <folder>                    -> <folder>/reel.mp4 (1080x1920, 30 fps)
# Folder berisi: shots.js (adegan), narration.wav, timing.json (tools/timing.py), cues.py (SFX + musik, opsional).
# Waktu di shots.js dan cues.py = detik video: S(i) = awal kalimat ke-i, L0 = 1,2 (cover), END = akhir.
set -euo pipefail
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIR="$(cd "${1:?pakai: build_sf.sh <folder> [stills t1,t2,...]}" && pwd)"
MODE="${2:-video}"
for f in shots.js narration.wav timing.json; do [ -f "$DIR/$f" ] || { echo "tidak ada $DIR/$f"; exit 1; }; done
mkdir -p "$DIR/web"
cp -r "$REPO/sf/web/." "$DIR/web/"
cp "$DIR/shots.js" "$DIR/web/shots.js"
python3 - "$DIR" <<'EOF'
import json, sys, os, soundfile as sf
d = sys.argv[1]
st = [round(s['start'], 3) for s in json.load(open(os.path.join(d, 'timing.json')))['sentences']]
voice = sf.info(os.path.join(d, 'narration.wav')).duration
open(os.path.join(d, 'web', 'timing.js'), 'w').write(f'const ST={json.dumps(st)}; const VOICE={voice:.3f}; const WORDS=[]; window.WARP=null;\n')
print(f'{len(st)} kalimat, suara {voice:.2f} s, video {1.2 + voice + 0.6:.2f} s')
EOF
cd "$DIR"
if [ "$MODE" = "stills" ]; then
  rm -rf stills qa; node "$REPO/sf/render.cjs" stills "$3" 2>&1 | grep -E "^\[err\]" || true
  mkdir -p qa; mv stills/* qa/; rmdir stills
  files=$(ls qa/s_*.jpg | sort -t_ -k2 -g); n=$(echo $files | wc -w); cols=$(( n < 8 ? n : 8 ))
  ffmpeg -v error -y $(for f in $files; do echo -i $f; done) -filter_complex "$(i=0; for f in $files; do echo -n "[$i]scale=270:480[s$i];"; i=$((i+1)); done)$(for i in $(seq 0 $((n-1))); do echo -n "[s$i]"; done)xstack=inputs=$n:layout=$(python3 -c "print('|'.join(f'{(i%$cols)*270}_{(i//$cols)*480}' for i in range($n)))"):fill=black" qa/sheet.png
  echo "qa: $DIR/qa/sheet.png"; exit 0
fi
echo "== musik + sfx"
python3 "$REPO/sf/mix.py" "$DIR"
echo "== render adegan"
rm -rf seg; mkdir -p seg
N=$(grep -c "SHOTS.push" web/shots.js); WORKERS="${WORKERS:-$(nproc)}"; [ "$WORKERS" -gt 6 ] && WORKERS=6
pids=()
for ((w = 0; w < WORKERS; w++)); do
  ids=""; for ((i = w; i < N; i += WORKERS)); do ids="${ids:+$ids,}$i"; done
  [ -n "$ids" ] && { node "$REPO/sf/render.cjs" segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }
done
for p in "${pids[@]}"; do wait "$p"; done
grep -h "^\[err\]" seg/log*.txt && { echo "ada error JavaScript, lihat $DIR/seg/log*.txt"; exit 1; } || true
[ "$(ls seg/shot_??.mp4 | wc -l)" -eq "$N" ] || { echo "ada adegan gagal render, lihat $DIR/seg/log*.txt"; exit 1; }
for f in seg/shot_??.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
ffmpeg -v error -y -i silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy \
  -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart reel.mp4
echo "selesai: $DIR/reel.mp4 ($(ffprobe -v error -show_entries format=duration -of csv=p=0 reel.mp4) s)"
