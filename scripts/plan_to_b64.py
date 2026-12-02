#!/usr/bin/env python3
"""Converts a floor plan (png/jpg) into the base64 JPEG used as __PLAN__.
Usage: python3 scripts/plan_to_b64.py my_plan.png src/plan.b64  (needs Pillow)"""
import base64, io, sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB')
buf = io.BytesIO(); im.save(buf, 'JPEG', quality=85)
open(sys.argv[2], 'w').write(base64.b64encode(buf.getvalue()).decode())
print('ok', im.size, len(buf.getvalue()), 'bytes')
