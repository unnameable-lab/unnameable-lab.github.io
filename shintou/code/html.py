import pandas as pd, numpy as np, json
p=pd.read_pickle('pts2.pkl')
order=['鶴見川','境川（神奈川・東京）','引地川','巴川','新川','境川（愛知）','猿渡川','寝屋川']
pref={'鶴見川':'神奈川・東京','境川（神奈川・東京）':'神奈川・東京','引地川':'神奈川','巴川':'静岡','新川':'愛知','境川（愛知）':'愛知','猿渡川':'愛知','寝屋川':'大阪'}
year={'鶴見川':'2005','新川':'2006','寝屋川':'2006','巴川':'2009','境川（愛知）':'2012','猿渡川':'2012','境川（神奈川・東京）':'2014','引地川':'2014'}
cl=['1 適地（台地・段丘、扇状地）','2 条件付き（丘陵の切土造成地）','2 条件付き（微高地・山麓）','3 不適（低地・谷・水部）','3 不適（盛土・埋立・干拓）','4 不適（斜面）','5 データなし']
ci={c:i for i,c in enumerate(cl)}; p['ci']=p.cls.map(ci)
dx,dy=0.0125/10,(1/120)/10
B=[]
for b in order:
    q=p[p.basin==b]
    all_=[round(float(q[q.ci==i].w.sum()),2) for i in range(7)]
    opn=[round(float(q[(q.ci==i)&q.open].w.sum()),2) for i in range(7)]
    # dominant class per cell
    g=q.groupby(['W07_001','ci']).w.sum().reset_index().sort_values('w').drop_duplicates('W07_001',keep='last')
    c=q.drop_duplicates('W07_001')[['W07_001','cx','cy','open']].merge(g[['W07_001','ci']],on='W07_001')
    x0,y1=c.cx.min(),c.cy.max()
    c['ix']=np.rint((c.cx-x0)/dx).astype(int); c['iy']=np.rint((y1-c.cy)/dy).astype(int)
    nx,ny=c.ix.max()+1,c.iy.max()+1
    G=np.full((ny,nx),-1,int); G[c.iy,c.ix]=c.ci+7*c.open.astype(int)
    s=''.join('.' if v<0 else chr(97+v) for v in G.ravel())
    out=[];i=0
    while i<len(s):
        j=i
        while j<len(s) and s[j]==s[i]: j+=1
        n=j-i; out.append((str(n) if n>1 else '')+s[i]); i=j
    B.append(dict(name=b,pref=pref[b],year=year[b],all=all_,open=opn,nx=int(nx),ny=int(ny),lat=round(float(c.cy.mean()),3),rle=''.join(out)))
    print(b,nx,ny,len(''.join(out)))
json.dump(B,open('data.json','w'),ensure_ascii=False,separators=(',',':'))
