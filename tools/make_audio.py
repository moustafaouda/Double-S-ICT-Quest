"""Double S ICT Quest voice recorder (run on Audi's PC).
Reads lines.json ([{lang, text}]), records each new line with edge-tts:
  English: en-US-AvaNeural (rate -15%)   Arabic: ar-EG-SalmaNeural (rate -18%)
Voices v2 (Dec 25): slower and clearer, so every line is recorded again into mp3v2.
Writes mp3/<md5(lang|text)[:14]>.mp3 and manifest.json {lang|text: file}.
Lines already recorded are skipped. At the end it zips manifest.json and the mp3 files
of this list to the zips folder next to this script, ict_voices_N.zip (several parts under 25 MB), ready to upload to GitHub."""
import asyncio, hashlib, json, os, sys, zipfile
try:
    import edge_tts
except ImportError:
    os.system(f'"{sys.executable}" -m pip install --quiet edge-tts')
    import edge_tts
HERE = os.path.dirname(os.path.abspath(__file__))
VOICE = {'en': ('en-US-AvaNeural', '-15%'), 'ar': ('ar-EG-SalmaNeural', '-18%')}
MP3 = 'mp3v2'
lines = json.load(open(os.path.join(HERE, 'lines.json'), encoding='utf-8'))
os.makedirs(os.path.join(HERE, MP3), exist_ok=True)
man_p = os.path.join(HERE, 'manifest_v2.json')
man = json.load(open(man_p, encoding='utf-8')) if os.path.exists(man_p) else {}
def fname(l): return hashlib.md5((l['lang'] + '|' + l['text']).encode('utf-8')).hexdigest()[:14] + '.mp3'
todo = [l for l in lines if not os.path.exists(os.path.join(HERE, MP3, fname(l))) or os.path.getsize(os.path.join(HERE, MP3, fname(l))) < 800]
print(f'{len(lines)} lines in the list, {len(todo)} to record')
async def one(l, sem):
    async with sem:
        v, r = VOICE[l['lang']]
        out = os.path.join(HERE, MP3, fname(l))
        for tr in range(4):
            try:
                await edge_tts.Communicate(l['text'], v, rate=r).save(out)
                if os.path.getsize(out) > 800: return True
            except Exception as e:
                await asyncio.sleep(2 + tr * 3)
        print('FAILED:', l['lang'], l['text'][:60]); return False
async def main():
    sem = asyncio.Semaphore(4); done = 0
    for i in range(0, len(todo), 40):
        res = await asyncio.gather(*[one(l, sem) for l in todo[i:i + 40]])
        done += sum(res); print(f'  recorded {done} of {len(todo)}')
asyncio.run(main())
for l in lines:
    f = fname(l)
    if os.path.exists(os.path.join(HERE, MP3, f)): man[l['lang'] + '|' + l['text']] = f
json.dump(man, open(man_p, 'w', encoding='utf-8'), ensure_ascii=False)
missing = [l for l in lines if not os.path.exists(os.path.join(HERE, MP3, fname(l)))]
desk = os.path.join(HERE, 'zips')  # zips go next to this script (Desktop can be missing or moved by OneDrive)
os.makedirs(desk, exist_ok=True)
for old in os.listdir(desk):
    if old.startswith('ict_voices') and old.endswith('.zip'): os.remove(os.path.join(desk, old))
have = [l for l in lines if os.path.exists(os.path.join(HERE, MP3, fname(l)))]
LIMIT = 20 * 1024 * 1024  # each zip stays under about 20 MB, below GitHub's 25 MB upload limit
groups, cur, size = [], [], 0
for l in have:
    fs = os.path.getsize(os.path.join(HERE, MP3, fname(l)))
    if cur and size + fs > LIMIT: groups.append(cur); cur, size = [], 0
    cur.append(l); size += fs
if cur or not groups: groups.append(cur)
zips = []
for n, grp in enumerate(groups, 1):
    zp = os.path.join(desk, f'ict_voices_{n}.zip'); zips.append(zp)
    with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
        if n == 1: z.write(man_p, 'manifest.json')
        for l in grp: z.write(os.path.join(HERE, MP3, fname(l)), 'mp3/' + fname(l))
print(f'FINISHED. {len(lines) - len(missing)} of {len(lines)} lines ready. {len(zips)} zip files in {desk}: ict_voices_1.zip to ict_voices_{len(zips)}.zip')
if missing: print(f'{len(missing)} lines failed: run the same command again to retry them.')
