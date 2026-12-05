"""Paderno/Arthur Krupp/Peugeot ნარჩენი: kitchenrestock.com — ძებნის გვერდიდან ბმული, რომლის handle-შიც ზუსტად ეს კოდია."""
import io, json, re, time, urllib.request, urllib.parse
from PIL import Image, ImageOps
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'
def get(u, b=False):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=40) as r: d = r.read()
    return d if b else d.decode('utf-8', 'ignore')
jobs = [j for j in json.load(open('import/shop_jobs.json', encoding='utf-8')) if j['brand'] != 'Onis']
res = {}
for j in jobs:
    c = j['code'].lower(); found = None
    try:
        h = get('https://kitchenrestock.com/search?type=product&q=' + urllib.parse.quote(j['code']))
        hs = set(re.findall(r'/products/([a-z0-9-]+)', h))
        pat = re.compile(r'(^|-)' + re.escape(c) + r'(-|$)')
        hs = [x for x in hs if pat.search(x)]
        if hs:
            pj = json.loads(get(f'https://kitchenrestock.com/products/{hs[0]}.json'))['product']
            imgs = [i['src'] for i in pj.get('images', [])]
            if imgs and 'placeholder' not in imgs[0]: found = imgs[0]
    except Exception as e: print('ERR', j['code'], e)
    if found:
        try:
            im = Image.open(io.BytesIO(get(found, True))); im.load(); im = ImageOps.exif_transpose(im)
            if im.mode in ('RGBA', 'LA', 'P'):
                im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
            else: im = im.convert('RGB')
            g = ImageOps.invert(ImageOps.grayscale(im)).point(lambda x: 255 if x > 10 else 0); bb = g.getbbox()
            if bb: im = im.crop(bb)
            w, h2 = im.size; s = int(max(w, h2) * 1.1)
            can = Image.new('RGB', (s, s), 'white'); can.paste(im, ((s - w) // 2, (s - h2) // 2)); can.thumbnail((1000, 1000), Image.LANCZOS)
            can.save(j['out'], 'JPEG', quality=86, optimize=True, progressive=True)
            res[str(j['id'])] = {'ok': True, 'code': j['code'], 'out': j['out'], 'src': found, 'handle': hs[0], 'size': [w, h2]}; print('✓', j['code'], hs[0]); continue
        except Exception as e: print('✗', j['code'], e)
    res[str(j['id'])] = {'ok': False, 'code': j['code']}
    time.sleep(0.8)
json.dump(res, open('import/brand_photo_result5.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('OK', sum(1 for v in res.values() if v.get('ok')), 'FAIL', sum(1 for v in res.values() if not v.get('ok')))
