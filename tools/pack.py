# Packs tex/* (textures, sky, models) into assets.js as data URIs, so the game also works from file:// (no fetch needed).
# Usage: python3 tools/pack.py > assets.js
import base64, json, os, sys
root = os.path.join(os.path.dirname(__file__), '..', 'tex')
mime = {'.jpg': 'image/jpeg', '.png': 'image/png', '.glb': 'model/gltf-binary'}
out = {}
for f in sorted(os.listdir(root)):
    ext = os.path.splitext(f)[1]
    if ext in mime:
        out[f] = 'data:%s;base64,%s' % (mime[ext], base64.b64encode(open(os.path.join(root, f), 'rb').read()).decode())
sys.stdout.write('window.ASSETS = ' + json.dumps(out) + ';\n')
