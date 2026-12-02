#!/usr/bin/env python3
"""Converte la pianta (png/jpg) nel base64 JPEG usato come __PLAN__.
Uso: python3 scripts/plan_to_b64.py la_mia_pianta.png src/plan.b64  (richiede Pillow)"""
import base64, io, sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB')
buf = io.BytesIO(); im.save(buf, 'JPEG', quality=85)
open(sys.argv[2], 'w').write(base64.b64encode(buf.getvalue()).decode())
print('ok', im.size, len(buf.getvalue()), 'bytes')
