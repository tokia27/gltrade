"""ID Fine (idfine.com.tr) და Rona (rona.glass) ფოტოები. შესავალი: import/brand_photo_jobs2.json
[{"id","code","brand","ml","out"}]. შედეგი: import/brand_photo_result2.json"""
import io, json, os, re, time, urllib.request
from PIL import Image, ImageOps
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
def get(url, binary=False):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=40) as r: d = r.read()
    return d if binary else d.decode('utf-8', 'ignore')
def save(url, out):
    data = get(url, binary=True)
    im = Image.open(io.BytesIO(data)); im.load(); im = ImageOps.exif_transpose(im)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
    else: im = im.convert('RGB')
    w, h = im.size; s = max(w, h)
    can = Image.new('RGB', (s, s), 'white'); can.paste(im, ((s - w) // 2, (s - h) // 2))
    can.thumbnail((1000, 1000), Image.LANCZOS)
    can.save(out, 'JPEG', quality=86, optimize=True, progressive=True)
    return [w, h]
jobs = json.load(open('import/brand_photo_jobs2.json', encoding='utf-8'))
res = {}
# ---- ID Fine: ყველა გვერდიდან ვაგროვებთ idfine-<კოდი>-N.webp ფაილებს
idf = [j for j in jobs if j['brand'] == 'ID Fine']
cmap = {}
for j in idf:
    try:
        h = get(f"https://www.idfine.com.tr/urun/{j['code']}")
    except Exception as e:
        print('ERR page', j['code'], e); continue
    for u in re.findall(r'https://cdn\.idfine\.com\.tr/products/\d+/idfine-([0-9]+-[0-9]+)-(\d+)\.(?:webp|jpe?g|png)', h):
        pass
    for full, code, n in re.findall(r'(https://cdn\.idfine\.com\.tr/products/\d+/idfine-([0-9]+-[0-9]+)-(\d+)\.(?:webp|jpe?g|png))', h):
        if code not in cmap or int(n) < cmap[code][1]: cmap[code] = (full, int(n))
    time.sleep(0.3)
print('ID Fine map', len(cmap))
for j in idf:
    u = cmap.get(j['code'])
    if not u: res[str(j['id'])] = {'ok': False, 'code': j['code']}; continue
    try: sz = save(u[0], j['out']); res[str(j['id'])] = {'ok': True, 'code': j['code'], 'out': j['out'], 'src': u[0], 'size': sz}; print('✓', j['code'], sz)
    except Exception as e: res[str(j['id'])] = {'ok': False, 'code': j['code'], 'error': str(e)}
# ---- Rona: კოლექციების გვერდებიდან <სერია>_<მლ>ml სურათები
rj = [j for j in jobs if j['brand'] == 'Rona']
if rj:
    rmap = {}
    try:
        sm = get('https://rona.glass/kolekcie-sitemap.xml')
        pages = re.findall(r'<loc>([^<]+)</loc>', sm)
    except Exception as e:
        pages = []; print('ERR sitemap', e)
    for pg in pages:
        try: h = get(pg)
        except Exception: continue
        for full in dict.fromkeys(re.findall(r'https://rona\.glass/wp-content/uploads/[^"\'\s>]+?\.(?:jpe?g|png|webp)', h)):
            name = os.path.basename(full)
            if re.search(r'-\d+x\d+\.', name) or '3D' in name: continue
            m = re.search(r'(\d{4})[A-Za-z]?[_-](?:[A-Za-z]+[_-])?(\d{2,4})[_-]?ml', name)
            if m:
                k = (m.group(1), m.group(2))
                if k not in rmap or name.endswith('_b.jpg'): rmap[k] = full
        time.sleep(0.3)
    print('Rona map', len(rmap))
    for j in rj:
        u = rmap.get((j['code'][:4], str(j.get('ml'))))
        if not u: res[str(j['id'])] = {'ok': False, 'code': j['code']}; continue
        try: sz = save(u, j['out']); res[str(j['id'])] = {'ok': True, 'code': j['code'], 'out': j['out'], 'src': u, 'size': sz}; print('✓', j['code'], sz)
        except Exception as e: res[str(j['id'])] = {'ok': False, 'code': j['code'], 'error': str(e)}
json.dump(res, open('import/brand_photo_result2.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('OK', sum(1 for v in res.values() if v.get('ok')), 'FAIL', sum(1 for v in res.values() if not v.get('ok')))
