"""Rebuild sw.js (offline helper) from the site files. Run from the repo root before each push."""
import hashlib, json, os
SKIP = {'sw.js', 'README.md'}
files = []
for d, _, fs in os.walk('.'):
    if d.startswith(('./.git', './tools', './audio', './test')): continue
    for f in fs:
        p = os.path.join(d, f)[2:]
        if p not in SKIP: files.append(p)
files.sort()
worlds = sorted({p.split('/')[0] for p in files if p.endswith('/index.html')})
h = hashlib.md5()
for p in files: h.update(open(p, 'rb').read())
for w in ['hub'] + worlds:
    vi = f'audio/{w}/v_index.json'
    if os.path.exists(vi): h.update(open(vi, 'rb').read())
shell = files + ['./'] + [w + '/' for w in worlds]
tpl = open('tools/sw.tpl.js', encoding='utf-8').read()
out = tpl.replace('__VER__', h.hexdigest()[:10]).replace('__SHELL__', json.dumps(shell)).replace('__WORLDS__', json.dumps(['hub'] + worlds))
open('sw.js', 'w', encoding='utf-8').write(out)
print('sw.js', h.hexdigest()[:10], len(shell), 'files, worlds', ['hub'] + worlds)
