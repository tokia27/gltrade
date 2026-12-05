import re, sys, urllib.request
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
for url in sys.argv[1:]:
    try:
        req=urllib.request.Request(url,headers={'User-Agent':UA})
        with urllib.request.urlopen(req,timeout=40) as r: h=r.read().decode('utf-8','ignore'); fu=r.geturl()
        print('==',url,'->',fu,len(h))
        imgs=list(dict.fromkeys(re.findall(r'(?:https?:)?//[^"\'\s>]+?\.(?:jpe?g|png|webp)(?:\?[^"\'\s>]*)?',h)))
        for i in [x for x in imgs if '/products/' in x or 'uploads' in x or 'sitemap' in x or x.endswith('.xml')][:25]: print('  IMG',i)
        for s in re.findall(r'<loc>([^<]+)</loc>',h)[:200]: print('  LOC',s)
        for a in sorted(set(re.findall(r'href="([^"]+)"',h)))[:0]: print('  A',a)
        for m in re.findall(r'(?:api|graphql|json)[^"\'\s]{0,80}',h)[:10]: print('  API',m)
    except Exception as e: print('==',url,'ERR',e)
