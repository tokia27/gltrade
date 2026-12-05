import re, sys, urllib.request
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'
url, tok = sys.argv[1], sys.argv[2]
h=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':UA}),timeout=40).read().decode('utf-8','ignore')
print('LEN',len(h),'count',h.count(tok))
for m in list(re.finditer(re.escape(tok),h))[:6]:
    print('CTX',h[max(0,m.start()-700):m.end()+300].replace('\n',' '))
print('PRODIMGS',len(re.findall(r'cdn\.idfine\.com\.tr/products/',h)))
for s in re.findall(r'https?://[^"\'\s]*(?:api|json)[^"\'\s]*',h)[:20]: print('API',s)
