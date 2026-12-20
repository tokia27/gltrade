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

