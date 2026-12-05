"""ID Fine: კოლექციების გვერდების ბარათებიდან კოდი -> 1600px ფოტო. შესავალი brand_photo_jobs2.json (ID Fine)."""
import io, json, os, re, time, urllib.request
from PIL import Image, ImageOps
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'
def get(u, b=False):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=40) as r: d = r.read()
    return d if b else d.decode('utf-8', 'ignore')
jobs = [j for j in json.load(open('import/brand_photo_jobs2.json', encoding='utf-8')) if j['brand'] == 'ID Fine']
done = json.load(open('import/brand_photo_result2.json', encoding='utf-8'))
need = [j for j in jobs if not done.get(str(j['id']), {}).get('ok')]
print('need', len(need))
seed = get('https://www.idfine.com.tr/urunler') + get('https://www.idfine.com.tr/')
cols = sorted(set(re.findall(r'idfine\.com\.tr/koleksiyon/([a-z0-9-]+)', seed)))
print('collections', len(cols))
cmap = {}
def scan(h):
    for chunk in h.split('href="https://www.idfine.com.tr/urun/')[1:]:
        code = re.match(r'([0-9A-Za-z-]+)"', chunk)
        if not code: continue
        part = chunk[:4000]
        big = re.findall(r'(https://cdn\.idfine\.com\.tr/products/\d+/[^"\s,]+?\.(?:webp|jpe?g|png)) 1600w', part)
        any_ = re.findall(r'https://cdn\.idfine\.com\.tr/products/\d+/[^"\s,]+?\.(?:webp|jpe?g|png)', part)
        u = (big or [x for x in any_ if '_medium' not in x and '_small' not in x] or any_ or [None])[0]
        if u and code.group(1) not in cmap: cmap[code.group(1)] = u
for c in cols:
    for page in range(1, 8):
        try: h = get(f'https://www.idfine.com.tr/koleksiyon/{c}' + (f'?page={page}' if page > 1 else ''))
        except Exception as e: print('ERR', c, e); break
        before = len(cmap); scan(h)
        if page > 1 and len(cmap) == before: break
        if 'page=' + str(page + 1) not in h: break
        time.sleep(0.3)
    time.sleep(0.3)
for page in range(1, 60):
    try: h = get(f'https://www.idfine.com.tr/urunler?page={page}')
    except Exception: break
    before = len(cmap); scan(h)
    if len(cmap) == before and page > 2: break
print('map', len(cmap))
res = {}
for j in need:
    u = cmap.get(j['code'])
    if not u: res[str(j['id'])] = {'ok': False, 'code': j['code']}; continue
    try:
        im = Image.open(io.BytesIO(get(u, True))); im.load(); im = ImageOps.exif_transpose(im)
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
        else: im = im.convert('RGB')
        g = ImageOps.invert(ImageOps.grayscale(im)).point(lambda x: 255 if x > 10 else 0); bb = g.getbbox()
        if bb: im = im.crop(bb)
        w, h2 = im.size; s = int(max(w, h2) * 1.12)
        can = Image.new('RGB', (s, s), 'white'); can.paste(im, ((s - w) // 2, (s - h2) // 2))
        can = can.resize((1000, 1000), Image.LANCZOS) if s < 1000 else can
        can.thumbnail((1000, 1000), Image.LANCZOS)
        can.save(j['out'], 'JPEG', quality=86, optimize=True, progressive=True)
        res[str(j['id'])] = {'ok': True, 'code': j['code'], 'out': j['out'], 'src': u, 'size': [w, h2]}
    except Exception as e: res[str(j['id'])] = {'ok': False, 'code': j['code'], 'error': str(e)}
json.dump(res, open('import/brand_photo_result3.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('OK', sum(1 for v in res.values() if v.get('ok')), 'FAIL', sum(1 for v in res.values() if not v.get('ok')))
