"""ყავის აპარატების დამატებითი ფოტოები coffeepin.ge-დან (Shopify products.json), საჭიროებისას melitta.de / nivona.com-დან.
შედეგი: images/cf2-<id>-<n>.jpg + import/coffee_photo_result.json"""
import io, json, re, time, urllib.request, urllib.parse
from PIL import Image, ImageOps

UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'
def get(u, b=False):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA, 'Accept': '*/*'}), timeout=40) as r:
        d = r.read()
    return d if b else d.decode('utf-8', 'ignore')

def save(u, out):
    im = Image.open(io.BytesIO(get(u, True))); im.load(); im = ImageOps.exif_transpose(im)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
    else:
        im = im.convert('RGB')
    if min(im.size) < 300: raise ValueError('small %s' % (im.size,))
    g = ImageOps.invert(ImageOps.grayscale(im)).point(lambda x: 255 if x > 12 else 0); bb = g.getbbox()
    if bb: im = im.crop(bb)
    w, h = im.size; s = int(max(w, h) * 1.08)
    can = Image.new('RGB', (s, s), 'white'); can.paste(im, ((s - w) // 2, (s - h) // 2)); can.thumbnail((1000, 1000), Image.LANCZOS)
    can.save(out, 'JPEG', quality=86, optimize=True, progressive=True)
    return [w, h]

# პროდუქტი -> საძიებო გასაღები (coffeepin-ის სათაურში) / ალტერნატიული გვერდები
JOBS = [
    (3570, ['23/0-102'], []),
    (3574, ['F53/1-102'], ['https://www.melitta.de/kaffeevollautomaten/passione-ot-schwarz']),
    (3575, ['F630-212'], []),
    (3576, ['F630-211'], []),
    (3583, ['1031-01'], ['https://www.melitta.de/filterkaffeemaschinen/melitta-one-edelstahl']),
    (3584, ['1024-11'], ['https://www.melitta.de/filterkaffeemaschinen/epour']),
    (3585, ['1024-12'], ['https://www.melitta.de/filterkaffeemaschinen/epour-schwarz-gold']),
    (3586, ['1024-04'], ['https://www.melitta.de/filterkaffeemaschinen/epos']),
    (3588, ['1019-02'], []),
    (3591, ['AMANO', 'Amano'], ['https://www.melitta.de/zubehoer/amano']),
    (3592, ['French Press Coffee Maker 3'], []),
    (3606, ['CUBE 4106'], ['https://nivona.com/de/cube-4106-kaffeeautomat.html']),
    (3608, ['NICR 799'], []),
    (3610, ['NICR 930'], []),
]

# coffeepin.ge — ყველა პროდუქტი
shop = []
for page in range(1, 20):
    try:
        data = json.loads(get('https://coffeepin.ge/products.json?limit=250&page=%d' % page))['products']
    except Exception as e:
        print('ERR products.json', page, e); break
    if not data: break
    shop += data; time.sleep(0.5)
print('coffeepin products:', len(shop))

def og_images(url):
    try: html = get(url)
    except Exception as e: print('ERR', url, e); return []
    urls = re.findall(r'https://[^"\'\s>]+?\.(?:jpe?g|png|webp)(?:\?[^"\'\s>]*)?', html)
    keep = []
    for u in urls:
        lu = u.lower()
        if any(x in lu for x in ('logo', 'icon', 'sprite', 'banner', 'badge', 'trusted', 'payment', 'thumbnail/', '/flags/')): continue
        u = re.sub(r'/thumbnail/([^/]+/)*', '/', u) if 'melitta' in lu else u
        if u not in keep: keep.append(u)
    return keep[:8]

res = {}
for pid, keys, alts in JOBS:
    imgs = []
    for p in shop:
        t = p.get('title', '')
        if any(k.lower() in t.lower() for k in keys) and not ('Premium' in t and pid == 3592):
            imgs = [i['src'] for i in p.get('images', [])]
            print(pid, 'coffeepin:', t, len(imgs)); break
    src = 'coffeepin'
    if len(imgs) < 3:
        for a in alts:
            extra = og_images(a)
            print(pid, 'alt', a, len(extra))
            if extra: imgs += [x for x in extra if x not in imgs]; src = 'coffeepin+' + a.split('/')[2]
            if len(imgs) >= 4: break
    saved = []
    for u in imgs[:6]:
        out = 'images/cf2-%d-%d.jpg' % (pid, len(saved) + 1)
        try:
            sz = save(u, out); saved.append(out); print('  ✓', u[:100], sz)
        except Exception as e:
            print('  ✗', u[:100], e)
        time.sleep(0.3)
    res[str(pid)] = {'images': saved, 'source': src}

json.dump(res, open('import/coffee_photo_result.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('DONE', {k: len(v['images']) for k, v in res.items()})
