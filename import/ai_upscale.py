"""PDF-ის პატარა ფოტოების AI გადიდება (Real-ESRGAN x4) — GitHub Actions-ზე.
python import/ai_upscale.py sample  -> import/ai_preview/  (შედარებისთვის)
python import/ai_upscale.py all     -> images/horeca/ai-*.jpg + import/ai_result.json"""
import json, os, sys, numpy as np, torch
from PIL import Image, ImageOps
from spandrel import ModelLoader
mode = sys.argv[1]
model = ModelLoader().load_from_file('RealESRGAN_x4plus.pth').model.eval()
torch.set_num_threads(os.cpu_count() or 2)
def up(path):
    im = Image.open(path).convert('RGB')
    w, h = im.size
    if max(w, h) > 700: return im
    x = torch.from_numpy(np.asarray(im).astype(np.float32) / 255).permute(2, 0, 1)[None]
    with torch.no_grad(): y = model(x)
    y = (y[0].clamp(0, 1).permute(1, 2, 0).numpy() * 255).round().astype(np.uint8)
    return Image.fromarray(y)
def finish(im):
    g = ImageOps.invert(ImageOps.grayscale(im)).point(lambda v: 255 if v > 12 else 0); bb = g.getbbox()
    if bb: im = im.crop(bb)
    w, h = im.size; s = int(max(w, h) * 1.12) + 4
    can = Image.new('RGB', (s, s), 'white'); can.paste(im, ((s - w) // 2, (s - h) // 2))
    return can.resize((800, 800), Image.LANCZOS) if s < 800 else can.resize((1000, 1000), Image.LANCZOS) if s > 1000 else can
if mode == 'sample':
    os.makedirs('import/ai_preview', exist_ok=True)
    for p in json.load(open('import/ai_sample.json')):
        finish(up(p)).save('import/ai_preview/' + os.path.basename(p).replace('.png', '.jpg'), 'JPEG', quality=88)
        print('✓', p)
else:
    man = json.load(open('import/ai_manifest.json')); done = {}; res = {}
    for m in man:
        src = m['src']
        if src not in done:
            out = 'images/horeca/ai-' + os.path.basename(src).replace('.png', '.jpg')
            try: finish(up(src)).save(out, 'JPEG', quality=86, optimize=True, progressive=True); done[src] = out
            except Exception as e: print('✗', src, e); done[src] = None
        if done[src]: res[str(m['id'])] = done[src]
    json.dump(res, open('import/ai_result.json', 'w'), indent=0)
    print('OK', len(res))
