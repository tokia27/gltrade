"""ცუდი ფოტოს მქონე პროდუქტებისთვის კანდიდატი ფოტოები Bing Images-იდან (შემდეგ ხელით ვირჩევთ).
შესავალი import/cand_jobs.json [{"id","q"}] -> import/cand/<id>_<k>.jpg"""
import io, json, os, re, html, time, urllib.request, urllib.parse
from PIL import Image, ImageOps
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
def get(u, b=False):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA, 'Accept-Language': 'en-US,en'}), timeout=30) as r: d = r.read()
    return d if b else d.decode('utf-8', 'ignore')
os.makedirs('import/cand', exist_ok=True)
meta = {}
for j in json.load(open('import/cand_jobs.json', encoding='utf-8')):
    try:
        h = get('https://www.bing.com/images/search?form=HDRSC2&first=1&q=' + urllib.parse.quote(j['q']))
        murls = [json.loads(html.unescape(m)).get('murl') for m in re.findall(r'class="iusc"[^>]*?m="([^"]+)"', h)]
    except Exception as e:
        print('ERR', j['id'], e); murls = []
    k = 0; meta[str(j['id'])] = []
    for u in murls:
        if k >= 6 or not u: break
        try:
            im = Image.open(io.BytesIO(get(u, True))); im.load()
            if min(im.size) < 300: continue
            im = ImageOps.exif_transpose(im)
            if im.mode in ('RGBA', 'LA', 'P'):
                im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
            im = im.convert('RGB'); im.thumbnail((1200, 1200))
            im.save(f"import/cand/{j['id']}_{k}.jpg", 'JPEG', quality=88); meta[str(j['id'])].append(u); k += 1
        except Exception: continue
    print(j['id'], k)
    time.sleep(1)
json.dump(meta, open('import/cand/meta.json', 'w'), indent=0)
