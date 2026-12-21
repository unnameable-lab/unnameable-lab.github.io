import geopandas as gpd, glob, pandas as pd, numpy as np, mercantile
def cen(code):
    c=code.astype(str)
    p=c.str[0:2].astype(int);u=c.str[2:4].astype(int);q=c.str[4].astype(int);v=c.str[5].astype(int);r=c.str[6].astype(int);w=c.str[7].astype(int);s=c.str[8].astype(int);x=c.str[9].astype(int)
    return 100+u+v/8+w/80+x/800+(1/800)/2,(p+q/8+r/80+s/800)/1.5+(1/1200)/2
d=pd.read_pickle('w07all.pkl')
lu=[]
for f in glob.glob('l03/**/*.dbf',recursive=True)+glob.glob('l03/**/*.dbf',recursive=True):
    g=gpd.read_file(f.replace('.dbf','.shp'),ignore_geometry=True); g=g.iloc[:,:2]; g.columns=['code','lu']; lu.append(g)
lu=pd.concat(lu).drop_duplicates('code'); lu['code']=lu.code.astype(str); lu['cx'],lu['cy']=cen(lu.code)
def muni(pref,names):
    g=gpd.read_file(f'n03/{pref}/N03-20240101_{pref}.shp')
    if names is not None: g=g[g.N03_004.isin(names)|g.N03_003.isin(names)]
    return g.to_crs(4326) if g.crs else g.set_crs(4326)
def inpoly(df,poly):
    b=poly.total_bounds; s=df[(df.cx>b[0])&(df.cx<b[2])&(df.cy>b[1])&(df.cy<b[3])]
    pts=gpd.GeoDataFrame(s[['code']],geometry=gpd.points_from_xy(s.cx,s.cy),crs=4326)
    j=gpd.sjoin(pts,poly[['geometry']],predicate='within'); return s.loc[j.index.unique()]
yoshi=['吉田川','宮床川','西川','善川','滑川','竹林川','南川','味明川','小西川','明石川','荻ヶ倉川','身洗川','名称不明','荒川']
A={}
x=d[d.W07_004=='大和川'][['W07_001','cx','cy']].rename(columns={'W07_001':'code'}); A['大和川（奈良県域）']=inpoly(x,muni('29',None))[['code']]
A['六角川']=d[d.W07_002=='890904'][['W07_001']].rename(columns={'W07_001':'code'})
A['吉田川']=d[(d.W07_004=='鳴瀬川')&d.W07_005.isin(yoshi)&(d.cy<38.50)][['W07_001']].rename(columns={'W07_001':'code'})
A['一宮川']=d[d.W07_002=='120009'][['W07_001']].rename(columns={'W07_001':'code'})
A['熊本（熊本市・菊陽・大津・合志・益城・嘉島・西原）']=inpoly(lu,muni('43',['熊本市','菊陽町','大津町','合志市','益城町','嘉島町','西原村']))[['code']]
A['山形盆地東縁（山形市・天童市・東根市）']=inpoly(lu,muni('06',['山形市','天童市','東根市']))[['code']]
out=[]
for k,v in A.items():
    v=v.copy(); v['code']=v.code.astype(str); v['area']=k; out.append(v); 
b=pd.concat(out).merge(lu,on='code',how='left')
m=b.cx.isna(); 
if m.any(): b.loc[m,'cx'],b.loc[m,'cy']=cen(b.loc[m,'code'])
b['a']=(1/800)*(1/1200)*111.32*110.95*np.cos(np.radians(b.cy))
print(b.groupby('area').a.sum().round(1)); print('lu missing',b.lu.isna().sum())
b.to_pickle('chihou_areas.pkl')
ts=sorted(set((t.x,t.y) for t in (mercantile.tile(x,y,14) for x,y in zip(b.cx,b.cy))))
print(len(ts)); open('tiles.txt','w').write('\n'.join(f'{x} {y}' for x,y in ts))
