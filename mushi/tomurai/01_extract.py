# 虫の字を含む町（大字・町丁目）を全国の住所データから拾い出す
import csv,re,json,collections,sys
G=[('虫','虫蟲'),('蛍','蛍螢'),('蜂','蜂'),('蚕','蚕蠶'),('蝶','蝶'),('蜻蛉','蜻蛉'),('蟻','蟻'),('蝉','蝉蟬'),('蚊','蚊'),('虻','虻'),('蛾','蛾'),('蝗','蝗'),('蝿','蝿蠅'),('蚤','蚤')]
base=lambda n:re.sub(r'[一二三四五六七八九十]+丁目$','',n)
T={}
for r in csv.DictReader(open(sys.argv[1],encoding='utf-8')):
    if not r['緯度']:continue
    k=(r['都道府県名'],r['市区町村名'],base(r['大字町丁目名']))
    T.setdefault(k,[[],base(r['大字町丁目名カナ'])])[0].append((float(r['緯度']),float(r['経度'])))
out=[];cnt=collections.Counter()
for (pf,ci,nm),(v,kana) in T.items():
    n=re.sub(r'^(大字|字)','',nm)
    hit=[g for g,cs in G if any(c in n for c in cs)]
    if not hit: continue
    la=sum(p[0] for p in v)/len(v); lo=sum(p[1] for p in v)/len(v)
    out.append([n,kana,pf,ci,hit,round(la,5),round(lo,5)])
    for g in hit: cnt[g]+=1
print(len(T),'町のうち',len(out)); print(cnt.most_common())
json.dump(out,open('raw.json','w'),ensure_ascii=False)
