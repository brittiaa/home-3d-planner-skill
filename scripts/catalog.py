#!/usr/bin/env python3
"""Estrae dalla tabella INFO del sorgente l'elenco dei pezzi (nome, descrizione, stato) in references/catalog.md."""
import os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(root, 'src', 'home3d.src.html'), encoding='utf-8').read()
a = s.index('const INFO={'); blk = s[a:a+40000]
rows = re.findall(r"(\w+):\(\w*\)=>\['([^']*)','([^']*)',(\w+)\]", blk)
L = ['# Catalogo dei pezzi (generato da scripts/catalog.py)', '', 'Stato: OLD = mobile che c\'è oggi, NEW = proposta/acquisto, KEEP/altro = vedi sorgente.', '',
     '| Funzione | Nome | Descrizione | Stato |', '|---|---|---|---|']
for k, n, d, t in rows:
    L.append(f'| `{k}()` | {n} | {d.replace("|","/")} | {t} |')
open(os.path.join(root, 'references', 'catalog.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print(len(rows), 'voci')
