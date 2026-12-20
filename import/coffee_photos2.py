"""დარჩენილი ყავის აპარატების ფოტოები Shopify მაღაზიებიდან (search/suggest.json). შედეგი: images/cf3-<id>-<n>.jpg"""
import json, time, urllib.parse, sys
sys.path.insert(0, 'import')
from coffee_photos_lib import get, save
HOSTS = ['evelostore.com', 'alternativebrewing.com.au', 'coffeepin.ge', 'dimkava.ge', 'www.coffeedesk.com']
JOBS = [  # id, query, all-of words (lower), none-of words
    (3574, 'melitta passione', ['passione'], ['silver', 'sudrab', 'серебр', '101']),
    (3584, 'melitta epour', ['epour'], ['gold', 'zelt', 'золот', '1024-12']),
    (3585, 'melitta epour', ['epour'], ['chrom', 'hroma', 'хром', '1024-11']),
    (3591, 'melitta amano', ['amano'], ['filter paper', 'filtri', 'папир']),
]
def suggest(host, q):
    u = f'https://{host}/search/suggest.json?q={urllib.parse.quote(q)}&resources[type]=product&resources[limit]=10'
    try: return json.loads(get(u))['resources']['results'].get('products', [])
    except Exception as e: print('ERR', host, q, e); return []
def full(host, handle):
    try: return json.loads(get(f'https://{host}/products/{handle}.json'))['product']
    except Exception as e: print('ERR full', host, handle, e); return None
res = {}
for pid, q, need, bad in JOBS:
    imgs, src = [], ''
    for host in HOSTS:
        for p in suggest(host, q):
            t = (p.get('title', '') + ' ' + p.get('handle', '')).lower()
            if all(w in t for w in need) and not any(b in t for b in bad):
                fp = full(host, p['handle'])
                if fp and fp.get('images'):
                    imgs = [i['src'] for i in fp['images']]; src = host + ' / ' + fp.get('title', ''); break
        print(pid, host, src, len(imgs))
        if imgs: break
        time.sleep(0.5)
    saved = []
    for u in imgs[:6]:
        out = 'images/cf3-%d-%d.jpg' % (pid, len(saved) + 1)
        try: sz = save(u, out); saved.append(out); print('  ✓', u[:110], sz)
        except Exception as e: print('  ✗', u[:110], e)
    res[str(pid)] = {'images': saved, 'source': src}
json.dump(res, open('import/coffee_photo_result2.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('DONE', res)
