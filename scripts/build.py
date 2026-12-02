#!/usr/bin/env python3
"""Builds dist/home3d.html from src/home3d.src.html (+ src/plan.b64 if present) and checks the JS syntax with node.
Usage: python3 scripts/build.py [source.html]   (from the repository root)"""
import os, re, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
srcp = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, 'src', 'home3d.src.html')
src = open(srcp, encoding='utf-8').read()
pp = os.path.join(root, 'src', 'plan.b64')
plan = open(pp, encoding='utf-8').read().strip() if os.path.exists(pp) else ''  # optional floor plan
os.makedirs(os.path.join(root, 'dist'), exist_ok=True)
out = os.path.join(root, 'dist', 'home3d.html')
open(out, 'w', encoding='utf-8').write(src.replace('__PLAN__', plan))
js = re.findall(r'<script>\n(function showErr.*?)\n</script>', src, re.S)[0]
chk = os.path.join(root, 'dist', 'check.js')
open(chk, 'w', encoding='utf-8').write(js.replace('__PLAN__', ''))
r = subprocess.run(['node', '--check', chk], capture_output=True, text=True)
if r.returncode:
    print(r.stderr); sys.exit(1)
print(f'ok  {out}  ({os.path.getsize(out)//1024} KB)')
