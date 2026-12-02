#!/usr/bin/env python3
"""Genera references/function-index.md: ogni funzione top-level del sorgente con riga e prima riga di commento vicino."""
import os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lines = open(os.path.join(root, 'src', 'home3d.src.html'), encoding='utf-8').read().split('\n')
out = ['# Indice delle funzioni (generato da scripts/function_index.py)', '', '| Riga | Funzione | Firma |', '|---|---|---|']
for i, l in enumerate(lines, 1):
    m = re.match(r'function ([A-Za-z0-9_$]+)\(([^)]*)\)', l)
    if m: out.append(f'| {i} | `{m.group(1)}` | `({m.group(2)[:60]})` |')
open(os.path.join(root, 'references', 'function-index.md'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(out) - 4, 'funzioni')
