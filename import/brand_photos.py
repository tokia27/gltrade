"""ბრენდული პროდუქტების (Paderno / Peugeot / Arthur Krupp) მაღალი ხარისხის ფოტოები paderno.it-დან.
შესავალი: import/brand_photo_jobs.json  [{"id":..,"code":..,"out":"images/horeca/b-<code>.jpg"}]
შედეგი:  ფოტოები images/horeca/ -ში და import/brand_photo_result.json"""
import io, json, os, re, time, urllib.request
from PIL import Image, ImageOps
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
def get(url, binary=False):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'en'})
    with urllib.request.urlopen(req, timeout=40) as r:
        d = r.read()
    return d if binary else d.decode('utf-8', 'ignore')
jobs = json.load(open('import/brand_photo_jobs.json', encoding='utf-8'))
res = json.load(open('import/brand_photo_result.json', encoding='utf-8')) if os.path.exists('import/brand_photo_result.json') else {}
LOC = ['en-gb', 'en-it', 'it-it', 'en-us', 'de-de']
for n, j in enumerate(jobs):
    code, out = j['code'], j['out']
    if str(j['id']) in res and res[str(j['id'])].get('ok'): continue
    found = None; err = ''
    for loc in LOC:
        try:
            html = get(f'https://www.paderno.it/{loc}/{code}.html')
        except Exception as e:
            err = str(e); continue
        urls = re.findall(r'https://www\.paderno\.it/dw/image/v2/[A-Z_]+/on/demandware\.static/-/Sites-[a-z]+-catalog-master/default/dw[0-9a-f]+/images/high-res/([^"\'?\s]+\.(?:jpg|png))', html)
        full = re.findall(r'(https://www\.paderno\.it/dw/image/v2/[A-Z_]+/on/demandware\.static/-/Sites-[a-z]+-catalog-master/default/dw[0-9a-f]+/images/high-res/[^"\'?\s]+\.(?:jpg|png))', html)
        c = code.lower()
        cand = [u for u in dict.fromkeys(full) if os.path.basename(u).lower().startswith(c)]
        cand.sort(key=lambda u: (0 if re.search(r'_alpha|/' + re.escape(c) + r'\.(jpg|png)$', u.lower()) else 1, u))
        if cand: found = cand[0]; break
        err = 'სურათი ვერ მოიძებნა გვერდზე'
        time.sleep(0.5)
    if not found:
        res[str(j['id'])] = {'ok': False, 'code': code, 'error': err}; print('✗', code, err); continue
    try:
        data = get(found + '?sw=1000&sh=1000', binary=True)
        im = Image.open(io.BytesIO(data)); im.load(); im = ImageOps.exif_transpose(im)
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
        else: im = im.convert('RGB')
        w, h = im.size; s = max(w, h)
        can = Image.new('RGB', (s, s), 'white'); can.paste(im, ((s - w) // 2, (s - h) // 2))
        can.thumbnail((1000, 1000), Image.LANCZOS)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        can.save(out, 'JPEG', quality=86, optimize=True, progressive=True)
        res[str(j['id'])] = {'ok': True, 'code': code, 'out': out, 'src': found, 'size': list(im.size)}
        print('✓', code, im.size)
    except Exception as e:
        res[str(j['id'])] = {'ok': False, 'code': code, 'error': 'img: ' + str(e)}; print('✗', code, e)
    if n % 50 == 0: json.dump(res, open('import/brand_photo_result.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    time.sleep(0.4)
json.dump(res, open('import/brand_photo_result.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('OK', sum(1 for v in res.values() if v.get('ok')), 'FAIL', sum(1 for v in res.values() if not v.get('ok')))
