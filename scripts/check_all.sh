#!/usr/bin/env bash
# Build + headless simulation of every scene (no WebGL: fake three.js in sim/mock*.js).
set -e
cd "$(dirname "$0")/.."
python3 scripts/build.py
cd sim
for s in now mid future japandi; do
  printf '%-8s ' "$s"; node mock2.js ../src/home3d.src.html "$s" 2>&1 | grep -E "^items|SHOWERR" | tr '\n' ' '; echo
done
echo '--- rules (Future scene, sample) ---'
node mock4.js ../src/home3d.src.html future 2>&1 | grep -E "^(ok|warn|bad|na|info) " | cut -c1-140
echo '--- walk-mode collisions ---'
node mock5.js ../src/home3d.src.html future 2>&1 | grep -E "^FCOL|^START|collide ms"
