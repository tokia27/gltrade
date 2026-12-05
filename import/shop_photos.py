"""დარჩენილი ბრენდული ფოტოები Shopify მაღაზიებიდან (kitchenrestock.com — Paderno/Arthur Krupp კოდით; apssupply.nl — Onis სახელით+მლ)."""
import io, json, os, re, time, urllib.request, urllib.parse
from PIL import Image, ImageOps
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'
def get(u, b=False):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA, 'Accept': 'application/json,text/html,*/*'}), timeout=40) as r: d = r.read()
    return d if b else d.decode('utf-8', 'ignore')
def suggest(host, q):
    u = f'https://{host}/search/suggest.json?q={urllib.parse.quote(q)}&resources[type]=product&resources[limit]=10'
    try: return json.loads(get(u))['resources']['results'].get('products', [])
    except Exception as e: print('ERR', host, q, e); return []
def img_of(p):
    u = (p.get('featured_image') or {}).get('url') or p.get('image')
    if not u: return None
    if u.startswith('//'): u = 'https:' + u
    return re.sub(r'([?&])width=\d+', r'\1', u)
def save(u, out):
    im = Image.open(io.BytesIO(get(u, True))); im.load(); im = ImageOps.exif_transpose(im)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
    else: im = im.convert('RGB')
    g = ImageOps.invert(ImageOps.grayscale(im)).point(lambda x: 255 if x > 10 else 0); bb = g.getbbox()
    if bb: im = im.crop(bb)
    w, h = im.size; s = int(max(w, h) * 1.1)
    can = Image.new('RGB', (s, s), 'white'); can.paste(im, ((s - w) // 2, (s - h) // 2)); can.thumbnail((1000, 1000), Image.LANCZOS)
    can.save(out, 'JPEG', quality=86, optimize=True, progressive=True); return [w, h]
jobs = json.load(open('import/shop_jobs.json', encoding='utf-8'))
res = {}
for j in jobs:
    found = None
    if j['brand'] in ('Paderno', 'Peugeot', 'Arthur Krupp'):
        c = j['code'].lower()
        for p in suggest('kitchenrestock.com', j['code']):
            t = (p.get('title', '') + ' ' + p.get('handle', '') + ' ' + p.get('url', '')).lower()
            if c in t or c.replace('-', '') in t.replace('-', ''): found = img_of(p); break
    elif j['brand'] == 'Onis':
        for p in suggest('apssupply.nl', j['q']):
            t = p.get('title', '').lower()
            if 'onis' in t and j['series'].lower() in t and j['ml'] and re.search(r'\b' + j['ml'] + r'\s*ml', t):
                found = img_of(p); break
    if found:
        try: sz = save(found, j['out']); res[str(j['id'])] = {'ok': True, 'code': j['code'], 'out': j['out'], 'src': found, 'size': sz}; print('✓', j['code'], sz); continue
        except Exception as e: print('✗img', j['code'], e)
    res[str(j['id'])] = {'ok': False, 'code': j['code']}
    time.sleep(0.6)
json.dump(res, open('import/brand_photo_result4.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('OK', sum(1 for v in res.values() if v.get('ok')), 'FAIL', sum(1 for v in res.values() if not v.get('ok')))
